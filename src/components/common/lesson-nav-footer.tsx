import { Link } from 'react-router'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import type { LessonEntry } from '@/types/content'

interface Props {
  prev: LessonEntry | null
  next: LessonEntry | null
  topic: string
}

export function LessonNavFooter({ prev, next, topic }: Props) {
  return (
    <nav
      className="flex justify-between items-stretch gap-4 mt-16 pt-8 border-t border-border"
      aria-label="Lesson navigation"
    >
      {/* Previous lesson card */}
      <div className="flex-1">
        {prev && (
          <Link
            to={`/${topic}/${prev.slug}`}
            className="group flex flex-col gap-1 p-4 rounded-card border border-border bg-card
                       hover:border-primary/40 hover:shadow-card
                       transition-all duration-150 hover:-translate-y-0.5 h-full"
          >
            <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <ArrowLeft size={12} strokeWidth={2} aria-hidden="true" />
              Previous
            </span>
            <span className="text-sm font-medium font-display text-foreground group-hover:text-primary transition-colors line-clamp-2">
              {prev.frontmatter.title}
            </span>
          </Link>
        )}
      </div>

      {/* Next lesson card */}
      <div className="flex-1">
        {next && (
          <Link
            to={`/${topic}/${next.slug}`}
            className="group flex flex-col gap-1 p-4 rounded-card border border-border bg-card
                       hover:border-primary/40 hover:shadow-card
                       transition-all duration-150 hover:-translate-y-0.5 text-right h-full"
          >
            <span className="flex items-center justify-end gap-1.5 text-xs text-muted-foreground">
              Next
              <ArrowRight size={12} strokeWidth={2} aria-hidden="true" />
            </span>
            <span className="text-sm font-medium font-display text-foreground group-hover:text-primary transition-colors line-clamp-2">
              {next.frontmatter.title}
            </span>
          </Link>
        )}
      </div>
    </nav>
  )
}
