// "Mark Complete" React island — persists concept completion to localStorage

import { useState, useEffect } from 'react';
import { loadProgress, markConceptComplete } from '@/lib/progress';

interface Props {
  conceptSlug: string;
}

export function MarkCompleteButton({ conceptSlug }: Props) {
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    setCompleted(loadProgress().concepts[conceptSlug]?.completed ?? false);

    // Sync if another component marks this concept complete
    const handler = () => {
      setCompleted(loadProgress().concepts[conceptSlug]?.completed ?? false);
    };
    window.addEventListener('progress-updated', handler);
    return () => window.removeEventListener('progress-updated', handler);
  }, [conceptSlug]);

  const handleClick = () => {
    markConceptComplete(conceptSlug);
    setCompleted(true);
  };

  if (completed) {
    return (
      <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded text-sm
                       bg-green-900/40 text-green-400 border border-green-700/50">
        ✓ Completed
      </span>
    );
  }

  return (
    <button
      onClick={handleClick}
      className="px-4 py-2 rounded text-sm bg-primary text-primary-foreground
                 hover:bg-primary/90 transition-colors"
    >
      Mark Complete
    </button>
  );
}
