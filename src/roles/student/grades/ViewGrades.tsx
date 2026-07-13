import { useMemo } from 'react'
import {
  PageShell,
  DataTable,
  EmptyHint,
  FeaturePanel,
  PageHeader,
  StatGrid,
  StatusPill,
} from '../../../components/ui'
import { useAuth } from '../../../auth/AuthContext'
import { useAppData } from '../../../data/AppDataContext'

export function ViewGrades() {
  const { user } = useAuth()
  const { data } = useAppData()
  const name = user?.name ?? ''

  const myGrades = useMemo(
    () =>
      data.grades.filter(
        (g) =>
          g.published &&
          g.student.toLowerCase() === name.toLowerCase() &&
          g.score.trim() !== '',
      ),
    [data.grades, name],
  )

  const myNotes = useMemo(
    () =>
      data.notifications.filter(
        (n) => n.studentName.toLowerCase() === name.toLowerCase(),
      ),
    [data.notifications, name],
  )

  const averages = useMemo(() => {
    if (myGrades.length === 0) {
      return { overall: '—', assignments: '—', quizzes: '—', labs: '—' }
    }
    const nums = myGrades
      .map((g) => Number(g.score))
      .filter((n) => !Number.isNaN(n))
    const avg = (rows: typeof myGrades) => {
      const vals = rows
        .map((g) => Number(g.score))
        .filter((n) => !Number.isNaN(n))
      if (!vals.length) return '—'
      return `${Math.round(vals.reduce((a, b) => a + b, 0) / vals.length)}%`
    }
    const overall = nums.length
      ? `${Math.round(nums.reduce((a, b) => a + b, 0) / nums.length)}%`
      : '—'
    return {
      overall,
      assignments: avg(
        myGrades.filter((g) => (g.kind ?? 'Assignment') === 'Assignment'),
      ),
      quizzes: avg(myGrades.filter((g) => g.kind === 'Quiz')),
      labs: avg(
        myGrades.filter(
          (g) =>
            (g.klass ?? '').toLowerCase().includes('lab') ||
            g.work.toLowerCase().includes('lab'),
        ),
      ),
    }
  }, [myGrades])

  return (
    <PageShell>
      <PageHeader
        title="My Grades"
        description="Released grades from your teachers. New scores appear here when they publish."
      />
      <StatGrid
        stats={[
          { label: 'Overall', value: averages.overall },
          { label: 'Assignments', value: averages.assignments },
          { label: 'Quizzes', value: averages.quizzes },
          { label: 'Labs', value: averages.labs },
        ]}
      />

      <FeaturePanel
        title="Grade notifications"
        description={`${myNotes.length} notice(s) for ${name || 'you'}.`}
      >
        {myNotes.length === 0 ? (
          <EmptyHint message="No grade notifications yet. Your teacher will publish scores soon." />
        ) : (
          <ul className="space-y-2.5">
            {myNotes.map((n) => (
              <li
                key={n.id}
                className="list-card flex flex-wrap items-center justify-between gap-2"
              >
                <div>
                  <p className="text-sm font-semibold text-ink">{n.title}</p>
                  <p className="mt-0.5 text-xs text-slate">{n.time}</p>
                </div>
                <StatusPill tone="ok">Released</StatusPill>
              </li>
            ))}
          </ul>
        )}
      </FeaturePanel>

      <FeaturePanel title="Grade detail">
        {myGrades.length === 0 ? (
          <EmptyHint message="No published grades yet. Submitted work appears after your teacher publishes." />
        ) : (
          <DataTable
            headers={['Item', 'Class', 'Type', 'Score', 'Released']}
            rows={myGrades.map((g) => [
              g.work,
              g.klass ?? '—',
              g.kind ?? 'Assignment',
              g.score,
              g.publishedAt ?? '—',
            ])}
          />
        )}
      </FeaturePanel>
    </PageShell>
  )
}
