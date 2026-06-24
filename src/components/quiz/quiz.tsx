// Main quiz container — orchestrates question flow, scoring, and summary.
// Rounded-card aesthetic, dot progress tracker, encouraging microcopy.

import { useState, useCallback } from 'react'
import { ArrowRight, Flag } from 'lucide-react'
import { MultipleChoice } from './question-multiple-choice'
import { FillBlank } from './question-fill-blank'
import { VisualMatch } from './question-visual-match'
import { QuizFeedback } from './quiz-feedback'
import { QuizSummary } from './quiz-summary'
import { saveQuizScore } from '@/lib/progress'

export interface Question {
  type: 'multiple-choice' | 'fill-blank' | 'visual-match'
  question: string
  options?: string[]
  correct: number | string | string[]
  explanation: string
}

interface Props {
  conceptSlug: string
  questions: Question[]
}

export function Quiz({ conceptSlug, questions }: Props) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState<(boolean | null)[]>(
    () => new Array(questions.length).fill(null)
  )
  const [showSummary, setShowSummary] = useState(false)

  const handleAnswer = useCallback(
    (isCorrect: boolean) => {
      setAnswers((prev) => {
        const next = [...prev]
        next[currentIndex] = isCorrect
        return next
      })
    },
    [currentIndex]
  )

  const handleNext = useCallback(() => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((i) => i + 1)
    } else {
      const correctCount = answers.filter((a) => a === true).length
      const score = Math.round((correctCount / questions.length) * 100)
      saveQuizScore(conceptSlug, score)
      setShowSummary(true)
    }
  }, [currentIndex, questions.length, answers, conceptSlug])

  const handleRetry = useCallback(() => {
    setCurrentIndex(0)
    setAnswers(new Array(questions.length).fill(null))
    setShowSummary(false)
  }, [questions.length])

  if (showSummary) {
    return (
      <div className="my-8 p-6 rounded-card border border-border bg-card shadow-card">
        <h3 className="font-display text-base font-semibold mb-4 text-foreground">
          Quiz Complete
        </h3>
        <QuizSummary answers={answers} questions={questions} onRetry={handleRetry} />
      </div>
    )
  }

  const q = questions[currentIndex]
  const answered = answers[currentIndex] !== null
  const isLast = currentIndex === questions.length - 1

  return (
    <div className="my-8 p-6 rounded-card border border-border bg-card shadow-card">
      {/* Progress header */}
      <div className="flex items-center justify-between mb-5">
        <span className="text-xs text-muted-foreground font-medium">
          Question {currentIndex + 1} of {questions.length}
        </span>
        <div className="flex gap-1.5" aria-label="Quiz progress">
          {questions.map((_, i) => (
            <span
              key={i}
              className={`w-2 h-2 rounded-full transition-colors ${
                i < currentIndex
                  ? answers[i]
                    ? 'bg-emerald-500'
                    : 'bg-rose-500'
                  : i === currentIndex
                  ? 'bg-primary'
                  : 'bg-muted'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Question body */}
      {q.type === 'multiple-choice' && (
        <MultipleChoice
          question={q as Parameters<typeof MultipleChoice>[0]['question']}
          onAnswer={handleAnswer}
        />
      )}
      {q.type === 'fill-blank' && (
        <FillBlank
          question={q as Parameters<typeof FillBlank>[0]['question']}
          onAnswer={handleAnswer}
        />
      )}
      {q.type === 'visual-match' && (
        <VisualMatch
          question={q as Parameters<typeof VisualMatch>[0]['question']}
          onAnswer={handleAnswer}
        />
      )}

      {/* Feedback + Next */}
      {answered && (
        <>
          <QuizFeedback isCorrect={answers[currentIndex]!} explanation={q.explanation} />
          <button
            onClick={handleNext}
            className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 text-sm rounded-button
                       bg-primary text-primary-foreground font-medium
                       hover:bg-primary/90 hover:-translate-y-0.5
                       transition-all duration-150"
          >
            {isLast ? (
              <>
                <Flag size={14} strokeWidth={2} aria-hidden="true" />
                See Results
              </>
            ) : (
              <>
                Next Question
                <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
              </>
            )}
          </button>
        </>
      )}
    </div>
  )
}
