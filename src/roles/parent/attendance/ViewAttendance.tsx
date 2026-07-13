import {
  PageShell,
  DataTable,
  FeaturePanel,
  PageHeader,
  StatGrid,
} from '../../../components/ui'
import {
  CHART,
  ChartCard,
  DualBar,
  MultiLine,
  PulseBars,
  RadialBurst,
  RoleDonut,
  SmoothArea,
  chartData,
} from '../../../components/charts'
import { useAuth } from '../../../auth/AuthContext'

const RECENT_ROWS = [
  ['Jul 14', 'Biology 101', 'Present'],
  ['Jul 13', 'Environmental Sci', 'Present'],
  ['Jul 11', 'Biology Lab', 'Late'],
  ['Jul 10', 'Biology 101', 'Present'],
  ['Jul 8', 'Environmental Sci', 'Absent'],
]

export function ParentAttendance() {
  const { user } = useAuth()
  const student = user?.linkedStudent ?? 'Casey Morgan'
  const first = student.split(' ')[0]

  return (
    <PageShell>
      <PageHeader
        title="Student Attendance"
        description={`${student}’s presence mix, streak, and class breakdown — same analytics language as the student portal.`}
      />
      <StatGrid
        stats={[
          { label: 'Present', value: 42 },
          { label: 'Late', value: 2 },
          { label: 'Absent', value: 1 },
          { label: 'Rate', value: '96%' },
        ]}
      />

      <div className="grid gap-4 lg:grid-cols-2 lg:gap-5">
        <ChartCard
          title={`${first}’s presence donut`}
          subtitle="Present · Late · Absent this term"
        >
          <RoleDonut data={chartData.parentAttendance} />
        </ChartCard>
        <ChartCard
          title="Attendance streak wave"
          subtitle="Weekly rate through the semester"
        >
          <SmoothArea
            data={chartData.attendanceStreak}
            color={CHART.ocean}
          />
        </ChartCard>
        <ChartCard
          title="This week’s pattern"
          subtitle="Daily present / late / absent"
        >
          <DualBar
            data={chartData.attendanceWeekly}
            keys={[
              { key: 'present', name: 'Present', color: CHART.accent },
              { key: 'late', name: 'Late', color: CHART.warn },
              { key: 'absent', name: 'Absent', color: CHART.ink },
            ]}
          />
        </ChartCard>
        <ChartCard
          title="Grade vs attendance"
          subtitle="How presence tracks with scores"
        >
          <MultiLine
            data={chartData.studentTrend}
            series={[
              { key: 'attendance', name: 'Attendance %', color: CHART.accent },
              { key: 'grade', name: 'Grade %', color: CHART.gold },
            ]}
          />
        </ChartCard>
        <ChartCard
          title="Reliability radial"
          subtitle="Consistency rings"
        >
          <RadialBurst
            data={[
              { name: 'Rate', value: 96, fill: CHART.accent },
              { name: 'On-time', value: 93, fill: CHART.ocean },
              { name: 'Lab days', value: 98, fill: CHART.gold },
              { name: 'Lectures', value: 94, fill: CHART.violet },
            ]}
          />
        </ChartCard>
        <ChartCard title="Class pulse" subtitle="Present days per course">
          <PulseBars
            data={[
              { label: 'Bio 101', value: 16, color: CHART.accent },
              { label: 'Lab', value: 14, color: CHART.ocean },
              { label: 'Env Sci', value: 12, color: CHART.gold },
            ]}
          />
        </ChartCard>
      </div>

      <FeaturePanel title="History">
        <DataTable headers={['Date', 'Class', 'Status']} rows={RECENT_ROWS} />
      </FeaturePanel>
    </PageShell>
  )
}
