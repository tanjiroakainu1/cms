import { useAuth } from '../../../auth/AuthContext'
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
  MultiLine,
  PulseBars,
  RadialBurst,
  RoleDonut,
  SkillRadar,
  WaveCompose,
  chartData,
} from '../../../components/charts'

export function AcademicPerformance() {
  const { user } = useAuth()
  const student = user?.linkedStudent ?? 'Casey Morgan'
  const first = student.split(' ')[0]

  return (
    <PageShell>
      <PageHeader
        title="Academic Performance"
        description={`Live visuals for ${student} — score waves, subject radar, and grade bands.`}
      />
      <StatGrid
        stats={[
          { label: 'Overall', value: '89%' },
          { label: 'Biology 101', value: '90%' },
          { label: 'Biology Lab', value: '92%' },
          { label: 'Environmental Sci', value: '85%' },
        ]}
      />

      <div className="grid gap-4 lg:grid-cols-2 lg:gap-5">
        <ChartCard
          title={`${first}’s score · effort · target`}
          subtitle="Composed wave — bars, area, and goal line"
        >
          <WaveCompose
            data={chartData.performanceCompose}
            areaKey={{ key: 'effort', color: CHART.ocean, name: 'Effort' }}
            barKey={{ key: 'score', color: CHART.accent, name: 'Score' }}
            lineKey={{ key: 'target', color: CHART.gold, name: 'Target' }}
          />
        </ChartCard>
        <ChartCard
          title="Subject strength radar"
          subtitle="Where performance peaks across courses"
        >
          <SkillRadar data={chartData.studentSubjects} />
        </ChartCard>
        <ChartCard
          title="Weekly subject climb"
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
          title="Grade band burst"
          subtitle="Letter distribution this term"
        >
          <RoleDonut data={chartData.gradeBands} />
        </ChartCard>
        <ChartCard
          title="Course pulse bars"
          subtitle="Color-coded averages by class"
        >
          <PulseBars
            data={[
              { label: 'Bio 101', value: 90, color: CHART.accent },
              { label: 'Lab', value: 92, color: CHART.ocean },
              { label: 'Env Sci', value: 85, color: CHART.gold },
              { label: 'Quizzes', value: 88, color: CHART.violet },
              { label: 'Overall', value: 89, color: CHART.warn },
            ]}
          />
        </ChartCard>
        <ChartCard
          title="Mastery radial"
          subtitle="Term targets vs current mastery rings"
        >
          <RadialBurst
            data={[
              { name: 'Overall', value: 89, fill: CHART.accent },
              { name: 'Biology', value: 90, fill: CHART.ocean },
              { name: 'Lab', value: 92, fill: CHART.gold },
              { name: 'Env Sci', value: 85, fill: CHART.violet },
            ]}
          />
        </ChartCard>
      </div>

      <FeaturePanel title="Recent grades">
        <DataTable
          headers={['Item', 'Class', 'Score', 'Date']}
          rows={[
            ['Lab Report 3', 'Biology Lab', '92', 'Jul 14'],
            ['Cell Structure Quiz', 'Biology 101', '88', 'Jul 13'],
            ['Reading Response', 'Environmental Sci', '95', 'Jul 12'],
          ]}
        />
      </FeaturePanel>
    </PageShell>
  )
}
