import { useMemo, useState } from 'react'
import {
  PageShell,
  ActionButton,
  DataTable,
  FeaturePanel,
  PageHeader,
  RowActions,
  StackMessage,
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
import { useAuth } from '../../../auth/AuthContext'
import { useAppData } from '../../../data/AppDataContext'
import { ROLE_LABELS } from '../../../data/demoUsers'
import type { StoredAccount, UserRole } from '../../../types'

const emptyForm = {
  name: '',
  email: '',
  password: 'welcome123',
  role: 'student' as UserRole,
  linkedStudent: '',
}

const ROLE_COLORS: Record<UserRole, string> = {
  'super-admin': CHART.ink,
  teacher: CHART.ocean,
  student: CHART.accent,
  parent: CHART.gold,
}

export function ManageUsers() {
  const { accounts, createAccount, updateAccount, deleteAccount, user } =
    useAuth()
  const { data, setUserStatus } = useAppData()
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [message, setMessage] = useState('')

  const analytics = useMemo(() => {
    const byRole = (Object.keys(ROLE_LABELS) as UserRole[]).map((role) => ({
      name: ROLE_LABELS[role],
      value: accounts.filter((a) => a.role === role).length,
      color: ROLE_COLORS[role],
    }))
    const active = accounts.filter(
      (a) => (data.userStatus[a.id] ?? 'Active') === 'Active',
    ).length
    const inactive = accounts.length - active
    const statusBars = [
      { label: 'Active', value: active, color: CHART.accent },
      { label: 'Inactive', value: inactive, color: CHART.warn },
    ]
    const roleBars = (Object.keys(ROLE_LABELS) as UserRole[]).map((role) => ({
      label: ROLE_LABELS[role].split(' ')[0],
      value: accounts.filter((a) => a.role === role).length,
      color: ROLE_COLORS[role],
    }))
    const radial = [
      {
        name: 'Active %',
        value: accounts.length
          ? Math.round((active / accounts.length) * 100)
          : 0,
        fill: CHART.accent,
      },
      {
        name: 'Students %',
        value: accounts.length
          ? Math.round(
              (accounts.filter((a) => a.role === 'student').length /
                accounts.length) *
                100,
            )
          : 0,
        fill: CHART.ocean,
      },
      {
        name: 'Staff %',
        value: accounts.length
          ? Math.round(
              (accounts.filter(
                (a) => a.role === 'teacher' || a.role === 'super-admin',
              ).length /
                accounts.length) *
                100,
            )
          : 0,
        fill: CHART.gold,
      },
    ]
    return { byRole, statusBars, roleBars, radial, active, inactive }
  }, [accounts, data.userStatus])

  const reset = () => {
    setForm(emptyForm)
    setEditingId(null)
  }

  const startEdit = (a: StoredAccount) => {
    setEditingId(a.id)
    setForm({
      name: a.name,
      email: a.email,
      password: '',
      role: a.role,
      linkedStudent: a.linkedStudent ?? '',
    })
    setMessage(`Editing ${a.name}. Leave password blank to keep current.`)
  }

  const save = () => {
    if (editingId) {
      const result = updateAccount(editingId, {
        name: form.name,
        email: form.email,
        password: form.password || undefined,
        role: form.role,
        linkedStudent:
          form.role === 'parent'
            ? form.linkedStudent.trim() || undefined
            : undefined,
      })
      setMessage(result.message)
      if (result.ok) reset()
      return
    }
    const result = createAccount({
      name: form.name,
      email: form.email,
      password: form.password || 'welcome123',
      role: form.role,
      linkedStudent:
        form.role === 'parent'
          ? form.linkedStudent.trim() || undefined
          : undefined,
    })
    setMessage(result.message)
    if (result.ok) reset()
  }

  const remove = (id: string) => {
    const result = deleteAccount(id)
    setMessage(result.message)
    if (result.ok && editingId === id) reset()
  }

  const toggleStatus = (a: StoredAccount) => {
    const next =
      (data.userStatus[a.id] ?? 'Active') === 'Active' ? 'Inactive' : 'Active'
    setUserStatus(a.id, next)
    setMessage(`User ${a.name} set to ${next}.`)
  }

  return (
    <PageShell>
      <PageHeader
        title="Manage Users"
        description="Create, edit, and delete accounts — role mix and activity visualized live."
      />

      <StatGrid
        stats={[
          { label: 'Total users', value: accounts.length },
          { label: 'Active', value: analytics.active },
          { label: 'Inactive', value: analytics.inactive },
          {
            label: 'Roles in use',
            value: analytics.byRole.filter((r) => r.value > 0).length,
          },
        ]}
      />

      <div className="grid gap-4 lg:grid-cols-2 lg:gap-5">
        <ChartCard
          title="Role distribution"
          subtitle="Live count by account role"
        >
          <RoleDonut data={analytics.byRole.filter((r) => r.value > 0)} />
        </ChartCard>
        <ChartCard
          title="Account growth"
          subtitle="Registered vs active users (demo trend)"
        >
          <MultiLine
            data={chartData.userGrowth}
            series={[
              { key: 'users', name: 'Registered', color: CHART.accent },
              { key: 'active', name: 'Active', color: CHART.ocean },
            ]}
          />
        </ChartCard>
        <ChartCard
          title="Role pulse bars"
          subtitle="Headcount per role — color blast"
        >
          <PulseBars data={analytics.roleBars} />
        </ChartCard>
        <ChartCard
          title="Active vs inactive"
          subtitle="Operational health of the directory"
        >
          <DualBar
            data={[
              {
                label: 'Directory',
                active: analytics.active,
                inactive: analytics.inactive,
              },
            ]}
            keys={[
              { key: 'active', name: 'Active', color: CHART.accent },
              { key: 'inactive', name: 'Inactive', color: CHART.warn },
            ]}
          />
        </ChartCard>
        <ChartCard
          title="Directory radial"
          subtitle="Active share · student share · staff share"
        >
          <RadialBurst data={analytics.radial} />
        </ChartCard>
        <ChartCard
          title="Weekly login energy"
          subtitle="Portal activity that drives account usage"
        >
          <SmoothArea data={chartData.weeklyLogins} color={CHART.violet} />
        </ChartCard>
      </div>

      <FeaturePanel
        title={editingId ? 'Edit user' : 'Register new user'}
        description={
          editingId
            ? 'Update profile details. Password is optional when editing.'
            : 'Creates a real login account stored in the system (admin stays signed in).'
        }
      >
        <div className="form-grid form-grid-lg-3">
          <input
            placeholder="Full name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <input
            placeholder="Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
          <input
            placeholder={editingId ? 'New password (optional)' : 'Password'}
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
          <select
            value={form.role}
            onChange={(e) =>
              setForm({ ...form, role: e.target.value as UserRole })
            }
          >
            {(Object.keys(ROLE_LABELS) as UserRole[]).map((r) => (
              <option key={r} value={r}>
                {ROLE_LABELS[r]}
              </option>
            ))}
          </select>
          {form.role === 'parent' && (
            <input
              placeholder="Linked student"
              value={form.linkedStudent}
              onChange={(e) =>
                setForm({ ...form, linkedStudent: e.target.value })
              }
            />
          )}
          <div className="flex flex-wrap gap-2">
            <ActionButton onClick={save} className="w-full sm:w-auto">
              {editingId ? 'Save changes' : 'Register user'}
            </ActionButton>
            {editingId && (
              <ActionButton variant="secondary" onClick={reset}>
                Cancel
              </ActionButton>
            )}
          </div>
        </div>
        {message && <StackMessage>{message}</StackMessage>}
      </FeaturePanel>

      <FeaturePanel
        title="User directory"
        description={`${accounts.length} accounts (seeded + registered). Signed in as ${user?.name ?? '—'}.`}
      >
        <DataTable
          headers={['ID', 'Name', 'Email', 'Role', 'Status', 'Actions']}
          rows={accounts.map((a) => [
            a.id,
            a.name,
            a.email,
            ROLE_LABELS[a.role],
            data.userStatus[a.id] ?? 'Active',
            <RowActions
              key={a.id}
              onEdit={() => startEdit(a)}
              onDelete={() => remove(a.id)}
              extra={
                <ActionButton
                  variant="secondary"
                  className="!min-h-9 !rounded-lg !px-2.5 !py-1.5 text-xs"
                  onClick={() => toggleStatus(a)}
                >
                  {(data.userStatus[a.id] ?? 'Active') === 'Active'
                    ? 'Deactivate'
                    : 'Activate'}
                </ActionButton>
              }
            />,
          ])}
        />
      </FeaturePanel>
    </PageShell>
  )
}
