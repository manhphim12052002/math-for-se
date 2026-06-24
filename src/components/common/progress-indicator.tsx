// Progress bar + completion badge used on topic landing pages and sidebar.
// Gradient fill uses the primary color; badge variant is compact for sidebar use.

import { useState, useEffect } from 'react'
import { getTopicProgress } from '@/lib/progress'

interface Props {
  topic: string
  totalConcepts: number
  /** Show as compact badge (sidebar) or full bar (topic page) */
  variant?: 'bar' | 'badge'
  /** Optional accent color for the gradient fill — defaults to primary */
  color?: string
}

export function ProgressIndicator({ topic, totalConcepts, variant = 'bar', color }: Props) {
  const [completed, setCompleted] = useState(0)

  const refresh = () => {
    const { completed: c } = getTopicProgress(topic)
    setCompleted(c)
  }

  useEffect(() => {
    refresh()
    window.addEventListener('progress-updated', refresh)
    return () => window.removeEventListener('progress-updated', refresh)
  }, [topic])

  const pct = totalConcepts > 0 ? Math.round((completed / totalConcepts) * 100) : 0

  if (variant === 'badge') {
    return (
      <span className="text-xs text-muted-foreground tabular-nums font-medium">
        {completed}/{totalConcepts}
      </span>
    )
  }

  const fillStyle = color
    ? { background: `linear-gradient(90deg, ${color} 0%, ${color}cc 100%)` }
    : undefined

  return (
    <div className="w-full">
      <div className="flex justify-between text-xs text-muted-foreground mb-1">
        <span>{completed} of {totalConcepts} completed</span>
        <span className="font-medium">{pct}%</span>
      </div>
      <div className="h-2 bg-muted rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-300 ${!color ? 'bg-primary' : ''}`}
          style={{ width: `${pct}%`, ...fillStyle }}
        />
      </div>
    </div>
  )
}
