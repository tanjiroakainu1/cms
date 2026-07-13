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
  SkillRadar,
  chartData,
} from '../../../components/charts'
import { useAppData } from '../../../data/AppDataContext'

const options = [
  'Attendance report',
  'Assignment report',
  'Quiz report',
  'Classroom activity report',
]

export function ClassroomReports() {
  const { data, setLastClassroomReport } = useAppData()
  const [selected, setSelected] = useState(options[0])

  return (
    <PageShell>
      <PageHeader
        title="Classroom Reports"
        description="Visual classroom analytics with exportable report snapshots."
      />

      <div className="grid gap-4 lg:grid-cols-2 lg:gap-5">
        <ChartCard
          title="Submission workflow"
          subtitle="Submitted work vs marked grades"
        >
          <DualBar
            data={chartData.teacherSubmission}
            keys={[
              { key: 'submitted', name: 'Submitted', color: CHART.ocean },
              { key: 'graded', name: 'Graded', color: CHART.accent },
            ]}
          />
        </ChartCard>
        <ChartCard title="Attendance profile" subtitle="Class presence mix">
          <RoleDonut data={chartData.teacherAttendanceMix} />
        </ChartCard>
        <ChartCard
          title="Class performance radar"
          subtitle="Skill dimensions for Biology cohort"
        >
          <SkillRadar data={chartData.studentSubjects} />
        </ChartCard>
        <ChartCard
          title="Weekly health lines"
          subtitle="Attendance & assignment completion"
        >
          <MultiLine
            data={chartData.systemHealth}
            series={[
              { key: 'attendance', name: 'Attendance', color: CHART.accent },
              { key: 'assignments', name: 'Assignments', color: CHART.warn },
            ]}
          />
        </ChartCard>
      </div>

      <FeaturePanel title="Generate">
        <div className="flex flex-wrap gap-2">
          <select
            className="max-w-md"
            value={selected}
            onChange={(e) => setSelected(e.target.value)}
          >
            {options.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
          <ActionButton
            onClick={() =>
              setLastClassroomReport(
                `${selected} ready — ${new Date().toLocaleString()}`,
              )
            }
          >
            Generate
          </ActionButton>
        </div>
        {data.lastClassroomReport && (
          <div className="mt-4 rounded-xl bg-accent-soft px-4 py-3 text-sm text-accent-dark">
            <p>{data.lastClassroomReport}</p>
            <div className="mt-2">
              <ActionButton
                variant="secondary"
                onClick={() => alert('Download started (demo).')}
              >
                Download
              </ActionButton>
            </div>
          </div>
        )}
      </FeaturePanel>
    </PageShell>
  )
}
