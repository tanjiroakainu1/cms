import { useState } from 'react'
import {
  PageShell,
  ActionButton,
  DataTable,
  FeaturePanel,
  PageHeader,
  RowActions,
  StackMessage,
} from '../../../components/ui'
import { useAppData } from '../../../data/AppDataContext'
import type { SchoolTerm } from '../../../data/appData'

const empty = { year: '', semester: '1st Semester' }

export function SchoolYearSemesters() {
  const { data, setTerms } = useAppData()
  const [form, setForm] = useState(empty)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [msg, setMsg] = useState('')

  const reset = () => {
    setForm(empty)
    setEditingId(null)
  }

  const save = () => {
    if (!form.year.trim()) {
      setMsg('Enter a school year label.')
      return
    }
    if (editingId) {
      setTerms(
        data.terms.map((r) =>
          r.id === editingId
            ? { ...r, year: form.year, semester: form.semester }
            : r,
        ),
      )
      setMsg(`Term ${editingId} updated.`)
    } else {
      setTerms([
        ...data.terms,
        {
          id: `SY-${data.terms.length + 1}`,
          year: form.year,
          semester: form.semester,
          status: 'Upcoming',
        },
      ])
      setMsg('School year / semester added and saved.')
    }
    reset()
  }

  const startEdit = (r: SchoolTerm) => {
    setEditingId(r.id)
    setForm({ year: r.year, semester: r.semester })
    setMsg(`Editing ${r.id}.`)
  }

  const remove = (id: string) => {
    setTerms(data.terms.filter((r) => r.id !== id))
    if (editingId === id) reset()
    setMsg(`Term ${id} deleted.`)
  }

  const activate = (id: string) => {
    setTerms(
      data.terms.map((r) =>
        r.id === id
          ? { ...r, status: 'Active' }
          : r.status === 'Active'
            ? { ...r, status: 'Closed' }
            : r,
      ),
    )
    setMsg(`${id} is now the active term (saved).`)
  }

  return (
    <PageShell>
      <PageHeader
        title="School Year & Semesters"
        description="Add, edit, delete, and activate terms. Changes persist when you leave this page."
      />
      <FeaturePanel title={editingId ? `Edit ${editingId}` : 'Add term'}>
        <div className="flex flex-wrap gap-2">
          <input
            className="max-w-xs"
            placeholder="e.g. 2026–2027"
            value={form.year}
            onChange={(e) => setForm({ ...form, year: e.target.value })}
          />
          <select
            className="max-w-xs"
            value={form.semester}
            onChange={(e) => setForm({ ...form, semester: e.target.value })}
          >
            <option>1st Semester</option>
            <option>2nd Semester</option>
            <option>Summer</option>
          </select>
          <ActionButton onClick={save}>
            {editingId ? 'Save changes' : 'Add term'}
          </ActionButton>
          {editingId && (
            <ActionButton variant="secondary" onClick={reset}>
              Cancel
            </ActionButton>
          )}
        </div>
        {msg && <StackMessage>{msg}</StackMessage>}
      </FeaturePanel>
      <FeaturePanel title="Terms">
        <DataTable
          headers={['ID', 'School Year', 'Semester', 'Status', 'Actions']}
          rows={data.terms.map((r) => [
            r.id,
            r.year,
            r.semester,
            r.status,
            <RowActions
              key={r.id}
              onEdit={() => startEdit(r)}
              onDelete={() => remove(r.id)}
              extra={
                r.status !== 'Active' ? (
                  <ActionButton
                    variant="secondary"
                    className="!min-h-9 !rounded-lg !px-2.5 !py-1.5 text-xs"
                    onClick={() => activate(r.id)}
                  >
                    Activate
                  </ActionButton>
                ) : null
              }
            />,
          ])}
        />
      </FeaturePanel>
    </PageShell>
  )
}
