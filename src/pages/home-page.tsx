import { Helmet } from 'react-helmet-async'
import { getAllTopics } from '@/lib/content-utils'
import { Link } from 'react-router'
import { TopicIcon } from '@/components/common/topic-icon'

export default function HomePage() {
  const topics = getAllTopics()

  return (
    <>
      <Helmet>
        <title>Math for SE</title>
      </Helmet>

      {/* Hero */}
      <section className="max-w-5xl mx-auto px-6 pt-14 pb-10 text-center">
        <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-foreground mb-4 leading-tight">
          Math for{' '}
          <span
            className="text-transparent bg-clip-text"
            style={{ backgroundImage: 'linear-gradient(135deg, #6C5CE7 0%, #A66BFF 100%)' }}
          >
            Software Engineers
          </span>
        </h1>
        <p className="text-muted-foreground text-lg max-w-xl mx-auto leading-relaxed">
          Interactive lessons on the math that powers modern software — with real code, live
          visualizations, and quizzes.
        </p>
      </section>

      {/* Topic grid */}
      <div className="max-w-5xl mx-auto px-6 pb-16">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {topics.map(({ slug, meta }) => (
            <TopicCard key={slug} slug={slug} meta={meta} />
          ))}
        </div>
      </div>
    </>
  )
}

interface TopicCardProps {
  slug: string
  meta: {
    title: string
    description: string
    icon: string
    color: string
    estimatedHours: number
    subtopics: { slug: string; title: string; conceptCount: number }[]
  }
}

function TopicCard({ slug, meta }: TopicCardProps) {
  const subtopicCount = meta.subtopics.length

  return (
    <Link
      to={`/${slug}`}
      className="group relative flex flex-col p-6 rounded-card border border-border bg-card
                 shadow-card hover:shadow-card-hover hover:-translate-y-1
                 transition-all duration-200 overflow-hidden"
    >
      {/* Subtle top accent bar */}
      <div
        className="absolute inset-x-0 top-0 h-1 rounded-t-card opacity-80"
        style={{ background: `linear-gradient(90deg, ${meta.color} 0%, ${meta.color}99 100%)` }}
        aria-hidden="true"
      />

      {/* Icon badge */}
      <div
        className="w-10 h-10 rounded-button flex items-center justify-center mb-4 shrink-0"
        style={{ backgroundColor: `${meta.color}20`, border: `1px solid ${meta.color}30` }}
      >
        <TopicIcon name={meta.icon} color={meta.color} size={20} />
      </div>

      {/* Title */}
      <h2 className="font-display text-lg font-semibold text-foreground mb-2 leading-snug
                     group-hover:text-primary transition-colors">
        {meta.title}
      </h2>

      {/* Description */}
      <p className="text-sm text-muted-foreground leading-relaxed flex-1">
        {meta.description}
      </p>

      {/* Footer meta */}
      <p className="text-xs text-muted-foreground mt-4 font-medium">
        ~{meta.estimatedHours}h · {subtopicCount} subtopic{subtopicCount !== 1 ? 's' : ''}
      </p>
    </Link>
  )
}
