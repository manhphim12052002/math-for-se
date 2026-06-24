import { Helmet } from 'react-helmet-async'
import { ProgressDashboard } from '@/components/common/progress-dashboard'
import { getAllTopics, getLessonsByTopic } from '@/lib/content-utils'

export default function ProgressPage() {
  const topics = getAllTopics().map(({ slug, meta }) => ({
    slug,
    title: meta.title,
    icon: meta.icon,
    totalConcepts: getLessonsByTopic(slug).length,
  }))

  return (
    <>
      <Helmet>
        <title>My Progress | Math for SE</title>
      </Helmet>
      <div className="max-w-4xl mx-auto px-6 py-12">
        <h1 className="text-3xl font-bold mb-6">My Progress</h1>
        <ProgressDashboard topics={topics} />
      </div>
    </>
  )
}
