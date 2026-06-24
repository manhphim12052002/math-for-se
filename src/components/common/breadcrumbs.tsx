import { Link } from 'react-router'
import { ChevronRight } from 'lucide-react'

interface Props {
  topic: string
  subtopic: string
  title: string
}

export function Breadcrumbs({ topic, subtopic, title }: Props) {
  const topicLabel = topic.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
  const subtopicLabel = subtopic.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())

  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-sm text-muted-foreground flex-wrap">
      <Link to="/" className="hover:text-foreground transition-colors">Home</Link>
      <ChevronRight size={13} strokeWidth={2} aria-hidden="true" className="flex-shrink-0" />
      <Link to={`/${topic}`} className="hover:text-foreground transition-colors capitalize">
        {topicLabel}
      </Link>
      <ChevronRight size={13} strokeWidth={2} aria-hidden="true" className="flex-shrink-0" />
      <span className="capitalize">{subtopicLabel}</span>
      <ChevronRight size={13} strokeWidth={2} aria-hidden="true" className="flex-shrink-0" />
      <span className="text-foreground truncate max-w-[200px]">{title}</span>
    </nav>
  )
}
