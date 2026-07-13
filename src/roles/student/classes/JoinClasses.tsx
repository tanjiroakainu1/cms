import { useState } from 'react'
import {
  PageShell,
  ActionButton,
  DataTable,
  FeaturePanel,
  PageHeader,
  StackMessage,
} from '../../../components/ui'
import { useAppData } from '../../../data/AppDataContext'

export function JoinClasses() {
  const { data, setEnrolled } = useAppData()
  const [code, setCode] = useState('')
  const [msg, setMsg] = useState('')

  const joinByCode = () => {
    if (!code.trim()) {
      setMsg('Enter a class code.')
      return
    }
    setEnrolled([
      ...data.enrolled,
      {
        id: `CL-X-${Date.now()}`,
        title: `Joined via ${code.toUpperCase()}`,
        teacher: 'TBA',
        section: 'Enrolled',
      },
    ])
    setCode('')
    setMsg('Successfully joined class (saved).')
  }

  const enroll = (row: (typeof data.availableClasses)[0]) => {
    if (data.enrolled.some((e) => e.id === row.id)) {
      setMsg('Already enrolled.')
      return
    }
    setEnrolled([...data.enrolled, row])
    setMsg(`Enrolled in ${row.title} (saved).`)
  }

  return (
    <PageShell>
      <PageHeader
        title="My Classes"
        description="Enrollments are stored and stay when you browse other student pages."
      />
      <FeaturePanel title="Join with class code">
        <div className="flex flex-wrap gap-2">
          <input
            className="max-w-xs uppercase"
            placeholder="e.g. BIO101"
            value={code}
            onChange={(e) => setCode(e.target.value)}
          />
          <ActionButton onClick={joinByCode}>Join</ActionButton>
        </div>
        {msg && <StackMessage>{msg}</StackMessage>}
      </FeaturePanel>
      <FeaturePanel title="Enrolled">
        <DataTable
          headers={['ID', 'Class', 'Teacher', 'Section']}
          rows={data.enrolled.map((e) => [
            e.id,
            e.title,
            e.teacher,
            e.section,
          ])}
        />
      </FeaturePanel>
      <FeaturePanel title="Available to join">
        <DataTable
          headers={['ID', 'Class', 'Teacher', 'Section']}
          rows={data.availableClasses.map((a) => [
            a.id,
            a.title,
            a.teacher,
            a.section,
          ])}
        />
        <div className="mt-3 flex flex-wrap gap-2">
          {data.availableClasses.map((a) => (
            <ActionButton
              key={a.id}
              variant="secondary"
              onClick={() => enroll(a)}
            >
              Enroll {a.title}
            </ActionButton>
          ))}
        </div>
      </FeaturePanel>
    </PageShell>
  )
}
