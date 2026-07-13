import {
  PageShell,
  ActivityList,
  PageHeader,
  QuickAccessGrid,
  SectionLabel,
  StatGrid,
  WelcomeBand,
} from '../../components/ui'
import {
  CHART,
  ChartCard,
  DualBar,
  MultiLine,
  RoleDonut,
  SkillRadar,
  chartData,
} from '../../components/charts'
import { useAuth } from '../../auth/AuthContext'
import { useAppData } from '../../data/AppDataContext'
import { ROLE_LABELS } from '../../data/demoUsers'
import { PARENT_NAV } from './ParentLayout'

export function ParentDashboard() {
  const { user } = useAuth()
  const { data } = useAppData()
  const linked = user?.linkedStudent ?? 'Casey Morgan'
  const pending = data.studentAssignments.filter(
    (a) => a.status === 'Not submitted',
  ).length

  const childGrades = data.grades.filter(
    (g) =>
      g.published &&
      g.student.toLowerCase() === linked.toLowerCase() &&
      g.score.trim(),
  )
  const overall =
    childGrades.length > 0
      ? `${Math.round(
          childGrades
            .map((g) => Number(g.score))
            .filter((n) => !Number.isNaN(n))
            .reduce((a, b, _, arr) => a + b / arr.length, 0),
        )}%`
      : '—'

  const gradeNotes = data.notifications
    .filter((n) => n.studentName.toLowerCase() === linked.toLowerCase())
    .slice(0, 4)

  const alerts = [
    ...gradeNotes.map((n) => ({
      id: n.id,
      title: n.title,
      time: n.time,
      type: n.type,
    })),
    {
      id: 'due',
      title:
        pending > 0
          ? `${pending} assignment(s) still open for ${linked.split(' ')[0]}`
          : `No open assignments for ${linked.split(' ')[0]}`,
      time: 'Deadlines',
      type: (pending > 0 ? 'warning' : 'info') as 'warning' | 'info',
    },
  ]

  return (
    <PageShell>
      {user && (
        <WelcomeBand
          name={user.name}
          roleLabel={ROLE_LABELS[user.role]}
          email={user.email}
          extra={`Linked: ${linked}`}
        />
      )}
      <PageHeader
        title="Parent Dashboard"
        description={`Visual progress for ${linked} — attendance, academics, and weekly growth.`}
      />
      <StatGrid
        stats={[
          { label: 'Linked student', value: linked },
          { label: 'Attendance', value: '96%' },
          { label: 'Overall grade', value: overall },
          { label: 'Upcoming due', value: pending },
        ]}
      />

      <div className="grid gap-4 lg:grid-cols-2 lg:gap-5">
        <ChartCard
          title={`${linked.split(' ')[0]}’s weekly progress`}
          subtitle="Overall · Biology · Lab"
        >
          <MultiLine
            data={chartData.parentProgress}
            series={[
              { key: 'overall', name: 'Overall', color: CHART.accent },
              { key: 'biology', name: 'Biology', color: CHART.ocean },
              { key: 'lab', name: 'Lab', color: CHART.gold },
            ]}
          />
        </ChartCard>
        <ChartCard
          title="Attendance history"
          subtitle="Present · Late · Absent blend"
        >
          <RoleDonut data={chartData.parentAttendance} />
        </ChartCard>
        <ChartCard
          title="Subject radar"
          subtitle="Strength map across courses"
        >
          <SkillRadar data={chartData.studentSubjects} />
        </ChartCard>
        <ChartCard
          title="Deadline pressure"
          subtitle="Assignments still open vs submitted"
        >
          <DualBar
            data={[
              {
                label: 'Open',
                open: pending,
                done: data.studentAssignments.length - pending,
              },
              {
                label: 'Messages',
                open: data.parentMessages.length,
                done: Math.max(data.parentMessages.length - 1, 0),
              },
            ]}
            keys={[
              { key: 'open', name: 'Needs attention', color: CHART.warn },
              { key: 'done', name: 'Complete', color: CHART.accent },
            ]}
          />
        </ChartCard>
      </div>

      <div className="grid gap-5 lg:grid-cols-2 lg:gap-6">
        <QuickAccessGrid items={PARENT_NAV} basePath="/parent" />
        <section>
          <SectionLabel>Alerts</SectionLabel>
          <ActivityList items={alerts} />
        </section>
      </div>
    </PageShell>
  )
}
