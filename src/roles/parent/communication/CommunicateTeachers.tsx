import { useState } from 'react'
import {
  PageShell,
  ActionButton,
  FeaturePanel,
  PageHeader,
  StackMessage,
} from '../../../components/ui'
import { useAppData } from '../../../data/AppDataContext'

export function CommunicateTeachers() {
  const { data, setParentMessages } = useAppData()
  const [teacher, setTeacher] = useState('Jordan Lee')
  const [body, setBody] = useState('')
  const [msg, setMsg] = useState('')

  const send = () => {
    if (!body.trim()) {
      setMsg('Write a message first.')
      return
    }
    setParentMessages([
      ...data.parentMessages,
      {
        id: String(Date.now()),
        from: 'You',
        to: teacher,
        body,
        time: 'Just now',
      },
    ])
    setBody('')
    setMsg('Message sent and saved.')
  }

  return (
    <PageShell>
      <PageHeader
        title="Communicate with Teachers"
        description="Conversation history is stored and kept after redirects."
      />
      <FeaturePanel title="New message">
        <div className="grid max-w-xl gap-3">
          <select value={teacher} onChange={(e) => setTeacher(e.target.value)}>
            <option>Jordan Lee</option>
            <option>Riley Chen</option>
          </select>
          <textarea
            placeholder="Write your message…"
            value={body}
            onChange={(e) => setBody(e.target.value)}
          />
          <ActionButton onClick={send}>Send</ActionButton>
          {msg && (
            <StackMessage tone={msg.includes('first') ? 'warn' : 'accent'}>
              {msg}
            </StackMessage>
          )}
        </div>
      </FeaturePanel>
      <FeaturePanel title="Conversation">
        <ul className="space-y-2.5">
          {data.parentMessages.map((m) => (
            <li key={m.id} className="list-card">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate">
                <span className="font-medium">
                  {m.from} → {m.to}
                </span>
                <span>{m.time}</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-ink">{m.body}</p>
            </li>
          ))}
        </ul>
      </FeaturePanel>
    </PageShell>
  )
}
