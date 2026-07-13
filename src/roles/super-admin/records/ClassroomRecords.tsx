import { useState } from 'react'
import { PageShell, ActionButton, DataTable, FeaturePanel, PageHeader } from '../../../components/ui'

const allRecords = [
  ['CR-101', 'Biology', 'Jordan Lee', 28, '92% avg attendance'],
  ['CR-102', 'Algebra', 'Riley Chen', 22, '88% avg attendance'],
  ['CR-204', 'Literature', 'Avery Kim', 34, '95% avg attendance'],
]

export function ClassroomRecords() {
  const [filter, setFilter] = useState('')
  const rows = allRecords.filter((r) => {
    const q = filter.toLowerCase()
    return (
      String(r[0]).toLowerCase().includes(q) ||
      String(r[1]).toLowerCase().includes(q)
    )
  })

  return (
    <PageShell>
      <PageHeader
        title="Classroom Records"
        description="View all classroom records across the system."
        actions={
          <ActionButton
            variant="secondary"
            onClick={() => setFilter('')}
          >
            Clear filter
          </ActionButton>
        }
      />
      <FeaturePanel title="Search records">
        <input
          className="w-full max-w-md mb-4"
          placeholder="Filter by classroom ID or subject…"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        />
        <DataTable
          headers={['Classroom', 'Subject', 'Teacher', 'Students', 'Notes']}
          rows={rows}
        />
      </FeaturePanel>
    </PageShell>
  )
}
