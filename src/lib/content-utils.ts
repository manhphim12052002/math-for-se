import type { LessonEntry } from '@/types/content'
import { getLessonsByTopic } from './mdx-loader'
import { getTopicMeta } from './topic-data'

export type TopicSlug =
  | 'discrete-math'
  | 'algorithm-complexity'
  | 'linear-algebra'
  | 'calculus'
  | 'probability-statistics'
  | 'number-theory-cryptography'

export const TOPIC_SLUGS: TopicSlug[] = [
  'discrete-math',
  'algorithm-complexity',
  'linear-algebra',
  'calculus',
  'probability-statistics',
  'number-theory-cryptography',
]

export { getAllLessons, getLessonsByTopic, loadLessonComponent } from './mdx-loader'
export { getTopicMeta, getAllTopics } from './topic-data'

export function getNextLesson(lessons: LessonEntry[], currentSlug: string): LessonEntry | null {
  const idx = lessons.findIndex((l) => l.slug === currentSlug)
  return idx >= 0 && idx < lessons.length - 1 ? lessons[idx + 1] : null
}

export function getPrevLesson(lessons: LessonEntry[], currentSlug: string): LessonEntry | null {
  const idx = lessons.findIndex((l) => l.slug === currentSlug)
  return idx > 0 ? lessons[idx - 1] : null
}

export function buildSidebarData(activeTopic: TopicSlug) {
  const topicMeta = getTopicMeta(activeTopic)
  const lessons = getLessonsByTopic(activeTopic)
  const subtopicMap: Record<string, LessonEntry[]> = {}
  for (const lesson of lessons) {
    const st = lesson.subtopic
    if (!subtopicMap[st]) subtopicMap[st] = []
    subtopicMap[st].push(lesson)
  }
  return { topic: activeTopic, topicMeta, subtopics: subtopicMap }
}
