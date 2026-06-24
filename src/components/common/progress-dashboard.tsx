// Client-side progress dashboard — reads localStorage and renders topic stats

import { useState, useEffect } from 'react';
import { loadProgress, clearProgress } from '@/lib/progress';
import type { UserProgress } from '@/lib/progress';

interface TopicMeta {
  slug: string;
  title: string;
  icon: string;
  totalConcepts: number;
}

interface Props {
  topics: TopicMeta[];
}

export function ProgressDashboard({ topics }: Props) {
  const [progress, setProgress] = useState<UserProgress | null>(null);

  const refresh = () => setProgress(loadProgress());

  useEffect(() => {
    refresh();
    window.addEventListener('progress-updated', refresh);
    return () => window.removeEventListener('progress-updated', refresh);
  }, []);

  if (!progress) return null;

  const totalCompleted = Object.values(progress.concepts).filter((c) => c.completed).length;
  const totalConcepts = topics.reduce((sum, t) => sum + t.totalConcepts, 0);

  const handleClear = () => {
    if (confirm('Reset all progress? This cannot be undone.')) {
      clearProgress();
    }
  };

  return (
    <div className="space-y-8">
      {/* Overall summary */}
      <div className="grid grid-cols-3 gap-4">
        <div className="p-4 rounded-lg border border-border bg-card text-center">
          <p className="text-3xl font-bold">{totalCompleted}</p>
          <p className="text-xs text-muted-foreground mt-1">Concepts completed</p>
        </div>
        <div className="p-4 rounded-lg border border-border bg-card text-center">
          <p className="text-3xl font-bold">{progress.streak.currentDays}</p>
          <p className="text-xs text-muted-foreground mt-1">Day streak 🔥</p>
        </div>
        <div className="p-4 rounded-lg border border-border bg-card text-center">
          <p className="text-3xl font-bold">
            {totalConcepts > 0 ? Math.round((totalCompleted / totalConcepts) * 100) : 0}%
          </p>
          <p className="text-xs text-muted-foreground mt-1">Overall progress</p>
        </div>
      </div>

      {/* Per-topic breakdown */}
      <div className="space-y-4">
        <h2 className="text-lg font-semibold">Topics</h2>
        {topics.map((topic) => {
          const completed = Object.entries(progress.concepts).filter(
            ([key, v]) => key.startsWith(topic.slug + '/') && v.completed
          ).length;
          const pct =
            topic.totalConcepts > 0
              ? Math.round((completed / topic.totalConcepts) * 100)
              : 0;

          return (
            <a
              key={topic.slug}
              href={`/${topic.slug}`}
              className="block p-4 rounded-lg border border-border bg-card
                         hover:border-primary transition-colors group"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="text-xl">{topic.icon}</span>
                  <span className="font-medium group-hover:text-primary transition-colors">
                    {topic.title}
                  </span>
                </div>
                <span className="text-sm text-muted-foreground tabular-nums">
                  {completed}/{topic.totalConcepts}
                </span>
              </div>
              <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary rounded-full transition-all duration-300"
                  style={{ width: `${pct}%` }}
                />
              </div>
            </a>
          );
        })}
      </div>

      {/* Reset */}
      <div className="pt-4 border-t border-border">
        <button
          onClick={handleClear}
          className="text-sm text-muted-foreground hover:text-destructive transition-colors"
        >
          Clear all progress
        </button>
      </div>
    </div>
  );
}
