// Multiple-choice question with radio buttons; disabled after answering

import { useState } from 'react';

interface Question {
  question: string;
  options: string[];
  correct: number; // 0-based index
  explanation: string;
}

interface Props {
  question: Question;
  onAnswer: (isCorrect: boolean) => void;
}

export function MultipleChoice({ question, onAnswer }: Props) {
  const [selected, setSelected] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (selected === null) return;
    setSubmitted(true);
    onAnswer(selected === question.correct);
  };

  return (
    <div>
      <p className="font-medium mb-4 text-base">{question.question}</p>
      <div className="space-y-2">
        {question.options.map((opt, i) => (
          <label
            key={i}
            className={`flex items-start gap-3 p-3 rounded-lg border cursor-pointer transition-colors
              ${submitted
                ? i === question.correct
                  ? 'border-green-600 bg-green-950/30 text-green-300'
                  : i === selected
                  ? 'border-red-600 bg-red-950/30 text-red-300'
                  : 'border-border opacity-50'
                : selected === i
                ? 'border-primary bg-primary/10'
                : 'border-border hover:border-primary/50'
              }`}
          >
            <input
              type="radio"
              name="mc-option"
              value={i}
              checked={selected === i}
              disabled={submitted}
              onChange={() => setSelected(i)}
              className="mt-0.5 accent-primary"
            />
            <span className="text-sm">{opt}</span>
          </label>
        ))}
      </div>
      {!submitted && (
        <button
          onClick={handleSubmit}
          disabled={selected === null}
          className="mt-4 px-4 py-2 text-sm rounded bg-primary text-primary-foreground
                     hover:bg-primary/90 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Submit Answer
        </button>
      )}
    </div>
  );
}
