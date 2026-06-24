// Progress bar + completion badge used on topic landing pages and sidebar

import { useState, useEffect } from 'react';
import { getTopicProgress } from '@/lib/progress';

interface Props {
  topic: string;
  totalConcepts: number;
  /** Show as compact badge (sidebar) or full bar (topic page) */
  variant?: 'bar' | 'badge';
}

export function ProgressIndicator({ topic, totalConcepts, variant = 'bar' }: Props) {
  const [completed, setCompleted] = useState(0);

  const refresh = () => {
    const { completed: c } = getTopicProgress(topic);
    setCompleted(c);
  };

  useEffect(() => {
    refresh();
    window.addEventListener('progress-updated', refresh);
    return () => window.removeEventListener('progress-updated', refresh);
  }, [topic]);

  const pct = totalConcepts > 0 ? Math.round((completed / totalConcepts) * 100) : 0;

  if (variant === 'badge') {
    return (
      <span className="text-xs text-muted-foreground tabular-nums">
        {completed}/{totalConcepts}
      </span>
    );
  }

  return (
    <div className="w-full">
      <div className="flex justify-between text-xs text-muted-foreground mb-1">
        <span>{completed} of {totalConcepts} completed</span>
        <span>{pct}%</span>
      </div>
      <div className="h-1.5 bg-muted rounded-full overflow-hidden">
        <div
          className="h-full bg-primary rounded-full transition-all duration-300"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
