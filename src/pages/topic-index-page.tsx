import { Helmet } from 'react-helmet-async'
import { useParams, Link, Navigate } from 'react-router'
import { getTopicMeta, getLessonsByTopic } from '@/lib/content-utils'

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
      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="flex items-center gap-3 mb-2">
          <span className="text-3xl">{meta.icon}</span>
          <h1 className="text-3xl font-bold">{meta.title}</h1>
        </div>
        <p className="text-muted-foreground mb-8">{meta.description}</p>

        {Object.entries(grouped).map(([subtopic, items]) => (
          <div key={subtopic} className="mb-8">
            <h2 className="text-lg font-semibold capitalize mb-3">
              {subtopic.replace(/-/g, ' ')}
            </h2>
            <div className="space-y-2">
              {items.map((lesson) => (
                <Link
                  key={lesson.slug}
                  to={`/${topic}/${lesson.slug}`}
                  className="block p-4 rounded-lg border border-border hover:bg-accent transition-colors"
                >
                  <span className="font-medium">{lesson.frontmatter.title}</span>
                  <span className="text-xs text-muted-foreground ml-2">
                    {lesson.frontmatter.difficulty} · {lesson.frontmatter.estimatedMinutes} min
                  </span>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </>
  )
}
