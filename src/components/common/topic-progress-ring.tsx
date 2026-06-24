// SVG circular progress ring showing % of lessons completed for a topic.
// Reads completed lesson slugs from localStorage via the shared progress store.
// Animates on fill via CSS transition.

import { useEffect, useState } from 'react'

interface Props {
  topicSlug: string
  totalLessons: number
  color: string
}

export default function TopicProgressRing({ topicSlug, totalLessons, color }: Props) {
  const [completed, setCompleted] = useState(0)

  useEffect(() => {
    try {
      const raw = localStorage.getItem('math-for-se-progress')
      if (!raw) return
      const data: { concepts?: Record<string, { completed?: boolean }> } = JSON.parse(raw)
      const concepts = data.concepts ?? {}
      const count = Object.entries(concepts).filter(
        ([slug, val]) => slug.startsWith(`${topicSlug}/`) && val.completed
      ).length
      setCompleted(count)
    } catch {
      // localStorage unavailable or corrupted — leave at 0
    }
  }, [topicSlug])

  const radius = 20
  const circumference = 2 * Math.PI * radius
  const pct = totalLessons > 0 ? Math.min(completed / totalLessons, 1) : 0
  const dashOffset = circumference * (1 - pct)
  const displayPct = Math.round(pct * 100)

  return (
    <svg
      width="52"
      height="52"
      viewBox="0 0 52 52"
      aria-label={`${displayPct}% complete`}
      role="img"
    >
      {/* Track circle */}
      <circle
        cx="26"
        cy="26"
        r={radius}
        fill="none"
        stroke="currentColor"
        strokeWidth="4"
        className="text-muted"
        opacity="0.3"
      />
      {/* Progress arc */}
      <circle
        cx="26"
        cy="26"
        r={radius}
        fill="none"
        stroke={color}
        strokeWidth="4"
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={dashOffset}
        transform="rotate(-90 26 26)"
        style={{ transition: 'stroke-dashoffset 0.5s ease' }}
      />
      {/* Percentage label */}
      <text
        x="26"
        y="26"
        dominantBaseline="middle"
        textAnchor="middle"
        fontSize="10"
        fontWeight="600"
        fill={color}
        fontFamily="Space Grotesk, sans-serif"
      >
        {displayPct}%
      </text>
    </svg>
  )
}
