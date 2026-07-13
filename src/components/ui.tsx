import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'
import type { ActivityItem, NavItem, StatItem } from '../types'

export function PageShell({ children }: { children: ReactNode }) {
  return <div className="page-stack animate-[fadeUp_0.35s_ease-out]">{children}</div>
}

export function PageHeader({
  title,
  description,
  actions,
}: {
  title: string
  description?: string
  actions?: ReactNode
}) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0">
        <h1 className="font-display text-[1.35rem] leading-tight font-semibold tracking-tight text-ink sm:text-2xl lg:text-[1.85rem]">
          {title}
        </h1>
        {description && (
          <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-slate sm:text-[0.95rem]">
            {description}
          </p>
        )}
      </div>
      {actions && (
        <div className="flex flex-wrap gap-2 sm:max-w-md sm:justify-end">
          {actions}
        </div>
      )}
    </div>
  )
}

export function WelcomeBand({
  name,
  roleLabel,
  email,
  extra,
}: {
  name: string
  roleLabel: string
  email: string
  extra?: string
}) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-accent/15 bg-gradient-to-br from-accent-soft via-surface to-mist p-4 sm:p-5 lg:p-6">
      <div
        className="pointer-events-none absolute -top-10 -right-8 h-36 w-36 rounded-full bg-accent/10 blur-2xl"
        aria-hidden
      />
      <p className="relative text-[11px] font-semibold uppercase tracking-[0.14em] text-accent-dark">
        Signed in
      </p>
      <p className="relative mt-1 font-display text-xl font-semibold text-ink sm:text-2xl">
        Hello, {name}
      </p>
      <p className="relative mt-1.5 max-w-xl text-sm leading-relaxed text-slate">
        {roleLabel}
        <span className="mx-1.5 text-line">·</span>
        <span className="break-all">{email}</span>
        {extra ? (
          <>
            <span className="mx-1.5 text-line">·</span>
            {extra}
          </>
        ) : null}
      </p>
    </div>
  )
}

export function StatGrid({ stats }: { stats: StatItem[] }) {
  return (
    <div className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="soft-card px-3 py-3.5 transition hover:-translate-y-0.5 hover:shadow-md sm:px-4 sm:py-4"
        >
          <p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-slate sm:text-[11px]">
            {stat.label}
          </p>
          <p className="mt-1.5 font-display text-xl font-semibold tracking-tight text-ink sm:text-2xl">
            {stat.value}
          </p>
          {stat.hint && (
            <p className="mt-1 text-[11px] leading-snug text-slate sm:text-xs">
              {stat.hint}
            </p>
          )}
        </div>
      ))}
    </div>
  )
}

export function QuickAccessGrid({
  items,
  basePath,
}: {
  items: NavItem[]
  basePath: string
}) {
  const links = items.filter((n) => n.path !== basePath)
  return (
    <section>
      <SectionLabel>Quick access</SectionLabel>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-2.5 lg:grid-cols-4">
        {links.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className="group soft-card px-3 py-3.5 text-sm font-semibold text-ink no-underline transition hover:-translate-y-0.5 hover:border-accent hover:bg-accent-soft hover:shadow-md active:translate-y-0 sm:px-4"
          >
            <span className="block leading-snug">{item.label}</span>
            <span className="mt-1.5 block text-[11px] font-medium text-slate transition group-hover:text-accent-dark">
              Open →
            </span>
          </Link>
        ))}
      </div>
    </section>
  )
}

export function ActivityList({ items }: { items: ActivityItem[] }) {
  const tone: Record<ActivityItem['type'], string> = {
    info: 'bg-mist text-slate',
    success: 'bg-accent-soft text-accent-dark',
    warning: 'bg-orange-50 text-warn',
  }

  return (
    <ul className="soft-card divide-y divide-line overflow-hidden">
      {items.map((item) => (
        <li
          key={item.id}
          className="flex items-start gap-3 px-3.5 py-3.5 transition hover:bg-mist/40 sm:px-4"
        >
          <span
            className={`mt-0.5 shrink-0 rounded-md px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${tone[item.type]}`}
          >
            {item.type}
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium leading-snug text-ink">
              {item.title}
            </p>
            <p className="mt-0.5 text-xs text-slate">{item.time}</p>
          </div>
        </li>
      ))}
    </ul>
  )
}

export function FeaturePanel({
  title,
  description,
  children,
  action,
}: {
  title: string
  description?: string
  children: ReactNode
  action?: ReactNode
}) {
  return (
    <section className="soft-card overflow-hidden">
      <div className="flex flex-col gap-2 border-b border-line/80 bg-mist/35 px-3.5 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-5">
        <div className="min-w-0">
          <h2 className="text-[0.95rem] font-semibold text-ink sm:text-base">
            {title}
          </h2>
          {description && (
            <p className="mt-0.5 text-sm leading-relaxed text-slate">
              {description}
            </p>
          )}
        </div>
        {action && <div className="shrink-0">{action}</div>}
      </div>
      <div className="px-3.5 py-4 sm:px-5 sm:py-5">{children}</div>
    </section>
  )
}

export function ActionButton({
  children,
  variant = 'primary',
  onClick,
  type = 'button',
  className = '',
  disabled,
}: {
  children: ReactNode
  variant?: 'primary' | 'secondary' | 'danger'
  onClick?: () => void
  type?: 'button' | 'submit'
  className?: string
  disabled?: boolean
}) {
  const styles = {
    primary:
      'bg-accent text-white shadow-sm shadow-accent/20 hover:bg-accent-dark',
    secondary:
      'border border-line bg-surface text-ink hover:border-accent/40 hover:bg-mist',
    danger: 'bg-warn text-white hover:opacity-90',
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 ${styles[variant]} ${className}`}
    >
      {children}
    </button>
  )
}

export function RowActions({
  onEdit,
  onDelete,
  extra,
}: {
  onEdit?: () => void
  onDelete?: () => void
  extra?: ReactNode
}) {
  const compact = '!min-h-9 !rounded-lg !px-2.5 !py-1.5 text-xs'
  return (
    <div className="flex flex-wrap items-center justify-end gap-1.5">
      {extra}
      {onEdit && (
        <ActionButton variant="secondary" className={compact} onClick={onEdit}>
          Edit
        </ActionButton>
      )}
      {onDelete && (
        <ActionButton variant="danger" className={compact} onClick={onDelete}>
          Delete
        </ActionButton>
      )}
    </div>
  )
}

export function FileViewButton({
  fileName,
  fileData,
  className = '',
  label,
}: {
  fileName?: string
  fileData?: string
  className?: string
  label?: string
}) {
  if (!fileName && !fileData) {
    return <span className="text-xs text-slate">No file</span>
  }
  if (!fileData) {
    return (
      <span
        className="text-xs text-slate"
        title="File name only — no preview data"
      >
        {fileName}
      </span>
    )
  }
  return (
    <a
      href={fileData}
      target="_blank"
      rel="noreferrer"
      download={fileName}
      className={`inline-flex min-h-9 items-center justify-center rounded-lg border border-accent/30 bg-accent-soft px-2.5 py-1.5 text-xs font-semibold text-accent-dark no-underline transition hover:border-accent ${className}`}
    >
      {label ?? (fileName ? `View ${fileName}` : 'View file')}
    </a>
  )
}

export function FilePickField({
  id,
  label = 'Choose file',
  accept,
  onChange,
  hint,
  inputRef,
}: {
  id?: string
  label?: string
  accept?: string
  onChange: (file: File | null) => void
  hint?: string
  inputRef?: (el: HTMLInputElement | null) => void
}) {
  return (
    <label className="flex min-w-0 flex-1 flex-col gap-1.5 text-sm">
      <span className="text-xs font-semibold uppercase tracking-wide text-slate">
        {label}
      </span>
      <input
        id={id}
        ref={inputRef}
        type="file"
        accept={accept}
        className="block w-full text-sm text-slate file:mr-3 file:rounded-lg file:border-0 file:bg-accent file:px-3 file:py-2 file:text-sm file:font-semibold file:text-white hover:file:bg-accent-dark"
        onChange={(e) => onChange(e.target.files?.[0] ?? null)}
      />
      {hint && <span className="text-xs text-slate">{hint}</span>}
    </label>
  )
}

export function DataTable({
  headers,
  rows,
}: {
  headers: string[]
  rows: ReactNode[][]
}) {
  return (
    <>
      {/* Mobile cards */}
      <div className="space-y-2.5 sm:hidden">
        {rows.length === 0 ? (
          <EmptyHint message="No records yet." />
        ) : (
          rows.map((row, i) => (
            <div key={i} className="list-card space-y-1.5">
              {row.map((cell, j) => (
                <div
                  key={j}
                  className="flex items-baseline justify-between gap-3"
                >
                  <span className="text-[11px] font-semibold uppercase tracking-wide text-slate">
                    {headers[j]}
                  </span>
                  <span className="text-right text-sm font-medium text-ink break-all">
                    {cell}
                  </span>
                </div>
              ))}
            </div>
          ))
        )}
      </div>

      {/* Desktop table */}
      <div className="hidden overflow-hidden rounded-xl border border-line/80 sm:block">
        <div className="scrollbar-thin overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead>
              <tr className="bg-mist/60 text-[11px] uppercase tracking-[0.06em] text-slate">
                {headers.map((h) => (
                  <th
                    key={h}
                    className="px-3.5 py-3 font-semibold whitespace-nowrap"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr
                  key={i}
                  className="border-t border-line/70 transition hover:bg-mist/40"
                >
                  {row.map((cell, j) => (
                    <td
                      key={j}
                      className="px-3.5 py-3 text-ink whitespace-nowrap"
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}

export function EmptyHint({ message }: { message: string }) {
  return (
    <p className="rounded-xl bg-mist px-3.5 py-2.5 text-sm text-slate">
      {message}
    </p>
  )
}

export function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <h2 className="mb-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate">
      {children}
    </h2>
  )
}

export function FieldLabel({ children }: { children: ReactNode }) {
  return (
    <span className="mb-1.5 block text-sm font-medium text-ink">{children}</span>
  )
}

export function StatusPill({
  children,
  tone = 'neutral',
}: {
  children: ReactNode
  tone?: 'neutral' | 'ok' | 'warn' | 'accent'
}) {
  const map = {
    neutral: 'bg-mist text-slate',
    ok: 'bg-emerald-50 text-ok',
    warn: 'bg-orange-50 text-warn',
    accent: 'bg-accent-soft text-accent-dark',
  }
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${map[tone]}`}
    >
      {children}
    </span>
  )
}

export function StackMessage({
  children,
  tone = 'accent',
}: {
  children: ReactNode
  tone?: 'accent' | 'warn' | 'ok'
}) {
  const map = {
    accent: 'bg-accent-soft text-accent-dark',
    warn: 'bg-orange-50 text-warn',
    ok: 'bg-emerald-50 text-ok',
  }
  return (
    <p className={`mt-3 rounded-xl px-3.5 py-2.5 text-sm ${map[tone]}`}>
      {children}
    </p>
  )
}
