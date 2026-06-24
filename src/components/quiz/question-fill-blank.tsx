// Fill-in-the-blank question with case-insensitive matching against accepted answers

import { useState } from 'react';

interface Question {
  question: string;
  /** String or array of accepted answers (case-insensitive) */
  correct: string | string[];
  explanation: string;
}

interface Props {
  question: Question;
  onAnswer: (isCorrect: boolean) => void;
}

export function FillBlank({ question, onAnswer }: Props) {
  const [value, setValue] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  const acceptedAnswers = Array.isArray(question.correct)
    ? question.correct
    : [question.correct];

  const handleSubmit = () => {
    const trimmed = value.trim().toLowerCase();
    const correct = acceptedAnswers.some((a) => a.toLowerCase() === trimmed);
    setIsCorrect(correct);
    setSubmitted(true);
    onAnswer(correct);
  };

  return (
    <div>
      <p className="font-medium mb-4 text-base">{question.question}</p>
      <div className="flex gap-2">
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && !submitted && handleSubmit()}
          disabled={submitted}
          placeholder="Type your answer..."
          className={`flex-1 px-3 py-2 text-sm rounded-lg border bg-background outline-none
            transition-colors
            ${submitted
              ? isCorrect
                ? 'border-green-600 text-green-300'
                : 'border-red-600 text-red-300'
              : 'border-border focus:border-primary'
            }`}
        />
        {!submitted && (
          <button
            onClick={handleSubmit}
            disabled={!value.trim()}
            className="px-4 py-2 text-sm rounded bg-primary text-primary-foreground
                       hover:bg-primary/90 disabled:opacity-40 disabled:cursor-not-allowed"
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
  );
}
