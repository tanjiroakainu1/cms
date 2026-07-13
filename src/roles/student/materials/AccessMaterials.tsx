import {
  PageShell,
  DataTable,
  FeaturePanel,
  FileViewButton,
  PageHeader,
} from '../../../components/ui'
import { useAppData } from '../../../data/AppDataContext'

export function AccessMaterials() {
  const { data } = useAppData()

  return (
    <PageShell>
      <PageHeader
        title="Learning Materials"
        description="View and download files your teachers attached to each resource."
      />
      <FeaturePanel title="Available resources">
        <DataTable
          headers={['Title', 'Class', 'Type', 'Uploaded', 'File']}
          rows={data.materials.map((m) => [
            m.title,
            m.klass,
            m.type,
            m.uploaded,
            m.fileData || m.fileName ? (
              <FileViewButton
                key={m.id}
                fileName={m.fileName ?? m.title}
                fileData={m.fileData}
                label="View / download"
              />
            ) : (
              <span key={m.id} className="text-xs text-slate">
                Title only
              </span>
            ),
          ])}
        />
        {data.materials.length === 0 && (
          <p className="mt-2 text-sm text-slate">No materials yet.</p>
        )}
      </FeaturePanel>
    </PageShell>
  )
}
