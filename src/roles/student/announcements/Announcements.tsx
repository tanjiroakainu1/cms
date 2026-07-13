import { PageShell, FeaturePanel, PageHeader } from '../../../components/ui'

const items = [
  {
    title: 'Lab cancellation Friday',
    meta: 'Biology Lab · Jul 13 · Classroom',
    body: 'Lab moved to next week due to facility maintenance.',
  },
  {
    title: 'Midterm week reminder',
    meta: 'School · Jul 12 · School-wide',
    body: 'Midterms run Jul 21–25. Review schedules in your portal.',
  },
  {
    title: 'Assignment due Jul 18',
    meta: 'Biology Lab · Reminder',
    body: 'Lab Report 3 is due Friday. Submit via Assignments.',
  },
]

export function StudentAnnouncements() {
  return (
    <PageShell>
      <PageHeader
        title="Announcements & Notifications"
        description="Classroom posts, school announcements, and assignment reminders."
      />
      <FeaturePanel title="Inbox">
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
