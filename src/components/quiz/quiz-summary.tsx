// End-of-quiz summary: score, per-question review, retry button

import type { Question } from './quiz';

interface Props {
  answers: (boolean | null)[];
  questions: Question[];
  onRetry: () => void;
}

export function QuizSummary({ answers, questions, onRetry }: Props) {
  const correct = answers.filter((a) => a === true).length;
  const total = questions.length;
  const score = Math.round((correct / total) * 100);

  return (
    <div className="space-y-6">
      {/* Score header */}
      <div className="text-center py-4">
        <p className="text-4xl font-bold mb-1">{score}%</p>
        <p className="text-muted-foreground text-sm">
          {correct} of {total} correct
        </p>
        <div className="mt-3 h-2 bg-muted rounded-full overflow-hidden max-w-xs mx-auto">
          <div
            className={`h-full rounded-full transition-all ${score >= 70 ? 'bg-green-500' : 'bg-amber-500'}`}
            style={{ width: `${score}%` }}
          />
        </div>
      </div>

      {/* Per-question review */}
      <div className="space-y-3">
        {questions.map((q, i) => (
          <div
            key={i}
            className={`p-3 rounded-lg border text-sm ${
              answers[i] === true
                ? 'border-green-700/50 bg-green-950/20'
                : 'border-red-700/50 bg-red-950/20'
            }`}
          >
            <div className="flex items-start gap-2">
              <span className={answers[i] === true ? 'text-green-400' : 'text-red-400'}>
                {answers[i] === true ? '✓' : '✗'}
              </span>
              <div>
                <p className="font-medium text-foreground">{q.question}</p>
                <p className="text-muted-foreground mt-1 text-xs">{q.explanation}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <button
        onClick={onRetry}
        className="w-full py-2 text-sm rounded border border-border
                   hover:border-primary hover:text-primary transition-colors"
      >
        Try Again
      </button>
    </div>
  );
}
