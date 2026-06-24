// Client-side progress dashboard — reads localStorage and renders topic stats.
// Gamified: circular rings, gradient bars, topic accent colors, Lucide icons.

import { useState, useEffect } from 'react'
import { Flame, CheckCircle, TrendingUp, Trash2 } from 'lucide-react'
import { loadProgress, clearProgress } from '@/lib/progress'
import type { UserProgress } from '@/lib/progress'
import { TopicIcon } from '@/components/common/topic-icon'
import TopicProgressRing from '@/components/common/topic-progress-ring'

interface TopicMeta {
  slug: string
  title: string
  icon: string
  color: string
  totalConcepts: number
}

interface Props {
  topics: TopicMeta[]
}

export function ProgressDashboard({ topics }: Props) {
  const [progress, setProgress] = useState<UserProgress | null>(null)

  const refresh = () => setProgress(loadProgress())

  useEffect(() => {
    refresh()
    window.addEventListener('progress-updated', refresh)
    return () => window.removeEventListener('progress-updated', refresh)
  }, [])

  if (!progress) return null

  const totalCompleted = Object.values(progress.concepts).filter((c) => c.completed).length
  const totalConcepts = topics.reduce((sum, t) => sum + t.totalConcepts, 0)
  const overallPct = totalConcepts > 0 ? Math.round((totalCompleted / totalConcepts) * 100) : 0

  const handleClear = () => {
    if (confirm('Reset all progress? This cannot be undone.')) {
      clearProgress()
    }
  }

  return (
    <div className="space-y-8">
      {/* Overall summary cards */}
      <div className="grid grid-cols-3 gap-4">
        <StatCard
          icon={<CheckCircle size={20} strokeWidth={1.75} className="text-emerald-500" />}
          value={String(totalCompleted)}
          label="Concepts done"
        />
        <StatCard
          icon={<Flame size={20} strokeWidth={1.75} className="text-orange-500" />}
          value={String(progress.streak.currentDays)}
          label="Day streak"
        />
        <StatCard
          icon={<TrendingUp size={20} strokeWidth={1.75} className="text-primary" />}
          value={`${overallPct}%`}
          label="Overall"
        />
      </div>

      {/* Per-topic breakdown */}
      <div className="space-y-4">
        <h2 className="font-display text-lg font-semibold text-foreground">Topics</h2>
        {topics.map((topic) => {
          const completed = Object.entries(progress.concepts).filter(
            ([key, v]) => key.startsWith(topic.slug + '/') && v.completed
          ).length
          const pct =
            topic.totalConcepts > 0
              ? Math.round((completed / topic.totalConcepts) * 100)
              : 0

          return (
            <a
              key={topic.slug}
              href={`/${topic.slug}`}
              className="group flex items-center gap-4 p-4 rounded-card border border-border
                         bg-card hover:border-primary/40 hover:shadow-card hover:-translate-y-0.5
                         transition-all duration-150"
            >
              {/* Progress ring */}
              <div className="shrink-0">
                <TopicProgressRing
                  topicSlug={topic.slug}
                  totalLessons={topic.totalConcepts}
                  color={topic.color}
                />
              </div>

              {/* Title + bar */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-2">
                  <TopicIcon name={topic.icon} color={topic.color} size={15} />
                  <span className="font-medium text-sm text-foreground group-hover:text-primary
                                   transition-colors truncate">
                    {topic.title}
                  </span>
                </div>

                {/* Gradient progress bar */}
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${pct}%`,
                      background: `linear-gradient(90deg, ${topic.color} 0%, ${topic.color}cc 100%)`,
                    }}
                  />
                </div>
              </div>

              {/* Count badge */}
              <span className="text-xs text-muted-foreground tabular-nums shrink-0 font-medium">
                {completed}/{topic.totalConcepts}
              </span>
            </a>
          )
        })}
      </div>

      {/* Reset */}
      <div className="pt-4 border-t border-border">
        <button
          onClick={handleClear}
          className="flex items-center gap-1.5 text-sm text-muted-foreground
                     hover:text-destructive transition-colors"
        >
          <Trash2 size={14} strokeWidth={1.75} aria-hidden="true" />
          Clear all progress
        </button>
      </div>
    </div>
  )
}

// ─── Internal helper ─────────────────────────────────────────────────────────

interface StatCardProps {
  icon: React.ReactNode
  value: string
  label: string
}

function StatCard({ icon, value, label }: StatCardProps) {
  return (
    <div className="p-4 rounded-card border border-border bg-card text-center shadow-card">
      <div className="flex justify-center mb-1">{icon}</div>
      <p className="font-display text-2xl font-bold text-foreground">{value}</p>
      <p className="text-xs text-muted-foreground mt-0.5">{label}</p>
    </div>
  )
}
