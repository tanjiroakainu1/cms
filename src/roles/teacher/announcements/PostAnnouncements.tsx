import { useState } from 'react'
import {
  PageShell,
  ActionButton,
  FeaturePanel,
  PageHeader,
  RowActions,
  StackMessage,
} from '../../../components/ui'
import { useAppData } from '../../../data/AppDataContext'
import type { AnnouncementPost } from '../../../data/appData'

const empty = { title: '', audience: 'Biology 101', body: '' }

export function PostAnnouncements() {
  const { data, setAnnouncements } = useAppData()
  const [form, setForm] = useState(empty)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [msg, setMsg] = useState('')

  const audiences = Array.from(
    new Set([
      ...data.teacherClasses.map((c) => c.title),
      'Biology 101',
      'Biology Lab',
      'Environmental Sci',
      'All my classes',
    ]),
  )

  const reset = () => {
    setForm(empty)
    setEditingId(null)
  }

  const save = () => {
    if (!form.title.trim() || !form.body.trim()) {
      setMsg('Title and message are required.')
      return
    }
    if (editingId) {
      setAnnouncements(
        data.announcements.map((p) =>
          p.id === editingId
            ? {
                ...p,
                title: form.title,
                audience: form.audience,
                body: form.body,
              }
            : p,
        ),
      )
      setMsg('Announcement updated.')
    } else {
      setAnnouncements([
        {
          id: String(Date.now()),
          title: form.title,
          audience: form.audience,
          body: form.body,
          time: 'Just now',
        },
        ...data.announcements,
      ])
      setMsg('Announcement posted and saved. Students and parents notified.')
    }
    reset()
  }

  const startEdit = (p: AnnouncementPost) => {
    setEditingId(p.id)
    setForm({ title: p.title, audience: p.audience, body: p.body })
    setMsg(`Editing "${p.title}".`)
  }

  const remove = (id: string) => {
    setAnnouncements(data.announcements.filter((p) => p.id !== id))
    if (editingId === id) reset()
    setMsg('Announcement deleted.')
  }

  return (
    <PageShell>
      <PageHeader
        title="Post Announcements"
        description="Create, edit, and delete classroom announcements."
      />
      <FeaturePanel title={editingId ? 'Edit announcement' : 'New announcement'}>
        <div className="grid max-w-xl gap-3">
          <input
            placeholder="Title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />
          <select
            value={form.audience}
            onChange={(e) => setForm({ ...form, audience: e.target.value })}
          >
            {audiences.map((a) => (
              <option key={a}>{a}</option>
            ))}
          </select>
          <textarea
            placeholder="Message"
            value={form.body}
            onChange={(e) => setForm({ ...form, body: e.target.value })}
          />
          <div className="flex flex-wrap gap-2">
            <ActionButton onClick={save}>
              {editingId ? 'Save changes' : 'Post announcement'}
            </ActionButton>
            {editingId && (
              <ActionButton variant="secondary" onClick={reset}>
                Cancel
              </ActionButton>
            )}
          </div>
          {msg && (
            <StackMessage tone={msg.includes('required') ? 'warn' : 'accent'}>
              {msg}
            </StackMessage>
          )}
        </div>
      </FeaturePanel>
      <FeaturePanel title="Posted">
        <ul className="space-y-2.5">
          {data.announcements.map((p) => (
            <li key={p.id} className="list-card">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-semibold text-ink">{p.title}</p>
                    <span className="text-xs text-slate">{p.time}</span>
                  </div>
                  <p className="mt-1 text-xs text-slate">{p.audience}</p>
                  <p className="mt-2 text-sm leading-relaxed text-slate">
                    {p.body}
                  </p>
                </div>
                <RowActions
                  onEdit={() => startEdit(p)}
                  onDelete={() => remove(p.id)}
                />
              </div>
            </li>
          ))}
        </ul>
      </FeaturePanel>
    </PageShell>
  )
}
