import { useState } from 'react'
import {
  PageShell,
  ActionButton,
  FeaturePanel,
  FieldLabel,
  PageHeader,
  StackMessage,
} from '../../../components/ui'
import { useAppData } from '../../../data/AppDataContext'

export function AcademicSettings() {
  const { data, setAcademic } = useAppData()
  const [gradingScale, setGradingScale] = useState(data.academic.gradingScale)
  const [latePolicy, setLatePolicy] = useState(data.academic.latePolicy)
  const [passMark, setPassMark] = useState(data.academic.passMark)
  const [saved, setSaved] = useState(false)

  const save = () => {
    setAcademic({ gradingScale, latePolicy, passMark })
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  return (
    <PageShell>
      <PageHeader
        title="Academic Settings"
        description="Configure grading scales, pass marks, and late policy. Saved values persist across pages."
      />
      <FeaturePanel title="System academic configuration">
        <div className="grid max-w-xl gap-4">
          <label className="block text-sm">
            <FieldLabel>Grading scale</FieldLabel>
            <select
              value={gradingScale}
              onChange={(e) => setGradingScale(e.target.value)}
            >
              <option>Percentage (0–100)</option>
              <option>Letter (A–F)</option>
              <option>GPA (1.0–4.0)</option>
            </select>
          </label>
          <label className="block text-sm">
            <FieldLabel>Late policy</FieldLabel>
            <select
              value={latePolicy}
              onChange={(e) => setLatePolicy(e.target.value)}
            >
              <option>Accept until 3 days, −10%</option>
              <option>No late submissions</option>
              <option>Accept with teacher approval</option>
            </select>
          </label>
          <label className="block text-sm">
            <FieldLabel>Passing mark</FieldLabel>
            <input
              value={passMark}
              onChange={(e) => setPassMark(e.target.value)}
            />
          </label>
          <ActionButton onClick={save}>Save settings</ActionButton>
          {saved && (
            <StackMessage tone="ok">Academic settings saved permanently.</StackMessage>
          )}
        </div>
      </FeaturePanel>
    </PageShell>
  )
}
