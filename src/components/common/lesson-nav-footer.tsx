import { Link } from 'react-router'
import type { LessonEntry } from '@/types/content'

interface Props {
  prev: LessonEntry | null
  next: LessonEntry | null
  topic: string
}

export function LessonNavFooter({ prev, next, topic }: Props) {
  return (
    <nav className="flex justify-between items-center mt-16 pt-8 border-t border-border">
      <div>
        {prev && (
          <Link
            to={`/${topic}/${prev.slug}`}
            className="flex flex-col text-sm hover:text-primary transition-colors"
          >
            <span className="text-xs text-muted-foreground mb-1">&larr; Previous</span>
            <span className="font-medium">{prev.frontmatter.title}</span>
          </Link>
        )}
      </div>
      <div className="text-right">
        {next && (
          <Link
            to={`/${topic}/${next.slug}`}
            className="flex flex-col text-sm hover:text-primary transition-colors"
          >
            <span className="text-xs text-muted-foreground mb-1">Next &rarr;</span>
            <span className="font-medium">{next.frontmatter.title}</span>
          </Link>
        )}
      </div>
    </nav>
  )
}
