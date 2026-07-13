import {
  PageShell,
  ActionButton,
  FeaturePanel,
  PageHeader,
} from '../../../components/ui'
import { useAppData } from '../../../data/AppDataContext'

export function ProgressReports() {
  const { data, setLastProgressReport } = useAppData()

  return (
    <PageShell>
      <PageHeader
        title="Progress Reports"
        description="Generated reports stay available when you navigate away and return."
      />
      <FeaturePanel title="Generate progress report">
        <ActionButton
          onClick={() =>
            setLastProgressReport(
              'Casey Morgan — Midterm Progress: Overall 89%. Strengths in Biology Lab. Attendance excellent (96%). Generated ' +
                new Date().toLocaleString(),
            )
          }
        >
          Generate report
        </ActionButton>
        {data.lastProgressReport && (
          <div className="mt-4 rounded-xl bg-accent-soft px-4 py-3 text-sm text-accent-dark">
            <p>{data.lastProgressReport}</p>
            <div className="mt-2">
              <ActionButton
                variant="secondary"
                onClick={() => alert('Download started (demo).')}
              >
                Download PDF
              </ActionButton>
            </div>
          </div>
        )}
      </FeaturePanel>
    </PageShell>
  )
}
