import { useMemo, useState } from 'react'
import {
  PageShell,
  ActionButton,
  FeaturePanel,
  FileViewButton,
  PageHeader,
  StackMessage,
  StatusPill,
} from '../../../components/ui'
import { useAppData } from '../../../data/AppDataContext'

export function GradeWork() {
  const { data, updateGradeScore, publishGrades } = useAppData()
  const [msg, setMsg] = useState('')
  const [msgTone, setMsgTone] = useState<'accent' | 'warn' | 'ok'>('accent')

  const pendingPublish = useMemo(
    () => data.grades.filter((g) => g.score.trim() && !g.published).length,
    [data.grades],
  )
  const released = useMemo(
    () => data.grades.filter((g) => g.published).length,
    [data.grades],
  )

  const studentSubs = data.studentAssignments.filter(
    (a) => a.status === 'Submitted',
  )

  const publish = () => {
    const result = publishGrades()
    if (result.published === 0) {
      setMsgTone('warn')
      setMsg(
        'Nothing new to publish. Enter scores first, or all scored work is already released to students.',
      )
      return
    }
    setMsgTone('ok')
    setMsg(
      `Published ${result.published} grade(s). Students were notified on their dashboard and Grades page${
        result.notified.length
          ? `: ${result.notified.slice(0, 3).join('; ')}${result.notified.length > 3 ? '…' : ''}`
          : ''
      }.`,
    )
  }

  return (
    <PageShell>
      <PageHeader
        title="Grade Assignments & Quizzes"
        description="Enter scores, then Publish so students (and parents) get a grade notification."
        actions={
          <ActionButton onClick={publish} disabled={pendingPublish === 0}>
            Publish grades
            {pendingPublish > 0 ? ` (${pendingPublish})` : ''}
          </ActionButton>
        }
      />

      <div className="flex flex-wrap gap-2">
        <StatusPill tone="warn">{pendingPublish} ready to publish</StatusPill>
        <StatusPill tone="ok">{released} released to students</StatusPill>
      </div>

      <FeaturePanel
        title="Student submissions"
        description="Files students uploaded appear here for review."
      >
        {studentSubs.length === 0 ? (
          <p className="text-sm text-slate">No submissions yet.</p>
        ) : (
          <ul className="space-y-2.5">
            {studentSubs.map((a) => (
              <li
                key={a.id}
                className="list-card flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-ink">
                    {a.title}{' '}
                    <span className="font-normal text-slate">({a.id})</span>
                  </p>
                  <p className="mt-1 text-xs text-slate">
                    {a.klass} · {a.fileName ?? a.file ?? 'File'}
                  </p>
                  <div className="mt-2">
                    <StatusPill tone="ok">Submitted</StatusPill>
                  </div>
                </div>
                <FileViewButton
                  fileName={a.fileName ?? a.file}
                  fileData={a.fileData}
                />
              </li>
            ))}
          </ul>
        )}
      </FeaturePanel>

      <FeaturePanel
        title="Pending / graded work"
        description="Scores save as you type. Publish releases them to the student’s Grades page and notifications."
      >
        <div className="space-y-2.5">
          {data.grades.map((r) => (
            <div
              key={r.id}
              className="list-card flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-ink">{r.student}</p>
                <p className="text-xs text-slate">
                  {r.work}
                  {r.klass ? ` · ${r.klass}` : ''}
                  {r.kind ? ` · ${r.kind}` : ''}
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {r.published ? (
                    <StatusPill tone="ok">
                      Released {r.publishedAt ?? ''}
                    </StatusPill>
                  ) : r.score.trim() ? (
                    <StatusPill tone="warn">Ready to publish</StatusPill>
                  ) : (
                    <StatusPill tone="neutral">Awaiting score</StatusPill>
                  )}
                </div>
                {(r.fileName || r.fileData) && (
                  <div className="mt-2">
                    <FileViewButton
                      fileName={r.fileName}
                      fileData={r.fileData}
                    />
                  </div>
                )}
              </div>
              <input
                className="w-full sm:w-28"
                placeholder="Score"
                value={r.score}
                onChange={(e) => updateGradeScore(r.id, e.target.value)}
                aria-label={`Score for ${r.student} ${r.work}`}
              />
            </div>
          ))}
        </div>
        {msg && <StackMessage tone={msgTone}>{msg}</StackMessage>}
      </FeaturePanel>
    </PageShell>
  )
}
