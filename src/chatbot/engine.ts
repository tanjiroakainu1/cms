import {
  KNOWLEDGE_BASE,
  type ChatAudience,
  type KnowledgeEntry,
} from './knowledge'

export interface ChatReply {
  text: string
  source: 'system' | 'world' | 'mixed'
  matchedQuestion?: string
}

function normalize(text: string) {
  return text
    .toLowerCase()
    .replace(/[^\w\s@./-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function tokens(text: string) {
  return normalize(text)
    .split(' ')
    .filter((t) => t.length > 2)
}

function scoreEntry(query: string, entry: KnowledgeEntry, audience: ChatAudience) {
  const q = normalize(query)
  const qTokens = tokens(query).filter(
    (t) => !['what', 'how', 'does', 'do', 'the', 'and', 'for', 'can', 'with', 'from', 'about'].includes(t),
  )
  let score = 0

  if (entry.audience !== 'all') {
    if (Array.isArray(entry.audience) && entry.audience.includes(audience)) {
      score += 2.5
    } else if (
      Array.isArray(entry.audience) &&
      !entry.audience.includes(audience) &&
      audience !== 'guest'
    ) {
      score -= 0.8
    }
  }

  for (const kw of entry.keywords) {
    const k = normalize(kw)
    // Skip ultra-generic phrase boosts unless exact-ish
    const generic = ['what is', 'how', 'help', 'hi', 'hey', 'hello']
    if (generic.includes(k) && !q.startsWith(k) && q !== k) continue
    if (q.includes(k)) score += k.length > 8 ? 4 : k.split(' ').length > 1 ? 3.2 : 2.8
    else if (k.split(' ').every((part) => q.includes(part))) score += 2
  }

  for (const t of qTokens) {
    if (entry.keywords.some((kw) => normalize(kw).includes(t))) score += 0.85
    if (normalize(entry.question).includes(t)) score += 0.55
    if (normalize(entry.answer).includes(t)) score += 0.12
  }

  if (normalize(entry.question) === q) score += 10

  return score
}

function bestLocalMatch(query: string, audience: ChatAudience) {
  let best: { entry: KnowledgeEntry; score: number } | null = null
  for (const entry of KNOWLEDGE_BASE) {
    const score = scoreEntry(query, entry, audience)
    if (!best || score > best.score) best = { entry, score }
  }
  return best
}

async function fetchWikipedia(query: string): Promise<string | null> {
  const title = encodeURIComponent(query.trim().slice(0, 80))
  try {
    const res = await fetch(
      `https://en.wikipedia.org/api/rest_v1/page/summary/${title}`,
      { headers: { Accept: 'application/json' } },
    )
    if (!res.ok) return null
    const data = (await res.json()) as {
      type?: string
      extract?: string
      title?: string
      description?: string
    }
    if (data.type === 'disambiguation') {
      return data.extract
        ? `${data.title}: ${data.extract}`
        : null
    }
    if (data.extract) {
      const desc = data.description ? ` (${data.description})` : ''
      return `${data.title}${desc}: ${data.extract}`
    }
  } catch {
    return null
  }
  return null
}

async function fetchDuckDuckGo(query: string): Promise<string | null> {
  try {
    const url = `https://api.duckduckgo.com/?q=${encodeURIComponent(query)}&format=json&no_html=1&skip_disambig=1`
    const res = await fetch(url)
    if (!res.ok) return null
    const data = (await res.json()) as {
      AbstractText?: string
      AbstractURL?: string
      Heading?: string
      Answer?: string
      Definition?: string
      RelatedTopics?: { Text?: string }[]
    }
    if (data.AbstractText) {
      return `${data.Heading ? data.Heading + ': ' : ''}${data.AbstractText}${
        data.AbstractURL ? ` Source: ${data.AbstractURL}` : ''
      }`
    }
    if (data.Answer) return data.Answer
    if (data.Definition) return data.Definition
    const related = data.RelatedTopics?.find((t) => t.Text)?.Text
    if (related) return related
  } catch {
    return null
  }
  return null
}

function looksLikeWorldQuery(query: string) {
  const q = normalize(query)
  const systemHints = [
    'eduportal',
    'login',
    'register',
    'dashboard',
    'sidebar',
    'hamburger',
    'super admin',
    'attendance',
    'assignment',
    'quiz',
    'classroom',
    'semester',
    'demo',
    'credential',
    'submit',
    'grading',
    'materials',
    'announcement',
  ]
  if (systemHints.some((h) => q.includes(h))) return false
  if (/^(what is|who is|define|explain)\b/.test(q)) return true
  return true
}

async function fetchOutside(query: string): Promise<string | null> {
  const cleaned = query
    .replace(/^(what is|what's|who is|define|explain)\s+/i, '')
    .trim()
  const wiki = await fetchWikipedia(cleaned || query)
  if (wiki) return wiki
  return fetchDuckDuckGo(cleaned || query)
}

export async function askEduBot(
  query: string,
  audience: ChatAudience,
): Promise<ChatReply> {
  const trimmed = query.trim()
  if (!trimmed) {
    return {
      text: 'Ask me anything about EduPortal — or pick a quick question below.',
      source: 'system',
    }
  }

  const local = bestLocalMatch(trimmed, audience)
  const strongLocal = local && local.score >= 3.2

  if (strongLocal && local) {
    // Still enrich study/outside tips that already exist locally
    return {
      text: local.entry.answer,
      source: local.entry.id.startsWith('out-') ? 'mixed' : 'system',
      matchedQuestion: local.entry.question,
    }
  }

  // Outside world lookup when local confidence is low
  if (looksLikeWorldQuery(trimmed) || (local && local.score < 3.2)) {
    const outside = await fetchOutside(trimmed)
    if (outside) {
      const prefix =
        local && local.score >= 2.5
          ? `${local.entry.answer}\n\nAlso from the wider world — `
          : 'From the wider world — '
      return {
        text: prefix + outside,
        source: local && local.score >= 2.5 ? 'mixed' : 'world',
        matchedQuestion: local?.entry.question,
      }
    }
  }

  if (local && local.score >= 1.5) {
    return {
      text: local.entry.answer,
      source: 'system',
      matchedQuestion: local.entry.question,
    }
  }

  return {
    text:
      "I couldn’t find a strong match. Try an EduPortal quick question (logins, roles, attendance, grades, reports), or ask a clear outside topic like “photosynthesis”, “Pomodoro technique”, or “what is GPA?”.",
    source: 'system',
  }
}

/** Sync helper for tests without network */
export function askEduBotLocal(query: string, audience: ChatAudience): ChatReply {
  const local = bestLocalMatch(query, audience)
  if (local && local.score >= 1.5) {
    return {
      text: local.entry.answer,
      source: local.entry.id.startsWith('out-') ? 'mixed' : 'system',
      matchedQuestion: local.entry.question,
    }
  }
  return {
    text: 'No local match.',
    source: 'system',
  }
}
