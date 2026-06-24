// Multiple-choice question with big tappable options; disabled after answering.
// Instant emerald/rose color feedback per design-system.

import { useState } from 'react'
import { CheckCircle, XCircle, Circle } from 'lucide-react'

interface Question {
  question: string
  options: string[]
  correct: number // 0-based index
  explanation: string
}

interface Props {
  question: Question
  onAnswer: (isCorrect: boolean) => void
}

export function MultipleChoice({ question, onAnswer }: Props) {
  const [selected, setSelected] = useState<number | null>(null)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = () => {
    if (selected === null) return
    setSubmitted(true)
    onAnswer(selected === question.correct)
  }

  return (
    <div>
      <p className="font-medium mb-4 text-base text-foreground leading-snug">
        {question.question}
      </p>
      <div className="space-y-2.5">
        {question.options.map((opt, i) => {
          const isCorrect = submitted && i === question.correct
          const isWrong = submitted && i === selected && i !== question.correct
          const isPassive = submitted && i !== question.correct && i !== selected

          return (
            <label
              key={i}
              className={`flex items-center gap-3 p-3.5 rounded-button border cursor-pointer
                          transition-all duration-150 select-none
                          ${submitted
                            ? isCorrect
                              ? 'border-emerald-400 bg-emerald-50 dark:bg-emerald-900/20 dark:border-emerald-700'
                              : isWrong
                              ? 'border-rose-400 bg-rose-50 dark:bg-rose-900/20 dark:border-rose-700'
                              : isPassive
                              ? 'border-border opacity-50'
                              : 'border-border'
                            : selected === i
                            ? 'border-primary bg-primary/8 dark:bg-primary/10'
                            : 'border-border hover:border-primary/50 hover:bg-accent/40'
                          }`}
            >
              <input
                type="radio"
                name="mc-option"
                value={i}
                checked={selected === i}
                disabled={submitted}
                onChange={() => setSelected(i)}
                className="sr-only"
              />
              {/* Custom radio indicator */}
              <span className="shrink-0">
                {submitted && isCorrect ? (
                  <CheckCircle size={16} strokeWidth={1.75} className="text-emerald-600 dark:text-emerald-400" />
                ) : submitted && isWrong ? (
                  <XCircle size={16} strokeWidth={1.75} className="text-rose-600 dark:text-rose-400" />
                ) : (
                  <Circle
                    size={16}
                    strokeWidth={1.75}
                    className={selected === i ? 'text-primary' : 'text-muted-foreground'}
                  />
                )}
              </span>
              <span className={`text-sm leading-snug ${
                isCorrect
                  ? 'text-emerald-700 dark:text-emerald-300 font-medium'
                  : isWrong
                  ? 'text-rose-700 dark:text-rose-300'
                  : 'text-foreground'
              }`}>
                {opt}
              </span>
            </label>
          )
        })}
      </div>

      {!submitted && (
        <button
          onClick={handleSubmit}
          disabled={selected === null}
          className="mt-5 px-5 py-2.5 text-sm rounded-button bg-primary text-primary-foreground
                     font-medium hover:bg-primary/90 disabled:opacity-40 disabled:cursor-not-allowed
                     transition-colors"
        >
          Submit Answer
        </button>
      )}
    </div>
  )
}
