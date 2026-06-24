// Client-side fuzzy search powered by Fuse.js
// Uses eagerly-loaded frontmatter from mdx-loader — no network request needed.

import Fuse from 'fuse.js'
import { getAllLessons } from './content-utils'

interface SearchResult {
  url: string
  title: string
  excerpt: string
}

let fuse: Fuse<ReturnType<typeof getAllLessons>[number]> | null = null

function getIndex() {
  if (!fuse) {
    fuse = new Fuse(getAllLessons(), {
      keys: [
        { name: 'frontmatter.title', weight: 3 },
        { name: 'frontmatter.description', weight: 2 },
        { name: 'frontmatter.tags', weight: 1.5 },
        { name: 'topic', weight: 1 },
      ],
      threshold: 0.35,
      minMatchCharLength: 2,
      includeScore: true,
    })
  }
  return fuse
}

export function search(query: string): SearchResult[] {
  if (query.length < 2) return []
  return getIndex()
    .search(query, { limit: 8 })
    .map((r) => ({
      url: `/${r.item.topic}/${r.item.slug}`,
      title: r.item.frontmatter.title,
      excerpt: r.item.frontmatter.description ?? '',
    }))
}
