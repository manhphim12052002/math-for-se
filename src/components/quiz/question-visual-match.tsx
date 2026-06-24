// Visual match question: select the best matching answer from a list
// Simplified implementation — pairs concepts presented as labeled choices

import { useState } from 'react';

interface Question {
  question: string;
  options: string[];
  correct: number;
  explanation: string;
}

interface Props {
  question: Question;
  onAnswer: (isCorrect: boolean) => void;
}

export function VisualMatch({ question, onAnswer }: Props) {
  const [selected, setSelected] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSelect = (i: number) => {
    if (submitted) return;
    setSelected(i);
    setSubmitted(true);
    onAnswer(i === question.correct);
  };

  return (
    <div>
      <p className="font-medium mb-4 text-base">{question.question}</p>
      <div className="grid grid-cols-2 gap-3">
        {question.options.map((opt, i) => (
          <button
            key={i}
            onClick={() => handleSelect(i)}
            disabled={submitted}
            className={`p-4 rounded-lg border text-sm text-left transition-colors
              ${submitted
                ? i === question.correct
                  ? 'border-green-600 bg-green-950/30 text-green-300'
                  : i === selected
                  ? 'border-red-600 bg-red-950/30 text-red-300'
                  : 'border-border opacity-50'
                : 'border-border hover:border-primary/50 hover:bg-accent/30'
              }`}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}
