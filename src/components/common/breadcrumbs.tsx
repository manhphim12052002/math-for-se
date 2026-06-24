import { Link } from 'react-router'

interface Props {
  topic: string
  subtopic: string
  title: string
}

export function Breadcrumbs({ topic, subtopic, title }: Props) {
  const topicLabel = topic.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
  const subtopicLabel = subtopic.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())

  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm text-muted-foreground flex-wrap">
      <Link to="/" className="hover:text-foreground transition-colors">Home</Link>
      <span>/</span>
      <Link to={`/${topic}`} className="hover:text-foreground transition-colors capitalize">{topicLabel}</Link>
      <span>/</span>
      <span className="capitalize">{subtopicLabel}</span>
      <span>/</span>
      <span className="text-foreground truncate max-w-[200px]">{title}</span>
    </nav>
  )
}
