import type { LessonFrontmatter, LessonEntry } from '@/types/content'
import type { ComponentType } from 'react'

// Lazy: code-split each MDX file (loaded on demand)
const mdxModules = import.meta.glob<{
  default: ComponentType
  frontmatter: LessonFrontmatter
}>('/src/content/**/*.mdx')

// Eager: extract frontmatter at build time for listing/filtering
const frontmatterModules = import.meta.glob<{
  frontmatter: LessonFrontmatter
}>('/src/content/**/*.mdx', { eager: true })

export function getAllLessons(): LessonEntry[] {
  return Object.entries(frontmatterModules)
    .filter(([_, mod]) => !mod.frontmatter?.draft)
    .map(([path, mod]) => {
      // path: "/src/content/discrete-math/logic/01-boolean-operators.mdx"
      const parts = path.replace('/src/content/', '').replace('.mdx', '').split('/')
      const topic = parts[0]
      const slug = parts.slice(1).join('/')
      return {
        slug,
        topic,
        subtopic: mod.frontmatter.subtopic,
        frontmatter: mod.frontmatter,
        load: mdxModules[path],
      }
    })
}

export function getLessonsByTopic(topic: string): LessonEntry[] {
  return getAllLessons()
    .filter((l) => l.topic === topic)
    .sort((a, b) => {
      if (a.subtopic !== b.subtopic) return a.subtopic.localeCompare(b.subtopic)
      return a.frontmatter.order - b.frontmatter.order
    })
}

export async function loadLessonComponent(
  topic: string,
  slug: string,
): Promise<{ default: ComponentType; frontmatter: LessonFrontmatter }> {
  const path = `/src/content/${topic}/${slug}.mdx`
  const loader = mdxModules[path]
  if (!loader) throw new Error(`Lesson not found: ${topic}/${slug}`)
  return loader() as Promise<{ default: ComponentType; frontmatter: LessonFrontmatter }>
}
