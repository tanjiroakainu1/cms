import { useMemo, useRef, useState } from 'react'
import {
  PageShell,
  ActionButton,
  FeaturePanel,
  FilePickField,
  FileViewButton,
  PageHeader,
  StackMessage,
  StatusPill,
} from '../../../components/ui'
import { useAuth } from '../../../auth/AuthContext'
import { useAppData } from '../../../data/AppDataContext'
import {
  FILE_ACCEPT,
  readFileAsDataUrl,
  validateUpload,
} from '../../../lib/files'

export function SubmitAssignments() {
  const { user } = useAuth()
  const { data, submitStudentAssignment } = useAppData()
  const [selected, setSelected] = useState<Record<string, File | null>>({})
  const [msg, setMsg] = useState('')
  const inputRefs = useRef<Record<string, HTMLInputElement | null>>({})

  /** Merge teacher attachments from teacher assignment list by id */
  const assignments = useMemo(
    () =>
      data.studentAssignments.map((a) => {
        const teacherItem = data.assignmentItems.find((i) => i.id === a.id)
        return {
          ...a,
          teacherFileName:
            a.teacherFileName ?? teacherItem?.teacherFileName,
          teacherFileData:
            a.teacherFileData ?? teacherItem?.teacherFileData,
          teacherFileMime:
            a.teacherFileMime ?? teacherItem?.teacherFileMime,
        }
      }),
    [data.studentAssignments, data.assignmentItems],
  )

  const onPick = (id: string, file: File | null) => {
    setSelected((prev) => ({ ...prev, [id]: file }))
  }

  const submit = async (id: string) => {
    const file = selected[id]
    if (!file) {
      setMsg('Choose a file before submitting.')
      return
    }
    const err = validateUpload(file)
    if (err) {
      setMsg(err)
      return
    }
    try {
      const fileData = await readFileAsDataUrl(file)
      submitStudentAssignment(id, user?.name ?? 'Student', {
        fileName: file.name,
        fileData,
        fileMime: file.type || 'application/octet-stream',
      })
      setSelected((prev) => ({ ...prev, [id]: null }))
      if (inputRefs.current[id]) inputRefs.current[id]!.value = ''
      setMsg(
        `Submitted "${file.name}" for ${id}. Your teacher can view it in Grading.`,
      )
    } catch {
      setMsg('Could not read that file. Try another PDF or document.')
    }
  }

  return (
    <PageShell>
      <PageHeader
        title="Submit Assignments"
        description="View files your teacher attached, then choose your own file to submit."
      />
      <FeaturePanel title="Assignments">
        <ul className="space-y-3">
          {assignments.map((a) => {
            const hasTeacher =
              Boolean(a.teacherFileName) || Boolean(a.teacherFileData)
            return (
              <li key={a.id} className="list-card flex flex-col gap-3">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-ink">
                      {a.title}{' '}
                      <span className="font-normal text-slate">({a.id})</span>
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate">
                      {a.klass} · Due {a.deadline}
                    </p>
                    <div className="mt-2">
                      <StatusPill
                        tone={a.status === 'Submitted' ? 'ok' : 'warn'}
                      >
                        {a.status}
                      </StatusPill>
                    </div>
                  </div>
                </div>

                {/* Teacher attachment */}
                <div className="rounded-xl border border-accent/20 bg-accent-soft/40 px-3 py-2.5">
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-accent-dark">
                    Teacher attachment
                  </p>
                  {hasTeacher ? (
                    <div className="mt-2 flex flex-wrap items-center gap-2">
                      <span className="text-sm text-ink">
                        {a.teacherFileName ?? 'Attached file'}
                      </span>
                      <FileViewButton
                        fileName={a.teacherFileName}
                        fileData={a.teacherFileData}
                        label="View teacher file"
                      />
                    </div>
                  ) : (
                    <p className="mt-1 text-sm text-slate">
                      No file attached by the teacher yet.
                    </p>
                  )}
                </div>

                {/* Student submission */}
                {a.status === 'Not submitted' ? (
                  <div className="flex flex-col gap-2 border-t border-line/70 pt-3 sm:flex-row sm:items-end">
                    <FilePickField
                      label="Choose file to submit"
                      accept={FILE_ACCEPT}
                      hint={
                        selected[a.id]
                          ? `Selected: ${selected[a.id]!.name}`
                          : 'PDF, Word, text, or images · under 2.5 MB'
                      }
                      inputRef={(el) => {
                        inputRefs.current[a.id] = el
                      }}
                      onChange={(file) => onPick(a.id, file)}
                    />
                    <ActionButton
                      onClick={() => void submit(a.id)}
                      className="w-full sm:w-auto sm:shrink-0"
                      disabled={!selected[a.id]}
                    >
                      Submit file
                    </ActionButton>
                  </div>
                ) : (
                  <div className="flex flex-col gap-3 border-t border-line/70 pt-3">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                      <p className="text-sm text-slate">
                        Your submission:{' '}
                        <span className="font-medium text-ink">
                          {a.fileName ?? a.file ?? '—'}
                        </span>
                      </p>
                      <FileViewButton
                        fileName={a.fileName ?? a.file}
                        fileData={a.fileData}
                        label="View my file"
                      />
                    </div>
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-end">
                      <FilePickField
                        label="Replace file"
                        accept={FILE_ACCEPT}
                        hint={
                          selected[a.id]
                            ? `Selected: ${selected[a.id]!.name}`
                            : 'Optional — pick a new file to resubmit'
                        }
                        inputRef={(el) => {
                          inputRefs.current[a.id] = el
                        }}
                        onChange={(file) => onPick(a.id, file)}
                      />
                      <ActionButton
                        variant="secondary"
                        className="w-full sm:w-auto"
                        disabled={!selected[a.id]}
                        onClick={() => void submit(a.id)}
                      >
                        Replace & resubmit
                      </ActionButton>
                    </div>
                  </div>
                )}
              </li>
            )
          })}
        </ul>
        {msg && (
          <StackMessage
            tone={
              msg.includes('too large') || msg.includes('Choose')
                ? 'warn'
                : 'ok'
            }
          >
            {msg}
          </StackMessage>
        )}
      </FeaturePanel>
    </PageShell>
  )
}
