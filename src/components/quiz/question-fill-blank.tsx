// Fill-in-the-blank question with case-insensitive matching against accepted answers.
// Design-system: rounded-button input, emerald/rose border feedback.

import { useState } from 'react'

interface Question {
  question: string
  /** String or array of accepted answers (case-insensitive) */
  correct: string | string[]
  explanation: string
}

interface Props {
  question: Question
  onAnswer: (isCorrect: boolean) => void
}

export function FillBlank({ question, onAnswer }: Props) {
  const [value, setValue] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [isCorrect, setIsCorrect] = useState(false)

  const acceptedAnswers = Array.isArray(question.correct)
    ? question.correct
    : [question.correct]

  const handleSubmit = () => {
    const trimmed = value.trim().toLowerCase()
    const correct = acceptedAnswers.some((a) => a.toLowerCase() === trimmed)
    setIsCorrect(correct)
    setSubmitted(true)
    onAnswer(correct)
  }

  return (
    <div>
      <p className="font-medium mb-4 text-base text-foreground leading-snug">
        {question.question}
      </p>
      <div className="flex gap-2">
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && !submitted && handleSubmit()}
          disabled={submitted}
          placeholder="Type your answer…"
          className={`flex-1 px-3.5 py-2.5 text-sm rounded-button border bg-background
                      outline-none transition-colors font-mono
                      ${submitted
                        ? isCorrect
                          ? 'border-emerald-400 text-emerald-700 dark:text-emerald-300 dark:border-emerald-700'
                          : 'border-rose-400 text-rose-700 dark:text-rose-300 dark:border-rose-700'
                        : 'border-border focus:border-primary'
                      }`}
        />
        {!submitted && (
          <button
            onClick={handleSubmit}
            disabled={!value.trim()}
            className="px-4 py-2.5 text-sm rounded-button bg-primary text-primary-foreground
                       font-medium hover:bg-primary/90
                       disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            Check
          </button>
        )}
      </div>
      {submitted && !isCorrect && (
        <p className="mt-2 text-xs text-muted-foreground">
          Accepted: {acceptedAnswers.join(' / ')}
        </p>
      )}
    </div>
  )
}
