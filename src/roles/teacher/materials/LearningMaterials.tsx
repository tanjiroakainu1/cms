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
import type { Material } from '../../../data/appData'
import {
  FILE_ACCEPT,
  readFileAsDataUrl,
  validateUpload,
} from '../../../lib/files'

const empty = { title: '', klass: 'Biology 101', type: 'Document' }

export function LearningMaterials() {
  const { data, setMaterials } = useAppData()
  const [form, setForm] = useState(empty)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [file, setFile] = useState<File | null>(null)
  const [existing, setExisting] = useState<{
    fileName?: string
    fileData?: string
    fileMime?: string
  }>({})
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
    setFile(null)
    setExisting({})
    if (fileRef.current) fileRef.current.value = ''
  }

  const save = async () => {
    if (!form.title.trim()) {
      setMsg('Enter a material title.')
      return
    }

    let fileMeta = { ...existing }
    if (file) {
      const err = validateUpload(file)
      if (err) {
        setMsg(err)
        return
      }
      try {
        fileMeta = {
          fileName: file.name,
          fileData: await readFileAsDataUrl(file),
          fileMime: file.type || 'application/octet-stream',
        }
        if (!form.title.trim()) {
          setForm((f) => ({ ...f, title: file.name }))
        }
      } catch {
        setMsg('Could not read that file.')
        return
      }
    }

    if (editingId) {
      setMaterials(
        data.materials.map((m) =>
          m.id === editingId
            ? {
                ...m,
                title: form.title,
                klass: form.klass,
                type: form.type,
                ...fileMeta,
              }
            : m,
        ),
      )
      setMsg(`"${form.title}" updated.`)
    } else {
      setMaterials([
        {
          id: `MAT-${Date.now()}`,
          title: form.title || fileMeta.fileName || 'Untitled',
          klass: form.klass,
          type: form.type,
          uploaded: new Date().toLocaleDateString(),
          ...fileMeta,
        },
        ...data.materials,
      ])
      setMsg(`"${form.title}" uploaded and saved for ${form.klass}.`)
    }
    reset()
  }

  const startEdit = (m: Material) => {
    setEditingId(m.id)
    setForm({ title: m.title, klass: m.klass, type: m.type })
    setExisting({
      fileName: m.fileName,
      fileData: m.fileData,
      fileMime: m.fileMime,
    })
    setFile(null)
    if (fileRef.current) fileRef.current.value = ''
    setMsg(`Editing ${m.title}.`)
  }

  const remove = (id: string) => {
    setMaterials(data.materials.filter((m) => m.id !== id))
    if (editingId === id) reset()
    setMsg('Material deleted.')
  }

  return (
    <PageShell>
      <PageHeader
        title="Learning Materials"
        description="Choose a file to attach. Students can view and download what you upload."
      />
      <FeaturePanel title={editingId ? 'Edit material' : 'Upload material'}>
        <div className="grid gap-3">
          <div className="form-grid form-grid-lg-4">
            <input
              placeholder="File title"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
            />
            <select
              value={form.klass}
              onChange={(e) => setForm({ ...form, klass: e.target.value })}
            >
              {classOptions.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
            <select
              value={form.type}
              onChange={(e) => setForm({ ...form, type: e.target.value })}
            >
              <option>Document</option>
              <option>Presentation</option>
              <option>Video</option>
            </select>
            <div className="flex flex-wrap gap-2">
              <ActionButton onClick={() => void save()}>
                {editingId ? 'Save changes' : 'Upload'}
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
              label="Choose file"
              accept={FILE_ACCEPT}
              hint={
                file
                  ? `Selected: ${file.name}`
                  : existing.fileName
                    ? `Current: ${existing.fileName}`
                    : 'Optional attachment for students · under 2.5 MB'
              }
              inputRef={(el) => {
                fileRef.current = el
              }}
              onChange={setFile}
            />
            {existing.fileData && (
              <FileViewButton
                fileName={existing.fileName}
                fileData={existing.fileData}
                label="Preview"
              />
            )}
          </div>
        </div>
        {msg && <StackMessage>{msg}</StackMessage>}
      </FeaturePanel>
      <FeaturePanel title="Shared materials">
        <DataTable
          headers={['Title', 'Class', 'Type', 'File', 'Uploaded', 'Actions']}
          rows={data.materials.map((m) => [
            m.title,
            m.klass,
            m.type,
            m.fileData || m.fileName ? (
              <FileViewButton
                key={`f-${m.id}`}
                fileName={m.fileName ?? m.title}
                fileData={m.fileData}
              />
            ) : (
              '—'
            ),
            m.uploaded,
            <RowActions
              key={m.id}
              onEdit={() => startEdit(m)}
              onDelete={() => remove(m.id)}
            />,
          ])}
        />
      </FeaturePanel>
    </PageShell>
  )
}
