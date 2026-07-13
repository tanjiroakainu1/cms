import { useState } from 'react'
import {
  PageShell,
  ActionButton,
  FeaturePanel,
  PageHeader,
  StackMessage,
} from '../../../components/ui'
import { useAppData } from '../../../data/AppDataContext'
import type { AttendanceStatus } from '../../../data/appData'

export function RecordAttendance() {
  const { data, setAttendance, updateAttendanceStatus } = useAppData()
  const [saved, setSaved] = useState(false)

  const markAllPresent = () => {
    setAttendance(
      data.attendance.map((s) => ({ ...s, status: 'Present' as const })),
    )
    setSaved(false)
  }

  return (
    <PageShell>
      <PageHeader
        title="Record Attendance"
        description="Marks are stored and stay after redirects. Save confirms today’s roster."
        actions={
          <>
            <ActionButton variant="secondary" onClick={markAllPresent}>
              Mark all present
            </ActionButton>
            <ActionButton onClick={() => setSaved(true)}>
              Save attendance
            </ActionButton>
          </>
        }
      />
      <FeaturePanel
        title="Biology 101 — Today"
        description="Tap a status to update each student (auto-saved)."
      >
        <ul className="space-y-2.5">
          {data.attendance.map((s) => (
            <li
              key={s.id}
              className="list-card flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="min-w-0">
                <p className="text-sm font-semibold text-ink">{s.name}</p>
                <p className="text-xs text-slate">{s.id}</p>
              </div>
              <div className="grid grid-cols-3 gap-1.5 sm:flex sm:gap-1.5">
                {(['Present', 'Late', 'Absent'] as AttendanceStatus[]).map(
                  (st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => {
                        updateAttendanceStatus(s.id, st)
                        setSaved(false)
                      }}
                      className={`min-h-10 rounded-xl px-3 py-2 text-xs font-semibold transition sm:min-h-9 ${
                        s.status === st
                          ? st === 'Present'
                            ? 'bg-accent text-white shadow-sm'
                            : st === 'Late'
                              ? 'bg-warn text-white shadow-sm'
                              : 'bg-ink text-white shadow-sm'
                          : 'border border-line bg-surface text-slate hover:bg-mist'
                      }`}
                    >
                      {st}
                    </button>
                  ),
                )}
              </div>
            </li>
          ))}
        </ul>
        {saved && (
          <StackMessage tone="ok">
            Attendance confirmed for today (already persisted).
          </StackMessage>
        )}
      </FeaturePanel>
    </PageShell>
  )
}
