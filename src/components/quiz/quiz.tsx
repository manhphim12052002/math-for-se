// Main quiz container — orchestrates question flow, scoring, and summary

import { useState, useCallback } from 'react';
import { MultipleChoice } from './question-multiple-choice';
import { FillBlank } from './question-fill-blank';
import { VisualMatch } from './question-visual-match';
import { QuizFeedback } from './quiz-feedback';
import { QuizSummary } from './quiz-summary';
import { saveQuizScore } from '@/lib/progress';

export interface Question {
  type: 'multiple-choice' | 'fill-blank' | 'visual-match';
  question: string;
  options?: string[];
  correct: number | string | string[];
  explanation: string;
}

interface Props {
  conceptSlug: string;
  questions: Question[];
}

export function Quiz({ conceptSlug, questions }: Props) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<(boolean | null)[]>(
    () => new Array(questions.length).fill(null)
  );
  const [showSummary, setShowSummary] = useState(false);

  const handleAnswer = useCallback(
    (isCorrect: boolean) => {
      setAnswers((prev) => {
        const next = [...prev];
        next[currentIndex] = isCorrect;
        return next;
      });
    },
    [currentIndex]
  );

  const handleNext = useCallback(() => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((i) => i + 1);
    } else {
      const correct = answers.filter((a) => a === true).length;
      const score = Math.round((correct / questions.length) * 100);
      saveQuizScore(conceptSlug, score);
      setShowSummary(true);
    }
  }, [currentIndex, questions.length, answers, conceptSlug]);

  const handleRetry = useCallback(() => {
    setCurrentIndex(0);
    setAnswers(new Array(questions.length).fill(null));
    setShowSummary(false);
  }, [questions.length]);

  if (showSummary) {
    return (
      <div className="my-8 p-6 rounded-lg border border-border bg-card">
        <h3 className="text-base font-semibold mb-4">Quiz Complete</h3>
        <QuizSummary answers={answers} questions={questions} onRetry={handleRetry} />
      </div>
    );
  }

  const q = questions[currentIndex];
  const answered = answers[currentIndex] !== null;

  return (
    <div className="my-8 p-6 rounded-lg border border-border bg-card">
      {/* Progress indicator */}
      <div className="flex items-center justify-between mb-4">
        <span className="text-xs text-muted-foreground">
          Question {currentIndex + 1} of {questions.length}
        </span>
        <div className="flex gap-1">
          {questions.map((_, i) => (
            <span
              key={i}
              className={`w-2 h-2 rounded-full ${
                i < currentIndex
                  ? answers[i]
                    ? 'bg-green-500'
                    : 'bg-red-500'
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
            className="mt-4 px-4 py-2 text-sm rounded bg-primary text-primary-foreground
                       hover:bg-primary/90 transition-colors"
          >
            {currentIndex < questions.length - 1 ? 'Next Question →' : 'See Results'}
          </button>
        </>
      )}
    </div>
  );
}
