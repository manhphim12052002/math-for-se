import { useState, useEffect, type ComponentType } from 'react'
import { Helmet } from 'react-helmet-async'
import { useParams, Navigate } from 'react-router'
import { MDXProvider } from '@mdx-js/react'
import { loadLessonComponent, getLessonsByTopic, getNextLesson, getPrevLesson } from '@/lib/content-utils'
import { LessonLayout } from '@/layouts/lesson-layout'
import type { LessonFrontmatter } from '@/types/content'

export default function LessonPage() {
  const { topic, '*': splatSlug } = useParams<{ topic: string; '*': string }>()
  const slug = splatSlug ?? ''

  const [Component, setComponent] = useState<ComponentType | null>(null)
  const [frontmatter, setFrontmatter] = useState<LessonFrontmatter | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!topic || !slug) return
    setComponent(null)
    setError(null)
    loadLessonComponent(topic, slug)
      .then((mod) => {
        setComponent(() => mod.default)
        setFrontmatter(mod.frontmatter)
      })
      .catch(() => setError('not-found'))
  }, [topic, slug])

  if (error === 'not-found') return <Navigate to="/" replace />
  if (!Component || !frontmatter || !topic) {
    return <div className="min-h-screen bg-background" />
  }

  const lessons = getLessonsByTopic(topic)
  const prev = getPrevLesson(lessons, slug)
  const next = getNextLesson(lessons, slug)

  return (
    <>
      <Helmet>
        <title>{frontmatter.title} | Math for SE</title>
      </Helmet>
      <LessonLayout
        frontmatter={frontmatter}
        topic={topic}
        prevLesson={prev}
        nextLesson={next}
        currentSlug={slug}
      >
        <MDXProvider>
          <Component />
        </MDXProvider>
      </LessonLayout>
    </>
  )
}
