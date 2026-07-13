import {
  PageShell,
  ActionButton,
  FeaturePanel,
  PageHeader,
  StackMessage,
} from '../../../components/ui'
import { useAppData } from '../../../data/AppDataContext'

const questions = [
  {
    q: 'What is the powerhouse of the cell?',
    options: ['Nucleus', 'Mitochondria', 'Ribosome', 'Golgi'],
    answer: 1,
  },
  {
    q: 'DNA stands for…',
    options: [
      'Deoxyribonucleic acid',
      'Dynamic nuclear atom',
      'Dual nucleic acid',
      'None of these',
    ],
    answer: 0,
  },
  {
    q: 'Photosynthesis occurs in the…',
    options: ['Mitochondria', 'Chloroplast', 'Vacuole', 'Cytoplasm'],
    answer: 1,
  },
]

export function TakeQuizzes() {
  const { data, setQuiz } = useAppData()
  const { answers, score, started } = data.quiz

  const submit = () => {
    let correct = 0
    questions.forEach((q, i) => {
      if (answers[i] === q.answer) correct += 1
    })
    setQuiz({
      ...data.quiz,
      score: Math.round((correct / questions.length) * 100),
    })
  }

  return (
    <PageShell>
      <PageHeader
        title="Take Quizzes"
        description="Answers and scores are saved so progress survives navigation."
      />
      {!started ? (
        <FeaturePanel
          title="Open quiz: Cell Structure"
          description="3 questions · Auto-scored · Biology 101"
        >
          <ActionButton
            onClick={() => setQuiz({ ...data.quiz, started: true })}
          >
            Start quiz
          </ActionButton>
          {score !== null && (
            <StackMessage tone="ok">
              Last saved score: {score}%
            </StackMessage>
          )}
        </FeaturePanel>
      ) : (
        <FeaturePanel title="Cell Structure Quiz">
          <div className="space-y-5">
            {questions.map((item, qi) => (
              <div key={qi} className="soft-card p-3.5 sm:p-4">
                <p className="mb-3 text-sm font-semibold text-ink">
                  {qi + 1}. {item.q}
                </p>
                <div className="flex flex-col gap-2">
                  {item.options.map((opt, oi) => {
                    const selected = answers[qi] === oi
                    return (
                      <label
                        key={oi}
                        className={`flex cursor-pointer items-center gap-3 rounded-xl border px-3.5 py-3 text-sm transition ${
                          selected
                            ? 'border-accent bg-accent-soft font-medium text-accent-dark'
                            : 'border-line bg-surface hover:bg-mist'
                        }`}
                      >
                        <input
                          type="radio"
                          className="accent-[var(--color-accent)]"
                          name={`q-${qi}`}
                          checked={selected}
                          onChange={() => {
                            const next = [...answers]
                            next[qi] = oi
                            setQuiz({
                              ...data.quiz,
                              answers: next,
                              score: null,
                            })
                          }}
                        />
                        {opt}
                      </label>
                    )
                  })}
                </div>
              </div>
            ))}
            <ActionButton onClick={submit}>Submit quiz</ActionButton>
            {score !== null && (
              <StackMessage tone="ok">
                Score: {score}% — saved to your quiz history.
              </StackMessage>
            )}
          </div>
        </FeaturePanel>
      )}
    </PageShell>
  )
}
