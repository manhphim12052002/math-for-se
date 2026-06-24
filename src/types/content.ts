import type { ComponentType } from 'react'

export interface LessonFrontmatter {
  title: string
  description: string
  topic: string
  subtopic: string
  order: number
  difficulty: 'beginner' | 'intermediate' | 'advanced'
  prerequisites: string[]
  estimatedMinutes: number
  tags: string[]
  hook: string
  applicationAreas: string[]
  ogImage?: string
  draft?: boolean
}

export interface SubtopicMeta {
  slug: string
  title: string
  conceptCount: number
}

export interface TopicMeta {
  title: string
  description: string
  icon: string
  order: number
  color: string
  estimatedHours: number
  subtopics: SubtopicMeta[]
}

export interface LessonEntry {
  slug: string
  topic: string
  subtopic: string
  frontmatter: LessonFrontmatter
  load: () => Promise<{ default: ComponentType }>
}
