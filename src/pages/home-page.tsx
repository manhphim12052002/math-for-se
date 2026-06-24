import { Helmet } from 'react-helmet-async'
import { getAllTopics } from '@/lib/content-utils'
import { Link } from 'react-router'

export default function HomePage() {
  const topics = getAllTopics()

  return (
    <>
      <Helmet>
        <title>Math for SE</title>
      </Helmet>
      <div className="max-w-5xl mx-auto px-6 py-12">
        <h1 className="text-4xl font-bold mb-2">Math for Software Engineers</h1>
        <p className="text-muted-foreground text-lg mb-8">
          Interactive lessons on the math that powers modern software.
        </p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {topics.map(({ slug, meta }) => (
            <Link
              key={slug}
              to={`/${slug}`}
              className="block p-5 rounded-xl border border-border bg-card hover:bg-accent transition-colors"
            >
              <span className="text-2xl">{meta.icon}</span>
              <h2 className="text-lg font-semibold mt-2">{meta.title}</h2>
              <p className="text-sm text-muted-foreground mt-1">{meta.description}</p>
              <p className="text-xs text-muted-foreground mt-2">
                ~{meta.estimatedHours}h · {meta.subtopics.length} subtopics
              </p>
            </Link>
          ))}
        </div>
      </div>
    </>
  )
}
