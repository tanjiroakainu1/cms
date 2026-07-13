import { PageShell, DataTable, FeaturePanel, PageHeader } from '../../../components/ui'

export function AssignmentDeadlines() {
  return (
    <PageShell>
      <PageHeader
        title="Assignment Deadlines"
        description="Upcoming and past deadlines for your student’s classes."
      />
      <FeaturePanel title="Deadlines">
        <DataTable
          headers={['Title', 'Class', 'Type', 'Due', 'Status']}
          rows={[
            ['Lab Report 3', 'Biology Lab', 'Assignment', 'Jul 18', 'Pending'],
            ['Cell Structure Quiz', 'Biology 101', 'Quiz', 'Jul 15', 'Open'],
            ['Reading Response', 'Environmental Sci', 'Assignment', 'Jul 12', 'Submitted'],
          ]}
        />
      </FeaturePanel>
    </PageShell>
  )
}
