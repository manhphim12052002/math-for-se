import { useEffect, useCallback } from 'react'
import { Link, useLocation } from 'react-router'
import { Search, BarChart3, Check } from 'lucide-react'
import { DarkModeToggle } from './dark-mode-toggle'
import { TopicIcon } from './topic-icon'
import { TOPIC_SLUGS, getLessonsByTopic } from '@/lib/content-utils'
import { getTopicMeta } from '@/lib/topic-data'
import type { LessonEntry } from '@/types/content'

interface Props {
  currentTopic: string
  currentSlug: string
}

const STORAGE_KEY = 'math-for-se-progress'

function groupBySubtopic(lessons: LessonEntry[]) {
  const map: Record<string, LessonEntry[]> = {}
  for (const l of lessons) {
    if (!map[l.subtopic]) map[l.subtopic] = []
    map[l.subtopic].push(l)
  }
  return map
}

export function Sidebar({ currentTopic, currentSlug }: Props) {
  const location = useLocation()

  const topicsData = TOPIC_SLUGS.map((slug) => {
    const meta = getTopicMeta(slug)
    const lessons = getLessonsByTopic(slug)
    return { slug, meta, lessons }
  }).filter((t) => t.meta)

  const updateChecks = useCallback(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      const concepts: Record<string, { completed?: boolean }> = raw
        ? JSON.parse(raw).concepts ?? {}
        : {}

      document.querySelectorAll<HTMLElement>('[data-concept-slug]').forEach((link) => {
        const slug = link.dataset.conceptSlug!
        const check = link.querySelector<HTMLElement>('.sidebar-check')
        if (check) {
          check.style.opacity = concepts[slug]?.completed ? '1' : '0'
        }
      })

      document.querySelectorAll<HTMLElement>('[data-topic-badge]').forEach((badge) => {
        const topicSlug = badge.dataset.topicBadge!
        const total = parseInt(badge.dataset.total ?? '0', 10)
        const completed = Object.entries(concepts).filter(
          ([s, data]) => s.startsWith(topicSlug + '/') && data?.completed
        ).length
        badge.textContent = `${completed}/${total}`
        badge.style.color = completed === total && total > 0 ? '#22c55e' : ''
      })
    } catch {
      // localStorage unavailable — ignore
    }
  }, [])

  useEffect(() => {
    updateChecks()
    window.addEventListener('progress-updated', updateChecks)
    return () => window.removeEventListener('progress-updated', updateChecks)
  }, [updateChecks, location.pathname])

  const openSearch = () => {
    document.dispatchEvent(new CustomEvent('open-search'))
  }

  const closeMobileSidebar = () => {
    document.getElementById('sidebar')?.classList.add('-translate-x-full')
    document.getElementById('sidebar-overlay')?.classList.add('hidden')
  }

  return (
    <aside
      id="sidebar"
      className="fixed inset-y-0 left-0 z-40 w-64 bg-card border-r border-border
                 flex flex-col -translate-x-full md:translate-x-0 transition-transform duration-200"
    >
      {/* Logo — ∑ math glyph as brand mark */}
      <div className="flex items-center justify-between px-4 py-4 border-b border-border">
        <Link
          to="/"
          className="flex items-center gap-2 font-bold text-foreground hover:text-primary transition-colors"
          onClick={closeMobileSidebar}
        >
          <span
            className="w-8 h-8 rounded-button flex items-center justify-center text-base font-bold text-white"
            style={{ background: 'linear-gradient(135deg, #6C5CE7 0%, #A66BFF 100%)' }}
            aria-hidden="true"
          >
            ∑
          </span>
          <span className="font-display text-sm font-semibold">Math for SE</span>
        </Link>
        <DarkModeToggle />
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-3 px-2">
        {topicsData.map(({ meta, slug, lessons }) => {
          const grouped = groupBySubtopic(lessons)
          const isActive = currentTopic === slug
          const topicColor = meta!.color ?? '#6C5CE7'
          const totalLessons = lessons.length

          return (
            <details
              key={slug}
              open={isActive}
              className="mb-1 rounded-md overflow-hidden"
              style={isActive ? { borderLeft: `3px solid ${topicColor}` } : { borderLeft: '3px solid transparent' }}
            >
              <summary
                className="flex items-center gap-2 px-3 py-2 rounded-r-md cursor-pointer text-sm font-medium
                           hover:bg-accent hover:text-accent-foreground list-none select-none text-foreground"
              >
                <TopicIcon name={meta!.icon} color={topicColor} size={15} className="flex-shrink-0" />
                <span className="flex-1 truncate font-display">{meta!.title}</span>
                <span
                  className="text-xs text-muted-foreground font-normal flex-shrink-0 tabular-nums"
                  data-topic-badge={slug}
                  data-total={totalLessons}
                >
                  0/{totalLessons}
                </span>
              </summary>

              <div className="ml-4 mt-1 space-y-0.5">
                {Object.entries(grouped).map(([subtopic, subtopicLessons]) => (
                  <div key={subtopic}>
                    <p className="px-3 py-1 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                      {subtopic.replace(/-/g, ' ')}
                    </p>
                    {subtopicLessons.map((lesson) => {
                      const href = `/${slug}/${lesson.slug}`
                      const isCurrentLesson = currentSlug === lesson.slug
                      const conceptSlug = `${slug}/${lesson.slug}`

                      return (
                        <Link
                          key={lesson.slug}
                          to={href}
                          data-concept-slug={conceptSlug}
                          onClick={closeMobileSidebar}
                          className={`flex items-center justify-between px-3 py-1.5 text-sm rounded-button
                                      transition-colors
                                      ${isCurrentLesson
                                        ? 'text-white font-medium'
                                        : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'}`}
                          style={isCurrentLesson ? { backgroundColor: topicColor } : undefined}
                        >
                          <span className="truncate">{lesson.frontmatter.title}</span>
                          <span
                            className="sidebar-check ml-1 flex-shrink-0 opacity-0 transition-opacity"
                            aria-hidden="true"
                          >
                            <Check size={12} className="text-emerald-400" strokeWidth={2.5} />
                          </span>
                        </Link>
                      )
                    })}
                  </div>
                ))}
              </div>
            </details>
          )
        })}
      </nav>

      {/* Footer — search + progress links */}
      <div className="p-4 border-t border-border space-y-1">
        <button
          onClick={openSearch}
          className="w-full flex items-center gap-2 px-3 py-2 text-sm text-muted-foreground
                     bg-muted rounded-button hover:bg-accent hover:text-accent-foreground transition-colors"
          aria-label="Search (Cmd+K)"
        >
          <Search size={14} strokeWidth={2} />
          <span>Search...</span>
          <kbd className="ml-auto text-xs bg-background px-1.5 py-0.5 rounded opacity-60">⌘K</kbd>
        </button>
        <Link
          to="/progress"
          onClick={closeMobileSidebar}
          className="flex items-center gap-2 px-3 py-2 text-sm text-muted-foreground
                     rounded-button hover:bg-accent hover:text-accent-foreground transition-colors"
        >
          <BarChart3 size={14} strokeWidth={2} />
          <span>My Progress</span>
        </Link>
      </div>
    </aside>
  )
}
