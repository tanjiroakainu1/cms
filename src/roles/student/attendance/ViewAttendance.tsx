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

const RECENT_ROWS = [
  ['Jul 14', 'Biology 101', 'Present'],
  ['Jul 13', 'Environmental Sci', 'Present'],
  ['Jul 11', 'Biology Lab', 'Late'],
  ['Jul 10', 'Biology 101', 'Present'],
  ['Jul 8', 'Environmental Sci', 'Absent'],
]

export function ViewAttendance() {
  return (
    <PageShell>
      <PageHeader
        title="Attendance Records"
        description="Your presence mix, weekly streak, and class-by-class breakdown — visualized."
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
          title="Presence donut"
          subtitle="Present · Late · Absent this term"
        >
          <RoleDonut data={chartData.parentAttendance} />
        </ChartCard>
        <ChartCard
          title="Attendance streak wave"
          subtitle="Weekly rate climbing through the semester"
        >
          <SmoothArea
            data={chartData.attendanceStreak}
            color={CHART.accent}
          />
        </ChartCard>
        <ChartCard
          title="This week’s pattern"
          subtitle="Daily present / late / absent stack"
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
          title="By class"
          subtitle="Where you show up most"
        >
          <DualBar
            data={chartData.attendanceByClass}
            keys={[
              { key: 'present', name: 'Present', color: CHART.ocean },
              { key: 'late', name: 'Late', color: CHART.gold },
              { key: 'absent', name: 'Absent', color: CHART.warn },
            ]}
          />
        </ChartCard>
        <ChartCard
          title="Grade vs attendance"
          subtitle="How presence lines up with scores"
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
          subtitle="Consistency rings across the term"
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
        <ChartCard
          title="Class pulse"
          subtitle="Present days highlighted per course"
        >
          <PulseBars
            data={[
              { label: 'Bio 101', value: 16, color: CHART.accent },
              { label: 'Lab', value: 14, color: CHART.ocean },
              { label: 'Env Sci', value: 12, color: CHART.gold },
            ]}
          />
        </ChartCard>
        <ChartCard
          title="Absence spotlight"
          subtitle="Late vs absent contrast"
        >
          <PulseBars
            data={[
              { label: 'Late', value: 2, color: CHART.warn },
              { label: 'Absent', value: 1, color: CHART.ink },
              { label: 'Present', value: 42, color: CHART.accent },
            ]}
          />
        </ChartCard>
      </div>

      <FeaturePanel title="Recent attendance">
        <DataTable
          headers={['Date', 'Class', 'Status']}
          rows={RECENT_ROWS}
        />
      </FeaturePanel>
    </PageShell>
  )
}
