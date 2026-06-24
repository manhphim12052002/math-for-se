import { Helmet } from 'react-helmet-async'
import { BarChart3 } from 'lucide-react'
import { ProgressDashboard } from '@/components/common/progress-dashboard'
import { getAllTopics, getLessonsByTopic } from '@/lib/content-utils'

export default function ProgressPage() {
  const topics = getAllTopics().map(({ slug, meta }) => ({
    slug,
    title: meta.title,
    icon: meta.icon,
    color: meta.color,
    totalConcepts: getLessonsByTopic(slug).length,
  }))

  return (
    <>
      <Helmet>
        <title>My Progress | Math for SE</title>
      </Helmet>
      <div className="max-w-4xl mx-auto px-6 py-10">
        <div className="flex items-center gap-3 mb-8">
          <BarChart3 size={28} className="text-primary" strokeWidth={1.75} aria-hidden="true" />
          <h1 className="font-display text-3xl font-bold text-foreground">My Progress</h1>
        </div>
        <ProgressDashboard topics={topics} />
      </div>
    </>
  )
}
