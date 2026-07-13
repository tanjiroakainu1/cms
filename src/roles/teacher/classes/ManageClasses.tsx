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
import type { TeacherClass } from '../../../data/appData'

const empty = { title: '', section: '', schedule: '' }

export function ManageClasses() {
  const { data, setTeacherClasses } = useAppData()
  const [form, setForm] = useState(empty)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [msg, setMsg] = useState('')

  const reset = () => {
    setForm(empty)
    setEditingId(null)
  }

  const save = () => {
    if (!form.title || !form.section) {
      setMsg('Title and section are required.')
      return
    }
    if (editingId) {
      setTeacherClasses(
        data.teacherClasses.map((c) =>
          c.id === editingId
            ? {
                ...c,
                title: form.title,
                section: form.section,
                schedule: form.schedule || 'TBA',
              }
            : c,
        ),
      )
      setMsg(`Class "${form.title}" updated.`)
    } else {
      setTeacherClasses([
        ...data.teacherClasses,
        {
          id: `CL-${String(data.teacherClasses.length + 1).padStart(2, '0')}`,
          title: form.title,
          section: form.section,
          schedule: form.schedule || 'TBA',
          students: 0,
        },
      ])
      setMsg(`Class "${form.title}" created and saved.`)
    }
    reset()
  }

  const startEdit = (c: TeacherClass) => {
    setEditingId(c.id)
    setForm({
      title: c.title,
      section: c.section,
      schedule: c.schedule,
    })
    setMsg(`Editing ${c.id}.`)
  }

  const remove = (id: string) => {
    setTeacherClasses(data.teacherClasses.filter((c) => c.id !== id))
    if (editingId === id) reset()
    setMsg(`Class ${id} deleted.`)
  }

  return (
    <PageShell>
      <PageHeader
        title="Manage Classes"
        description="Create, edit, and delete classes. Saved when you navigate to other pages."
      />
      <FeaturePanel title={editingId ? `Edit ${editingId}` : 'Create class'}>
        <div className="form-grid form-grid-lg-4">
          <input
            placeholder="Class title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />
          <input
            placeholder="Section"
            value={form.section}
            onChange={(e) => setForm({ ...form, section: e.target.value })}
          />
          <input
            placeholder="Schedule"
            value={form.schedule}
            onChange={(e) => setForm({ ...form, schedule: e.target.value })}
          />
          <div className="flex flex-wrap gap-2">
            <ActionButton onClick={save}>
              {editingId ? 'Save changes' : 'Create class'}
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
      <FeaturePanel title="My classes">
        <DataTable
          headers={['ID', 'Title', 'Section', 'Schedule', 'Students', 'Actions']}
          rows={data.teacherClasses.map((c) => [
            c.id,
            c.title,
            c.section,
            c.schedule,
            c.students,
            <RowActions
              key={c.id}
              onEdit={() => startEdit(c)}
              onDelete={() => remove(c.id)}
            />,
          ])}
        />
      </FeaturePanel>
    </PageShell>
  )
}
