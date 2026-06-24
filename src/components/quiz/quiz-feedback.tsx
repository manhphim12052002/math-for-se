// Correct/incorrect feedback banner shown after answering a question

interface Props {
  isCorrect: boolean;
  explanation: string;
}

export function QuizFeedback({ isCorrect, explanation }: Props) {
  return (
    <div
      className={`mt-4 p-4 rounded-lg border text-sm ${
        isCorrect
          ? 'bg-green-950/40 border-green-700 text-green-300'
          : 'bg-red-950/40 border-red-700 text-red-300'
      }`}
    >
      <p className="font-semibold mb-1">{isCorrect ? '✓ Correct' : '✗ Incorrect'}</p>
      <p className="text-muted-foreground leading-relaxed">{explanation}</p>
    </div>
  );
}
