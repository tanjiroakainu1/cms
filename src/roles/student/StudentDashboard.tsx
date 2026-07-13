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
  MultiLine,
  SkillRadar,
  SmoothArea,
  chartData,
} from '../../components/charts'
import { useAuth } from '../../auth/AuthContext'
import { useAppData } from '../../data/AppDataContext'
import { ROLE_LABELS } from '../../data/demoUsers'
import { STUDENT_NAV } from './StudentLayout'

export function StudentDashboard() {
  const { user } = useAuth()
  const { data } = useAppData()
  const pending = data.studentAssignments.filter(
    (a) => a.status === 'Not submitted',
  ).length

  const myPublished = data.grades.filter(
    (g) =>
      g.published &&
      user &&
      g.student.toLowerCase() === user.name.toLowerCase() &&
      g.score.trim(),
  )
  const overall =
    myPublished.length > 0
      ? `${Math.round(
          myPublished
            .map((g) => Number(g.score))
            .filter((n) => !Number.isNaN(n))
            .reduce((a, b) => a + b, 0) /
            myPublished.filter((g) => !Number.isNaN(Number(g.score))).length,
        )}%`
      : '—'

  const gradeNotes = data.notifications
    .filter(
      (n) =>
        user && n.studentName.toLowerCase() === user.name.toLowerCase(),
    )
    .slice(0, 5)

  const notifications = [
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
          ? `${pending} assignment(s) still need a submission`
          : 'All current assignments submitted',
      time: 'Assignments',
      type: (pending > 0 ? 'warning' : 'info') as 'warning' | 'info',
    },
  ]

  const scoreWave = myPublished.slice(0, 5).map((g) => ({
    label: g.work.slice(0, 10),
    value: Number(g.score) || 0,
  }))

  return (
    <PageShell>
      {user && (
        <WelcomeBand
          name={user.name}
          roleLabel={ROLE_LABELS[user.role]}
          email={user.email}
        />
      )}
      <PageHeader
        title="Student Dashboard"
        description="Your learning pulse — grades, attendance, and subject strength visualized."
      />
      <StatGrid
        stats={[
          { label: 'Enrolled classes', value: data.enrolled.length },
          {
            label: 'Due this week',
            value: pending,
            hint:
              data.quiz.score != null
                ? `Quiz score ${data.quiz.score}%`
                : 'Check Assignments',
          },
          { label: 'Overall grade', value: overall },
          { label: 'Attendance', value: '96%' },
        ]}
      />

      <div className="grid gap-4 lg:grid-cols-2 lg:gap-5">
        <ChartCard
          title="Grade & attendance trend"
          subtitle="Semester progress over months"
        >
          <MultiLine
            data={chartData.studentTrend}
            series={[
              { key: 'grade', name: 'Grade %', color: CHART.accent },
              { key: 'attendance', name: 'Attendance %', color: CHART.ocean },
            ]}
          />
        </ChartCard>
        <ChartCard
          title="Subject strength radar"
          subtitle="Where you shine across skills"
        >
          <SkillRadar data={chartData.studentSubjects} />
        </ChartCard>
        <ChartCard
          title="Recent score wave"
          subtitle="Released grades from your teachers"
        >
          <SmoothArea
            data={
              scoreWave.length
                ? scoreWave
                : [
                    { label: 'AS-11', value: 95 },
                    { label: 'Quiz', value: data.quiz.score ?? 88 },
                    { label: 'Lab', value: 92 },
                  ]
            }
            color={CHART.gold}
          />
        </ChartCard>
        <ChartCard
          title="Enrollment snapshot"
          subtitle={`${data.enrolled.length} active · ${data.availableClasses.length} available`}
        >
          <SmoothArea
            data={data.enrolled.map((e, i) => ({
              label: e.title.slice(0, 8),
              value: 80 + i * 4,
            }))}
            color={CHART.accent}
          />
        </ChartCard>
      </div>

      <div className="grid gap-5 lg:grid-cols-2 lg:gap-6">
        <QuickAccessGrid items={STUDENT_NAV} basePath="/student" />
        <section>
          <SectionLabel>Notifications</SectionLabel>
          <ActivityList items={notifications} />
        </section>
      </div>
    </PageShell>
  )
}
