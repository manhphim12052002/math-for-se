// End-of-quiz summary: score, per-question review, retry button.
// Lucide icons replace emoji glyphs; encouraging microcopy.

import { CheckCircle, XCircle, RefreshCw } from 'lucide-react'
import type { Question } from './quiz'

interface Props {
  answers: (boolean | null)[]
  questions: Question[]
  onRetry: () => void
}

export function QuizSummary({ answers, questions, onRetry }: Props) {
  const correct = answers.filter((a) => a === true).length
  const total = questions.length
  const score = Math.round((correct / total) * 100)
  const passed = score >= 70

  return (
    <div className="space-y-6">
      {/* Score header */}
      <div className="text-center py-4">
        <p className="font-display text-4xl font-bold text-foreground mb-1">{score}%</p>
        <p className="text-muted-foreground text-sm">
          {correct} of {total} correct
        </p>
        <p className="text-sm mt-1 font-medium">
          {passed
            ? <span className="text-emerald-600 dark:text-emerald-400">Nice — you nailed it.</span>
            : <span className="text-amber-600 dark:text-amber-400">Keep going — you've got this.</span>
          }
        </p>
        {/* Score bar */}
        <div className="mt-4 h-2.5 bg-muted rounded-full overflow-hidden max-w-xs mx-auto">
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{
              width: `${score}%`,
              background: passed
                ? 'linear-gradient(90deg, #22c55e, #16a34a)'
                : 'linear-gradient(90deg, #f59e0b, #d97706)',
            }}
          />
        </div>
      </div>

      {/* Per-question review */}
      <div className="space-y-3">
        {questions.map((q, i) => (
          <div
            key={i}
            className={`p-3 rounded-card border text-sm ${
              answers[i] === true
                ? 'border-emerald-200 bg-emerald-50 dark:border-emerald-800/50 dark:bg-emerald-900/20'
                : 'border-rose-200 bg-rose-50 dark:border-rose-800/50 dark:bg-rose-900/20'
            }`}
          >
            <div className="flex items-start gap-2">
              {answers[i] === true ? (
                <CheckCircle
                  size={15}
                  strokeWidth={1.75}
                  className="text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
              ) : (
                <XCircle
                  size={15}
                  strokeWidth={1.75}
                  className="text-rose-600 dark:text-rose-400 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
              )}
              <div>
                <p className="font-medium text-foreground">{q.question}</p>
                <p className="text-muted-foreground mt-1 text-xs leading-relaxed">{q.explanation}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Retry button */}
      <button
        onClick={onRetry}
        className="w-full flex items-center justify-center gap-2 py-2.5 text-sm
                   rounded-button border border-border hover:border-primary hover:text-primary
                   transition-colors font-medium"
      >
        <RefreshCw size={14} strokeWidth={2} aria-hidden="true" />
        Try Again
      </button>
    </div>
  )
}
