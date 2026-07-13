import { PageShell, FeaturePanel, PageHeader } from '../../../components/ui'

const items = [
  {
    title: 'Lab cancellation Friday',
    meta: 'Classroom · Biology Lab · Jul 13',
    body: 'Lab moved to next week due to facility maintenance.',
  },
  {
    title: 'Midterm week reminder',
    meta: 'School · Jul 12',
    body: 'Midterms run Jul 21–25. Please ensure your student is prepared.',
  },
]

export function ParentAnnouncements() {
  return (
    <PageShell>
      <PageHeader
        title="Announcements"
        description="School and classroom announcements for your family."
      />
      <FeaturePanel title="Feed">
        <ul className="space-y-2.5">
          {items.map((item) => (
            <li key={item.title} className="list-card">
              <p className="font-semibold text-ink">{item.title}</p>
              <p className="mt-1 text-xs text-slate">{item.meta}</p>
              <p className="mt-2 text-sm leading-relaxed text-slate">{item.body}</p>
            </li>
          ))}
        </ul>
      </FeaturePanel>
    </PageShell>
  )
}
