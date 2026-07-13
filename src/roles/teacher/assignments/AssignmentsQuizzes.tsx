import { useRef, useState } from 'react'
import {
  PageShell,
  ActionButton,
  DataTable,
  FeaturePanel,
  FilePickField,
  FileViewButton,
  PageHeader,
  RowActions,
  StackMessage,
} from '../../../components/ui'
import { useAppData } from '../../../data/AppDataContext'
import type { AssignmentItem } from '../../../data/appData'
import {
  FILE_ACCEPT,
  readFileAsDataUrl,
  validateUpload,
} from '../../../lib/files'

const empty = {
  title: '',
  kind: 'Assignment',
  klass: 'Biology 101',
  deadline: '',
}

type Attach = {
  teacherFileName?: string
  teacherFileData?: string
  teacherFileMime?: string
}

export function AssignmentsQuizzes() {
  const { data, setAssignmentItems, setStudentAssignments } = useAppData()
  const [form, setForm] = useState(empty)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [attachFile, setAttachFile] = useState<File | null>(null)
  const [existingAttach, setExistingAttach] = useState<Attach>({})
  const [msg, setMsg] = useState('')
  const fileRef = useRef<HTMLInputElement | null>(null)

  const classOptions = Array.from(
    new Set([
      ...data.teacherClasses.map((c) => c.title),
      'Biology 101',
      'Biology Lab',
      'Environmental Sci',
    ]),
  )

  const reset = () => {
    setForm(empty)
    setEditingId(null)
    setAttachFile(null)
    setExistingAttach({})
    if (fileRef.current) fileRef.current.value = ''
  }

  const save = async () => {
    if (!form.title || !form.deadline) {
      setMsg('Title and deadline are required.')
      return
    }

    let attach: Attach = { ...existingAttach }
    if (attachFile) {
      const err = validateUpload(attachFile)
      if (err) {
        setMsg(err)
        return
      }
      try {
        const teacherFileData = await readFileAsDataUrl(attachFile)
        attach = {
          teacherFileName: attachFile.name,
          teacherFileData,
          teacherFileMime: attachFile.type || 'application/octet-stream',
        }
      } catch {
        setMsg('Could not read the attachment. Try another file.')
        return
      }
    }

    if (editingId) {
      setAssignmentItems(
        data.assignmentItems.map((i) =>
          i.id === editingId
            ? {
                ...i,
                title: form.title,
                kind: form.kind,
                klass: form.klass,
                deadline: form.deadline,
                ...attach,
              }
            : i,
        ),
      )
      setStudentAssignments(
        data.studentAssignments.map((a) =>
          a.id === editingId
            ? {
                ...a,
                title: form.title,
                klass: form.klass,
                deadline: form.deadline,
                ...attach,
              }
            : a,
        ),
      )
      setMsg(
        `${form.kind} "${form.title}" updated${attach.teacherFileName ? ` · attached ${attach.teacherFileName}` : ''}.`,
      )
    } else {
      const prefix = form.kind === 'Quiz' ? 'QZ' : 'AS'
      const id = `${prefix}-${10 + data.assignmentItems.length}`
      setAssignmentItems([
        {
          id,
          title: form.title,
          kind: form.kind,
          klass: form.klass,
          deadline: form.deadline,
          status: 'Open',
          ...attach,
        },
        ...data.assignmentItems,
      ])
      if (form.kind === 'Assignment') {
        setStudentAssignments([
          {
            id,
            title: form.title,
            klass: form.klass,
            deadline: form.deadline,
            status: 'Not submitted',
            ...attach,
          },
          ...data.studentAssignments,
        ])
      }
      setMsg(
        `${form.kind} "${form.title}" created${attach.teacherFileName ? ` with attachment ${attach.teacherFileName}` : ''}.`,
      )
    }
    reset()
  }

  const startEdit = (i: AssignmentItem) => {
    setEditingId(i.id)
    setForm({
      title: i.title,
      kind: i.kind,
      klass: i.klass,
      deadline: i.deadline,
    })
    setAttachFile(null)
    setExistingAttach({
      teacherFileName: i.teacherFileName,
      teacherFileData: i.teacherFileData,
      teacherFileMime: i.teacherFileMime,
    })
    if (fileRef.current) fileRef.current.value = ''
    setMsg(
      i.teacherFileName
        ? `Editing ${i.id}. Current attachment: ${i.teacherFileName}. Pick a new file to replace.`
        : `Editing ${i.id}.`,
    )
  }

  const remove = (id: string) => {
    setAssignmentItems(data.assignmentItems.filter((i) => i.id !== id))
    setStudentAssignments(data.studentAssignments.filter((a) => a.id !== id))
    if (editingId === id) reset()
    setMsg(`Item ${id} deleted.`)
  }

  return (
    <PageShell>
      <PageHeader
        title="Assignments & Quizzes"
        description="Create work with an optional file attachment. Students can view and download what you attach."
      />
      <FeaturePanel title={editingId ? `Edit ${editingId}` : 'Create'}>
        <div className="grid gap-3">
          <div className="form-grid form-grid-lg-5">
            <input
              placeholder="Title"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
            />
            <select
              value={form.kind}
              onChange={(e) => setForm({ ...form, kind: e.target.value })}
              disabled={!!editingId}
            >
              <option>Assignment</option>
              <option>Quiz</option>
            </select>
            <select
              value={form.klass}
              onChange={(e) => setForm({ ...form, klass: e.target.value })}
            >
              {classOptions.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
            <input
              type="date"
              value={form.deadline}
              onChange={(e) => setForm({ ...form, deadline: e.target.value })}
            />
            <div className="flex flex-wrap gap-2">
              <ActionButton onClick={() => void save()}>
                {editingId ? 'Save changes' : 'Create'}
              </ActionButton>
              {editingId && (
                <ActionButton variant="secondary" onClick={reset}>
                  Cancel
                </ActionButton>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-2 rounded-xl border border-line/80 bg-mist/40 p-3 sm:flex-row sm:items-end">
            <FilePickField
              label="Attach file for students"
              accept={FILE_ACCEPT}
              hint={
                existingAttach.teacherFileName && !attachFile
                  ? `Current: ${existingAttach.teacherFileName}`
                  : attachFile
                    ? `Selected: ${attachFile.name}`
                    : 'PDF, Word, text, or images · under 2.5 MB'
              }
              inputRef={(el) => {
                fileRef.current = el
              }}
              onChange={setAttachFile}
            />
            {existingAttach.teacherFileData && (
              <FileViewButton
                fileName={existingAttach.teacherFileName}
                fileData={existingAttach.teacherFileData}
                label="Preview current"
              />
            )}
          </div>
        </div>
        {msg && <StackMessage>{msg}</StackMessage>}
      </FeaturePanel>
      <FeaturePanel title="Current items">
        <DataTable
          headers={[
            'ID',
            'Title',
            'Type',
            'Class',
            'Deadline',
            'Attachment',
            'Status',
            'Actions',
          ]}
          rows={data.assignmentItems.map((i) => [
            i.id,
            i.title,
            i.kind,
            i.klass,
            i.deadline,
            i.teacherFileData || i.teacherFileName ? (
              <FileViewButton
                key={`att-${i.id}`}
                fileName={i.teacherFileName}
                fileData={i.teacherFileData}
                label={i.teacherFileName ?? 'View'}
              />
            ) : (
              '—'
            ),
            i.status,
            <RowActions
              key={i.id}
              onEdit={() => startEdit(i)}
              onDelete={() => remove(i.id)}
            />,
          ])}
        />
      </FeaturePanel>
    </PageShell>
  )
}
