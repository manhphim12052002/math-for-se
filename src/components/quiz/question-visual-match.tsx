// Visual match question: tap the best matching answer from a grid of options.
// Big tappable cards, instant emerald/rose feedback, no submit step needed.

import { useState } from 'react'
import { CheckCircle, XCircle } from 'lucide-react'

interface Question {
  question: string
  options: string[]
  correct: number
  explanation: string
}

interface Props {
  question: Question
  onAnswer: (isCorrect: boolean) => void
}

export function VisualMatch({ question, onAnswer }: Props) {
  const [selected, setSelected] = useState<number | null>(null)
  const [submitted, setSubmitted] = useState(false)

  const handleSelect = (i: number) => {
    if (submitted) return
    setSelected(i)
    setSubmitted(true)
    onAnswer(i === question.correct)
  }

  return (
    <div>
      <p className="font-medium mb-4 text-base text-foreground leading-snug">
        {question.question}
      </p>
      <div className="grid grid-cols-2 gap-3">
        {question.options.map((opt, i) => {
          const isCorrect = submitted && i === question.correct
          const isWrong = submitted && i === selected && i !== question.correct
          const isPassive = submitted && i !== question.correct && i !== selected

          return (
            <button
              key={i}
              onClick={() => handleSelect(i)}
              disabled={submitted}
              className={`relative p-4 rounded-card border text-sm text-left
                          transition-all duration-150 leading-snug
                          ${submitted
                            ? isCorrect
                              ? 'border-emerald-400 bg-emerald-50 dark:bg-emerald-900/20 dark:border-emerald-700'
                              : isWrong
                              ? 'border-rose-400 bg-rose-50 dark:bg-rose-900/20 dark:border-rose-700'
                              : isPassive
                              ? 'border-border opacity-50'
                              : 'border-border'
                            : 'border-border hover:border-primary/50 hover:bg-accent/40 hover:-translate-y-0.5'
                          }`}
            >
              {/* Result icon in top-right corner after submission */}
              {submitted && (isCorrect || isWrong) && (
                <span className="absolute top-2 right-2">
                  {isCorrect ? (
                    <CheckCircle size={14} strokeWidth={1.75} className="text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <XCircle size={14} strokeWidth={1.75} className="text-rose-600 dark:text-rose-400" />
                  )}
                </span>
              )}
              <span className={
                isCorrect
                  ? 'text-emerald-700 dark:text-emerald-300 font-medium'
                  : isWrong
                  ? 'text-rose-700 dark:text-rose-300'
                  : 'text-foreground'
              }>
                {opt}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
