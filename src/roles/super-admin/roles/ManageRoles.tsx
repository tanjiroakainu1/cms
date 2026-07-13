import { useState } from 'react'
import {
  PageShell,
  ActionButton,
  DataTable,
  FeaturePanel,
  PageHeader,
  StackMessage,
} from '../../../components/ui'
import { useAppData } from '../../../data/AppDataContext'

export function ManageRoles() {
  const { data, setRoles } = useAppData()
  const [message, setMessage] = useState('')

  const toggle = (name: string) => {
    setRoles(
      data.roles.map((r) =>
        r.name === name
          ? {
              ...r,
              status: r.status === 'Enabled' ? 'Disabled' : 'Enabled',
            }
          : r,
      ),
    )
    setMessage(`Role "${name}" updated and saved.`)
  }

  return (
    <PageShell>
      <PageHeader
        title="Manage Roles"
        description="Configure role-based access control. Changes stay saved when you navigate away."
      />
      <FeaturePanel title="Role permissions" description="Enable or disable role templates.">
        <DataTable
          headers={['Role', 'Access summary', 'Status']}
          rows={data.roles.map((r) => [r.name, r.access, r.status])}
        />
        <div className="mt-4 flex flex-wrap gap-2">
          {data.roles.map((r) => (
            <ActionButton
              key={r.name}
              variant="secondary"
              onClick={() => toggle(r.name)}
            >
              Toggle {r.name}
            </ActionButton>
          ))}
        </div>
        {message && <StackMessage>{message}</StackMessage>}
      </FeaturePanel>
    </PageShell>
  )
}
