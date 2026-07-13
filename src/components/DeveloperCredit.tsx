import { Code2, Sparkles } from 'lucide-react'
import {
  APP_NAME,
  DEVELOPER_LINE,
  DEVELOPER_NAME,
  DEVELOPER_TAGLINE,
  DEVELOPER_TITLE,
} from '../data/brand'

/** Compact footer credit — used on role layouts & home */
export function DeveloperFooter({
  context,
  dark = false,
}: {
  context?: string
  dark?: boolean
}) {
  return (
    <footer
      className={`mt-auto border-t py-4 text-center backdrop-blur-sm ${
        dark
          ? 'border-white/10 bg-ink/80 text-white/55'
          : 'border-line/60 bg-surface/70 text-slate'
      }`}
    >
      <p className="text-xs leading-relaxed">
        <span
          className={`font-semibold ${dark ? 'text-white/85' : 'text-ink/80'}`}
        >
          {APP_NAME}
        </span>
        {context ? (
          <>
            <span className="mx-1.5 opacity-40">·</span>
            {context}
          </>
        ) : null}
      </p>
      <p className="mt-1.5 flex flex-wrap items-center justify-center gap-1.5 text-[11px]">
        <span
          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-semibold tracking-wide ${
            dark
              ? 'bg-accent/30 text-accent-soft'
              : 'bg-accent-soft text-accent-dark'
          }`}
        >
          <Code2 size={11} />
          {DEVELOPER_TITLE}
        </span>
        <span className={dark ? 'text-white/80' : 'font-medium text-ink'}>
          {DEVELOPER_NAME}
        </span>
      </p>
    </footer>
  )
}

/** Bold creative signature block for landing & about moments */
export function DeveloperSpotlight() {
  return (
    <section
      id="developer"
      className="relative overflow-hidden border-y border-line/70"
    >
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 70% 80% at 0% 50%, rgba(12,110,114,0.18), transparent 55%), radial-gradient(ellipse 50% 60% at 100% 20%, rgba(12,24,41,0.08), transparent 50%), linear-gradient(120deg, #f2f6fa 0%, #ffffff 45%, #d7eef0 100%)',
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'url("data:image/svg+xml,%3Csvg width=\'56\' height=\'56\' viewBox=\'0 0 56 56\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cpath d=\'M28 0L56 28L28 56L0 28z\' fill=\'%230c1829\' fill-opacity=\'1\' fill-rule=\'evenodd\'/%3E%3C/svg%3E")',
        }}
      />

      <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:py-20">
        <p className="text-[11px] font-semibold tracking-[0.18em] text-accent uppercase">
          Built by
        </p>
        <div className="mt-4 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="min-w-0">
            <h2 className="font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl lg:text-[3.35rem]">
              {DEVELOPER_NAME}
            </h2>
            <p className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-accent-dark sm:text-base">
              <Sparkles size={16} />
              {DEVELOPER_TITLE}
              <span className="text-line">·</span>
              {APP_NAME}
            </p>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate sm:text-base">
              {DEVELOPER_TAGLINE} Every role workspace, login flow, sidebar, and
              EduBot prompt was shaped to feel clear, responsive, and human.
            </p>
          </div>

          <div className="shrink-0 rounded-3xl border border-accent/20 bg-surface/80 px-5 py-4 shadow-lg shadow-accent/10 backdrop-blur-sm sm:px-6">
            <p className="font-mono text-[11px] tracking-wide text-slate uppercase">
              Signature
            </p>
            <p className="mt-1 font-display text-xl font-semibold text-ink">
              {DEVELOPER_LINE}
            </p>
            <p className="mt-1 text-xs text-slate">
              Designing school systems that stay out of the way of learning.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export function DeveloperChip({ light = false }: { light?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
        light
          ? 'border border-white/15 bg-white/10 text-white/80'
          : 'border border-line bg-mist text-accent-dark'
      }`}
      title={`${DEVELOPER_TITLE}: ${DEVELOPER_NAME}`}
    >
      <Code2 size={12} />
      {DEVELOPER_NAME}
    </span>
  )
}
