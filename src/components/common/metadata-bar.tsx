import { Clock } from 'lucide-react'

interface Props {
  difficulty: 'beginner' | 'intermediate' | 'advanced'
  estimatedMinutes: number
  tags: string[]
}

// Design-system difficulty pills: beginner=emerald, intermediate=amber, advanced=rose
const difficultyStyles = {
  beginner: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300',
  intermediate: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300',
  advanced: 'bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300',
}

export function MetadataBar({ difficulty, estimatedMinutes, tags }: Props) {
  return (
    <div className="flex items-center gap-3 flex-wrap mt-2 mb-6">
      {/* Difficulty pill — soft-fill rounded-full */}
      <span
        className={`text-xs px-2.5 py-0.5 rounded-pill font-semibold capitalize ${difficultyStyles[difficulty]}`}
      >
        {difficulty}
      </span>

      {/* Read time with Clock icon — no emoji */}
      <span className="flex items-center gap-1 text-xs text-muted-foreground">
        <Clock size={12} strokeWidth={2} aria-hidden="true" />
        {estimatedMinutes} min
      </span>

      {/* Tags — muted soft pills */}
      <div className="flex gap-1.5 flex-wrap">
        {tags.map((tag) => (
          <span
            key={tag}
            className="text-xs px-2 py-0.5 rounded-pill bg-muted text-muted-foreground"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  )
}
