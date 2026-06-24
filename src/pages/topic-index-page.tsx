import { Helmet } from 'react-helmet-async'
import { useParams, Link, Navigate } from 'react-router'
import { Clock } from 'lucide-react'
import { getTopicMeta, getLessonsByTopic } from '@/lib/content-utils'
import { TopicIcon } from '@/components/common/topic-icon'

// Difficulty pill colors matching metadata-bar.tsx pattern
const difficultyStyles: Record<string, string> = {
  beginner: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300',
  intermediate: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300',
  advanced: 'bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300',
}

export default function TopicIndexPage() {
  const { topic } = useParams<{ topic: string }>()
  const meta = topic ? getTopicMeta(topic) : undefined

  if (!meta) return <Navigate to="/" replace />

  const lessons = getLessonsByTopic(topic!)

  // Group by subtopic
  const grouped: Record<string, typeof lessons> = {}
  for (const l of lessons) {
    if (!grouped[l.subtopic]) grouped[l.subtopic] = []
    grouped[l.subtopic].push(l)
  }

  return (
    <>
      <Helmet>
        <title>{meta.title} | Math for SE</title>
      </Helmet>

      <div className="max-w-4xl mx-auto px-6 py-10">
        {/* Header row */}
        <div className="flex items-center gap-4 mb-3">
          {/* Icon badge */}
          <div
            className="w-12 h-12 rounded-button flex items-center justify-center shrink-0"
            style={{ backgroundColor: `${meta.color}20`, border: `1px solid ${meta.color}30` }}
          >
            <TopicIcon name={meta.icon} color={meta.color} size={22} />
          </div>
          <h1 className="font-display text-3xl font-bold text-foreground leading-tight">
            {meta.title}
          </h1>
        </div>

        <p className="text-muted-foreground text-base mb-10 leading-relaxed">
          {meta.description}
        </p>

        {/* Subtopic groups */}
        {Object.entries(grouped).map(([subtopic, items]) => (
          <div key={subtopic} className="mb-8">
            {/* Subtopic heading with accent pill marker */}
            <div className="flex items-center gap-2 mb-3">
              <span
                className="inline-block w-2 h-2 rounded-full shrink-0"
                style={{ backgroundColor: meta.color }}
                aria-hidden="true"
              />
              <h2 className="font-display text-base font-semibold text-foreground capitalize">
                {subtopic.replace(/-/g, ' ')}
              </h2>
            </div>

            {/* Lesson cards */}
            <div className="space-y-3">
              {items.map((lesson) => (
                <Link
                  key={lesson.slug}
                  to={`/${topic}/${lesson.slug}`}
                  className="group flex items-center justify-between gap-4 p-4 rounded-card
                             border border-border bg-card hover:border-primary/40 hover:shadow-card
                             hover:-translate-y-0.5 transition-all duration-150"
                >
                  <span className="font-medium text-foreground group-hover:text-primary
                                   transition-colors text-sm leading-snug">
                    {lesson.frontmatter.title}
                  </span>

                  {/* Right-side meta */}
                  <div className="flex items-center gap-2 shrink-0">
                    <span
                      className={`text-xs px-2 py-0.5 rounded-pill font-semibold capitalize
                                  ${difficultyStyles[lesson.frontmatter.difficulty] ?? ''}`}
                    >
                      {lesson.frontmatter.difficulty}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Clock size={11} strokeWidth={2} aria-hidden="true" />
                      {lesson.frontmatter.estimatedMinutes} min
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </>
  )
}
