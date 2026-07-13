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
import { SUPER_ADMIN_NAV } from './SuperAdminLayout'

export function SuperAdminDashboard() {
  const { user, accounts } = useAuth()
  const { data } = useAppData()
  const totals = {
    users: accounts.length,
    teachers: accounts.filter((a) => a.role === 'teacher').length,
    students: accounts.filter((a) => a.role === 'student').length,
    parents: accounts.filter((a) => a.role === 'parent').length,
    admins: accounts.filter((a) => a.role === 'super-admin').length,
  }

  const rolePie = [
    { name: 'Teachers', value: totals.teachers || 1, color: CHART.accent },
    { name: 'Students', value: totals.students || 1, color: CHART.ocean },
    { name: 'Parents', value: totals.parents || 1, color: CHART.gold },
    { name: 'Admins', value: totals.admins || 1, color: CHART.violet },
  ]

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
        title="Super Admin Dashboard"
        description="Full system access with live analytics across users, classrooms, and activity."
      />
      <StatGrid
        stats={[
          {
            label: 'Registered users',
            value: totals.users,
            hint: `${totals.teachers} teachers · ${totals.students} students · ${totals.parents} parents`,
          },
          {
            label: 'Classrooms',
            value: data.classrooms.length || 86,
            hint: 'Capacity monitored',
          },
          { label: 'School years', value: data.terms.length, hint: 'Terms tracked' },
          {
            label: 'Role templates',
            value: data.roles.filter((r) => r.status === 'Enabled').length,
            hint: 'Enabled in RBAC',
          },
        ]}
      />

      <div className="grid gap-4 lg:grid-cols-2 lg:gap-5">
        <ChartCard
          title="Users by role"
          subtitle="Live directory split from registered accounts"
        >
          <RoleDonut data={rolePie} />
        </ChartCard>
        <ChartCard
          title="Weekly portal logins"
          subtitle="Engagement pulse across the school week"
        >
          <SmoothArea data={chartData.weeklyLogins} color={CHART.accent} />
        </ChartCard>
        <ChartCard
          title="Classroom capacity"
          subtitle="Enrolled vs max seats by room"
        >
          <DualBar
            data={chartData.classroomCapacity}
            keys={[
              { key: 'enrolled', name: 'Enrolled', color: CHART.accent },
              { key: 'capacity', name: 'Capacity', color: CHART.accentSoft },
            ]}
          />
        </ChartCard>
        <ChartCard
          title="System health trend"
          subtitle="Attendance, assignments, and quiz completion %"
        >
          <DualBar
            data={chartData.systemHealth}
            keys={[
              { key: 'attendance', name: 'Attendance', color: CHART.accent },
              { key: 'assignments', name: 'Assignments', color: CHART.ocean },
              { key: 'quizzes', name: 'Quizzes', color: CHART.gold },
            ]}
          />
        </ChartCard>
      </div>

      <div className="grid gap-5 lg:grid-cols-2 lg:gap-6">
        <QuickAccessGrid items={SUPER_ADMIN_NAV} basePath="/super-admin" />
        <section>
          <SectionLabel>Recent activity</SectionLabel>
          <ActivityList
            items={[
              {
                id: '1',
                title: `System accounts loaded — ${totals.users} users in directory`,
                time: 'Just now',
                type: 'success',
              },
              {
                id: '2',
                title: 'Classroom capacity alert — Room 204 at 98%',
                time: '1 hour ago',
                type: 'warning',
              },
              {
                id: '3',
                title: 'Academic settings sync completed',
                time: '2 hours ago',
                type: 'info',
              },
            ]}
          />
        </section>
      </div>
    </PageShell>
  )
}
