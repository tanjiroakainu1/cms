import { PageShell, DataTable, FeaturePanel, PageHeader } from '../../../components/ui'

export function ClassSchedule() {
  return (
    <PageShell>
      <PageHeader
        title="Class Schedule"
        description="View your weekly class timetable."
      />
      <FeaturePanel title="This week">
        <DataTable
          headers={['Day', 'Time', 'Class', 'Room', 'Teacher']}
          rows={[
            ['Monday', '09:00–10:30', 'Biology 101', 'CR-101', 'Jordan Lee'],
            ['Monday', '13:00–14:00', 'Study hall', 'Library', '—'],
            ['Wednesday', '09:00–10:30', 'Biology 101', 'CR-101', 'Jordan Lee'],
            ['Friday', '13:00–15:00', 'Biology Lab', 'CR-101', 'Jordan Lee'],
            ['Tuesday', '10:30–12:00', 'Environmental Sci', 'CR-102', 'Riley Chen'],
            ['Thursday', '10:30–12:00', 'Environmental Sci', 'CR-102', 'Riley Chen'],
          ]}
        />
      </FeaturePanel>
    </PageShell>
  )
}
