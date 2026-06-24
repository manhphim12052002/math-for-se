// "Mark Complete" React island — persists concept completion to localStorage
import { useState, useEffect } from 'react'
import { CheckCircle } from 'lucide-react'
import { loadProgress, markConceptComplete } from '@/lib/progress'

interface Props {
  conceptSlug: string
}

export function MarkCompleteButton({ conceptSlug }: Props) {
  const [completed, setCompleted] = useState(false)

  useEffect(() => {
    setCompleted(loadProgress().concepts[conceptSlug]?.completed ?? false)

    const handler = () => {
      setCompleted(loadProgress().concepts[conceptSlug]?.completed ?? false)
    }
    window.addEventListener('progress-updated', handler)
    return () => window.removeEventListener('progress-updated', handler)
  }, [conceptSlug])

  const handleClick = () => {
    markConceptComplete(conceptSlug)
    setCompleted(true)
  }

  if (completed) {
    return (
      <span
        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-button text-sm
                   bg-emerald-900/30 text-emerald-400 border border-emerald-700/40"
      >
        <CheckCircle size={15} strokeWidth={2} aria-hidden="true" />
        Completed
      </span>
    )
  }

  return (
    <button
      onClick={handleClick}
      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-button text-sm
                 bg-primary text-primary-foreground hover:bg-primary/90
                 transition-all hover:-translate-y-0.5 hover:shadow-card
                 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <CheckCircle size={15} strokeWidth={2} aria-hidden="true" />
      Mark Complete
    </button>
  )
}
