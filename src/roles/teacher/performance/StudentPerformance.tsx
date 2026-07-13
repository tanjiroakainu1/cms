import { PageShell, DataTable, FeaturePanel, PageHeader, StatGrid } from '../../../components/ui'

export function StudentPerformance() {
  return (
    <PageShell>
      <PageHeader
        title="Student Performance"
        description="View academic performance and track progress per student."
      />
      <StatGrid
        stats={[
          { label: 'Class average', value: '86%' },
          { label: 'Assignments done', value: '91%' },
          { label: 'Quiz average', value: '82%' },
          { label: 'At risk', value: 2, hint: 'Below pass mark' },
        ]}
      />
      <FeaturePanel title="Biology 101 roster performance">
        <DataTable
          headers={['Student', 'Attendance', 'Assignments', 'Quizzes', 'Overall']}
          rows={[
            ['Casey Morgan', '96%', '94%', '88%', '92%'],
            ['Taylor Brooks', '90%', '85%', '80%', '85%'],
            ['Jamie Cruz', '78%', '70%', '72%', '73%'],
            ['Alex Nguyen', '88%', '82%', '79%', '83%'],
          ]}
        />
      </FeaturePanel>
    </PageShell>
  )
}
