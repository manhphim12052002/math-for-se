// Correct/incorrect feedback banner shown after answering a question.
// Uses Lucide icons; no emoji. Emerald = correct, Rose = incorrect.

import { CheckCircle, XCircle } from 'lucide-react'

interface Props {
  isCorrect: boolean
  explanation: string
}

export function QuizFeedback({ isCorrect, explanation }: Props) {
  return (
    <div
      className={`mt-4 p-4 rounded-card border text-sm flex gap-3 ${
        isCorrect
          ? 'bg-emerald-50 border-emerald-200 dark:bg-emerald-900/20 dark:border-emerald-800/50'
          : 'bg-rose-50 border-rose-200 dark:bg-rose-900/20 dark:border-rose-800/50'
      }`}
    >
      {isCorrect ? (
        <CheckCircle
          size={18}
          strokeWidth={1.75}
          className="text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5"
          aria-hidden="true"
        />
      ) : (
        <XCircle
          size={18}
          strokeWidth={1.75}
          className="text-rose-600 dark:text-rose-400 shrink-0 mt-0.5"
          aria-hidden="true"
        />
      )}
      <div>
        <p className={`font-semibold mb-1 ${
          isCorrect
            ? 'text-emerald-700 dark:text-emerald-300'
            : 'text-rose-700 dark:text-rose-300'
        }`}>
          {isCorrect ? 'Correct!' : 'Not quite'}
        </p>
        <p className="text-muted-foreground leading-relaxed">{explanation}</p>
      </div>
    </div>
  )
}
