import { useEffect, useMemo, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import {
  ExternalLink,
  Loader2,
  MessageCircle,
  Send,
  Sparkles,
  X,
} from 'lucide-react'
import { useAuth } from '../auth/AuthContext'
import { askEduBot } from './engine'
import {
  BOT_NAME,
  BOT_TAGLINE,
  QUICK_QUESTIONS,
  type ChatAudience,
} from './knowledge'
import { DEVELOPER_LINE, DEVELOPER_NAME } from '../data/brand'

interface Message {
  id: string
  role: 'bot' | 'user'
  text: string
  source?: 'system' | 'world' | 'mixed'
}

function audienceFromPath(pathname: string, role: ChatAudience | null): ChatAudience {
  if (role) return role
  if (pathname.startsWith('/super-admin')) return 'super-admin'
  if (pathname.startsWith('/teacher')) return 'teacher'
  if (pathname.startsWith('/student')) return 'student'
  if (pathname.startsWith('/parent')) return 'parent'
  return 'guest'
}

function sourceLabel(source?: Message['source']) {
  if (source === 'world') return 'Wider world'
  if (source === 'mixed') return 'System + world'
  return 'EduPortal'
}

export function ChatWidget() {
  const { user } = useAuth()
  const location = useLocation()
  const audience = useMemo(
    () => audienceFromPath(location.pathname, user?.role ?? null),
    [location.pathname, user?.role],
  )

  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [busy, setBusy] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const listRef = useRef<HTMLDivElement>(null)
  const quick = QUICK_QUESTIONS[audience]

  useEffect(() => {
    setMessages([
      {
        id: 'welcome',
        role: 'bot',
        text: `Hey${user ? `, ${user.name.split(' ')[0]}` : ''}! I’m ${BOT_NAME} — ready with ${audience === 'guest' ? 'guest' : audience} tips for EduPortal and answers from the wider world. Try a quick question or type anything.`,
        source: 'system',
      },
    ])
    setInput('')
  }, [audience, user])

  useEffect(() => {
    listRef.current?.scrollTo({
      top: listRef.current.scrollHeight,
      behavior: 'smooth',
    })
  }, [messages, open, busy])

  const send = async (prompt: string) => {
    const text = prompt.trim()
    if (!text || busy) return
    setInput('')
    setMessages((m) => [
      ...m,
      { id: `u-${Date.now()}`, role: 'user', text },
    ])
    setBusy(true)
    try {
      const reply = await askEduBot(text, audience)
      setMessages((m) => [
        ...m,
        {
          id: `b-${Date.now()}`,
          role: 'bot',
          text: reply.text,
          source: reply.source,
        },
      ])
    } catch {
      setMessages((m) => [
        ...m,
        {
          id: `b-${Date.now()}`,
          role: 'bot',
          text: 'Something went wrong reaching the outside-world lookup. Try an EduPortal quick question instead.',
          source: 'system',
        },
      ])
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="pointer-events-none fixed right-3 bottom-3 z-[70] sm:right-5 sm:bottom-5">
      {/* Panel */}
      <div
        className={`pointer-events-auto mb-3 flex w-[min(24rem,calc(100vw-1.5rem))] flex-col overflow-hidden rounded-[1.5rem] border border-white/15 shadow-2xl shadow-ink/40 transition-all duration-300 ${
          open
            ? 'translate-y-0 scale-100 opacity-100'
            : 'pointer-events-none translate-y-4 scale-95 opacity-0'
        }`}
        style={{
          background:
            'linear-gradient(165deg, rgba(12,24,41,0.97) 0%, rgba(15,40,55,0.96) 45%, rgba(12,110,114,0.92) 130%)',
          maxHeight: open ? 'min(34rem, calc(100dvh - 6rem))' : 0,
          height: open ? 'min(34rem, calc(100dvh - 6rem))' : 0,
        }}
        aria-hidden={!open}
      >
        <div className="flex items-start gap-3 border-b border-white/10 px-4 py-3.5">
          <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-accent text-white shadow-lg shadow-accent/40">
            <Sparkles size={20} />
            <span className="absolute -right-0.5 -bottom-0.5 h-3 w-3 rounded-full border-2 border-ink bg-emerald-400" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="font-display text-lg font-semibold text-white">
              {BOT_NAME}
            </p>
            <p className="text-xs leading-snug text-white/65">{BOT_TAGLINE}</p>
            <p className="mt-1 text-[10px] font-semibold tracking-wide text-accent-soft uppercase">
              Context · {audience.replace('-', ' ')}
            </p>
            <p className="mt-1 text-[10px] text-white/40">
              Built by {DEVELOPER_NAME}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="rounded-xl border border-white/15 p-2 text-white/70 transition hover:bg-white/10 hover:text-white"
            aria-label="Close chatbot"
          >
            <X size={16} />
          </button>
        </div>

        <div
          ref={listRef}
          className="scrollbar-thin min-h-0 flex-1 space-y-3 overflow-y-auto px-3 py-3"
        >
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[92%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                  msg.role === 'user'
                    ? 'rounded-br-md bg-accent text-white'
                    : 'rounded-bl-md border border-white/10 bg-white/8 text-white/95'
                }`}
              >
                {msg.role === 'bot' && msg.source && (
                  <p className="mb-1.5 flex items-center gap-1 text-[10px] font-semibold tracking-wide text-accent-soft uppercase">
                    {msg.source === 'world' || msg.source === 'mixed' ? (
                      <ExternalLink size={10} />
                    ) : (
                      <Sparkles size={10} />
                    )}
                    {sourceLabel(msg.source)}
                  </p>
                )}
                <p className="whitespace-pre-wrap">{msg.text}</p>
              </div>
            </div>
          ))}
          {busy && (
            <div className="flex items-center gap-2 px-1 text-xs text-white/60">
              <Loader2 size={14} className="animate-spin" />
              EduBot is thinking…
            </div>
          )}
        </div>

        <div className="border-t border-white/10 px-3 pt-2.5 pb-3">
          <div className="mb-2 flex items-center justify-between gap-2">
            <p className="text-[10px] font-semibold tracking-[0.12em] text-white/45 uppercase">
              Quick questions
            </p>
            <p className="text-[10px] text-white/35">{quick.length} prompts</p>
          </div>
          <div className="scrollbar-thin mb-2.5 grid max-h-[7.5rem] grid-cols-2 gap-1.5 overflow-y-auto pr-0.5 sm:grid-cols-3">
            {quick.map((q) => (
              <button
                key={q.label}
                type="button"
                disabled={busy}
                onClick={() => void send(q.prompt)}
                className="rounded-xl border border-white/15 bg-white/5 px-2 py-2 text-left text-[11px] leading-snug font-medium text-white/90 transition hover:border-accent-soft hover:bg-accent/30 disabled:opacity-50"
              >
                {q.label}
              </button>
            ))}
          </div>
          <form
            className="flex gap-2"
            onSubmit={(e) => {
              e.preventDefault()
              void send(input)
            }}
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask EduPortal or the world…"
              className="chat-input flex-1"
              disabled={busy}
            />
            <button
              type="submit"
              disabled={busy || !input.trim()}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent text-white transition hover:bg-accent-dark disabled:opacity-40"
              aria-label="Send message"
            >
              {busy ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
            </button>
          </form>
          <p className="mt-2 text-center text-[10px] text-white/35">
            {DEVELOPER_LINE}
          </p>
        </div>
      </div>

      {/* Launcher */}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="pointer-events-auto group relative ml-auto flex h-14 w-14 items-center justify-center rounded-full bg-accent text-white shadow-xl shadow-accent/40 transition hover:scale-105 hover:bg-accent-dark active:scale-95"
        aria-label={open ? 'Close EduBot' : 'Open EduBot'}
      >
        <span className="absolute inset-0 animate-ping rounded-full bg-accent/40 opacity-40" />
        {open ? <X size={22} /> : <MessageCircle size={22} />}
        {!open && (
          <span className="absolute -top-1 -right-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-warn px-1 text-[10px] font-bold text-white">
            AI
          </span>
        )}
      </button>
    </div>
  )
}
