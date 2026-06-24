interface Props {
  difficulty: 'beginner' | 'intermediate' | 'advanced'
  estimatedMinutes: number
  tags: string[]
}

const difficultyColors = {
  beginner: 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300',
  intermediate: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-300',
  advanced: 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300',
}

export function MetadataBar({ difficulty, estimatedMinutes, tags }: Props) {
  return (
    <div className="flex items-center gap-3 flex-wrap mt-2 mb-6">
      <span className={`text-xs px-2.5 py-0.5 rounded-full font-semibold capitalize ${difficultyColors[difficulty]}`}>
        {difficulty}
      </span>
      <span className="text-xs text-muted-foreground">⏱ {estimatedMinutes} min</span>
      <div className="flex gap-1.5 flex-wrap">
        {tags.map((tag) => (
          <span key={tag} className="text-xs px-2 py-0.5 rounded-full bg-muted text-muted-foreground">{tag}</span>
        ))}
      </div>
    </div>
  )
}
