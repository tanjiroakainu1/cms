import { PageShell, DataTable, FeaturePanel, PageHeader } from '../../../components/ui'

export function ClassSchedules() {
  return (
    <PageShell>
      <PageHeader
        title="Class Schedules"
        description="View your student’s weekly timetable."
      />
      <FeaturePanel title="Casey Morgan — this week">
        <DataTable
          headers={['Day', 'Time', 'Class', 'Room', 'Teacher']}
          rows={[
            ['Monday', '09:00–10:30', 'Biology 101', 'CR-101', 'Jordan Lee'],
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
