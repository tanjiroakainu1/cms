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
  RoleDonut,
  SmoothArea,
  chartData,
} from '../../components/charts'
import { useAuth } from '../../auth/AuthContext'
import { useAppData } from '../../data/AppDataContext'
import { ROLE_LABELS } from '../../data/demoUsers'
import { TEACHER_NAV } from './TeacherLayout'

export function TeacherDashboard() {
  const { user } = useAuth()
  const { data } = useAppData()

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
        title="Teacher Dashboard"
        description={`Classroom pulse with charts for grading, attendance, and submissions${user ? ` — ${user.name}` : ''}.`}
      />
      <StatGrid
        stats={[
          {
            label: 'My classes',
            value: data.teacherClasses.length,
            hint: 'Synced catalog',
          },
          {
            label: 'Pending grades',
            value: data.grades.filter((g) => !g.score).length,
            hint: 'Assignments + quizzes',
          },
          {
            label: 'Attendance today',
            value: `${Math.round(
              (data.attendance.filter((a) => a.status === 'Present').length /
                Math.max(data.attendance.length, 1)) *
                100,
            )}%`,
            hint: `${data.attendance.filter((a) => a.status === 'Late').length} late`,
          },
          {
            label: 'Open items',
            value: data.assignmentItems.filter((a) => a.status === 'Open').length,
            hint: 'Assignments & quizzes',
          },
        ]}
      />

      <div className="grid gap-4 lg:grid-cols-2 lg:gap-5">
        <ChartCard
          title="Submitted vs graded"
          subtitle="This week’s marking rhythm"
        >
          <DualBar
            data={chartData.teacherSubmission}
            keys={[
              { key: 'submitted', name: 'Submitted', color: CHART.warn },
              { key: 'graded', name: 'Graded', color: CHART.accent },
            ]}
          />
        </ChartCard>
        <ChartCard
          title="Today’s attendance mix"
          subtitle="Present · Late · Absent (saved roster)"
        >
          <RoleDonut
            data={[
              {
                name: 'Present',
                value: data.attendance.filter((a) => a.status === 'Present')
                  .length,
                color: CHART.accent,
              },
              {
                name: 'Late',
                value: data.attendance.filter((a) => a.status === 'Late').length,
                color: CHART.warn,
              },
              {
                name: 'Absent',
                value: data.attendance.filter((a) => a.status === 'Absent')
                  .length,
                color: CHART.ink,
              },
            ]}
          />
        </ChartCard>
        <ChartCard
          title="Class averages"
          subtitle="Snapshot scores across your sections"
        >
          <SmoothArea
            data={chartData.classAverages}
            dataKey="score"
            color={CHART.ocean}
          />
        </ChartCard>
        <ChartCard
          title="Materials shared"
          subtitle={`${data.materials.length} learning files in catalog`}
        >
          <DualBar
            data={data.materials.slice(0, 5).map((m, i) => ({
              label: m.type.slice(0, 4) + (i + 1),
              value: 1 + i,
              downloads: 12 + i * 4,
            }))}
            keys={[
              { key: 'value', name: 'Uploads', color: CHART.accent },
              { key: 'downloads', name: 'Views', color: CHART.gold },
            ]}
          />
        </ChartCard>
      </div>

      <div className="grid gap-5 lg:grid-cols-2 lg:gap-6">
        <QuickAccessGrid items={TEACHER_NAV} basePath="/teacher" />
        <section>
          <SectionLabel>Today</SectionLabel>
          <ActivityList
            items={[
              {
                id: '1',
                title: 'Biology 101 — submissions need grading',
                time: 'Due yesterday',
                type: 'warning',
              },
              {
                id: '2',
                title: 'Quiz “Cell Structure” auto-scored',
                time: 'This morning',
                type: 'success',
              },
              {
                id: '3',
                title: `${user?.name ?? 'Teacher'} workspace ready`,
                time: 'Session started',
                type: 'info',
              },
            ]}
          />
        </section>
      </div>
    </PageShell>
  )
}
