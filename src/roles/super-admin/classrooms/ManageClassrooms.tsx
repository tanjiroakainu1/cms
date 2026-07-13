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
import type { Classroom } from '../../../data/appData'

const empty = { name: '', section: '', subject: '', capacity: '30' }

export function ManageClassrooms() {
  const { data, setClassrooms } = useAppData()
  const [form, setForm] = useState(empty)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [msg, setMsg] = useState('')

  const reset = () => {
    setForm(empty)
    setEditingId(null)
  }

  const save = () => {
    if (!form.name || !form.section || !form.subject) {
      setMsg('Fill name, section, and subject.')
      return
    }
    if (editingId) {
      setClassrooms(
        data.classrooms.map((r) =>
          r.id === editingId
            ? {
                ...r,
                name: form.name,
                section: form.section,
                subject: form.subject,
                capacity: r.capacity.includes('/')
                  ? `${r.capacity.split('/')[0]}/${form.capacity}`
                  : `0/${form.capacity}`,
              }
            : r,
        ),
      )
      setMsg(`Classroom ${form.name} updated.`)
    } else {
      const id = `CR-${100 + data.classrooms.length + 1}`
      setClassrooms([
        ...data.classrooms,
        {
          id,
          name: form.name,
          section: form.section,
          subject: form.subject,
          capacity: `0/${form.capacity}`,
        },
      ])
      setMsg(`Classroom ${form.name} created and saved.`)
    }
    reset()
  }

  const startEdit = (r: Classroom) => {
    const cap = r.capacity.includes('/')
      ? r.capacity.split('/')[1]
      : r.capacity
    setEditingId(r.id)
    setForm({
      name: r.name,
      section: r.section,
      subject: r.subject,
      capacity: cap || '30',
    })
    setMsg(`Editing ${r.id}.`)
  }

  const remove = (id: string) => {
    setClassrooms(data.classrooms.filter((r) => r.id !== id))
    if (editingId === id) reset()
    setMsg(`Classroom ${id} deleted.`)
  }

  return (
    <PageShell>
      <PageHeader
        title="Classrooms & Sections"
        description="Create, edit, and delete classrooms. Data is kept when you navigate away."
      />
      <FeaturePanel title={editingId ? `Edit ${editingId}` : 'Create classroom'}>
        <div className="form-grid form-grid-lg-5">
          <input
            placeholder="Classroom name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <input
            placeholder="Section"
            value={form.section}
            onChange={(e) => setForm({ ...form, section: e.target.value })}
          />
          <input
            placeholder="Subject"
            value={form.subject}
            onChange={(e) => setForm({ ...form, subject: e.target.value })}
          />
          <input
            placeholder="Capacity"
            value={form.capacity}
            onChange={(e) => setForm({ ...form, capacity: e.target.value })}
          />
          <div className="flex flex-wrap gap-2">
            <ActionButton onClick={save}>
              {editingId ? 'Save changes' : 'Create'}
            </ActionButton>
            {editingId && (
              <ActionButton variant="secondary" onClick={reset}>
                Cancel
              </ActionButton>
            )}
          </div>
        </div>
        {msg && <StackMessage>{msg}</StackMessage>}
      </FeaturePanel>
      <FeaturePanel
        title="Classroom directory"
        description="Capacity shown as enrolled / max."
      >
        <DataTable
          headers={['ID', 'Classroom', 'Section', 'Subject', 'Capacity', 'Actions']}
          rows={data.classrooms.map((r) => [
            r.id,
            r.name,
            r.section,
            r.subject,
            r.capacity,
            <RowActions
              key={r.id}
              onEdit={() => startEdit(r)}
              onDelete={() => remove(r.id)}
            />,
          ])}
        />
      </FeaturePanel>
    </PageShell>
  )
}
