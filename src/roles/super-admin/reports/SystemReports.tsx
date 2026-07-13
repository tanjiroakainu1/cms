import { useState } from 'react'
import {
  PageShell,
  ActionButton,
  FeaturePanel,
  PageHeader,
} from '../../../components/ui'
import {
  CHART,
  ChartCard,
  DualBar,
  MultiLine,
  RoleDonut,
  SmoothArea,
  chartData,
} from '../../../components/charts'
import { useAppData } from '../../../data/AppDataContext'

const reportTypes = [
  'Attendance (system-wide)',
  'Assignment completion',
  'Quiz performance',
  'Student performance',
  'Classroom activity',
  'User activity audit',
]

export function SystemReports() {
  const { data, setLastSystemReport } = useAppData()
  const [selected, setSelected] = useState(reportTypes[0])

  return (
    <PageShell>
      <PageHeader
        title="System-wide Reports"
        description="Interactive analytics plus exportable report snapshots that stay saved."
      />

      <div className="grid gap-4 lg:grid-cols-2 lg:gap-5">
        <ChartCard
          title="Completion curves"
          subtitle="Six-week academic health"
        >
          <MultiLine
            data={chartData.systemHealth}
            series={[
              { key: 'attendance', name: 'Attendance', color: CHART.accent },
              { key: 'assignments', name: 'Assignments', color: CHART.ocean },
              { key: 'quizzes', name: 'Quizzes', color: CHART.gold },
            ]}
          />
        </ChartCard>
        <ChartCard title="Login volume" subtitle="This week’s portal activity">
          <SmoothArea data={chartData.weeklyLogins} color={CHART.ocean} />
        </ChartCard>
        <ChartCard
          title="Room utilization"
          subtitle="Enrolled heads vs room capacity"
        >
          <DualBar
            data={chartData.classroomCapacity}
            keys={[
              { key: 'enrolled', name: 'Enrolled', color: CHART.accent },
              { key: 'capacity', name: 'Open seats max', color: CHART.accentSoft },
            ]}
          />
        </ChartCard>
        <ChartCard
          title="Attendance blend (sample)"
          subtitle="School-wide present / late / absent mix"
        >
          <RoleDonut data={chartData.teacherAttendanceMix} />
        </ChartCard>
      </div>

      <FeaturePanel title="Generate report">
        <div className="flex flex-wrap gap-2">
          <select
            className="max-w-md"
            value={selected}
            onChange={(e) => setSelected(e.target.value)}
          >
            {reportTypes.map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>
          <ActionButton
            onClick={() =>
              setLastSystemReport(
                `${selected} — generated ${new Date().toLocaleString()}`,
              )
            }
          >
            Generate
          </ActionButton>
        </div>
        {data.lastSystemReport && (
          <div className="mt-4 rounded-xl bg-accent-soft px-4 py-3 text-sm text-accent-dark">
            <p className="font-medium">Report ready (saved)</p>
            <p className="mt-1">{data.lastSystemReport}</p>
            <div className="mt-2">
              <ActionButton
                variant="secondary"
                onClick={() => alert('Download started (demo).')}
              >
                Download PDF
              </ActionButton>
            </div>
          </div>
        )}
      </FeaturePanel>
    </PageShell>
  )
}
