import { Sidebar } from '@/components/common/sidebar'
import { Breadcrumbs } from '@/components/common/breadcrumbs'
import { MetadataBar } from '@/components/common/metadata-bar'
import { LessonNavFooter } from '@/components/common/lesson-nav-footer'
import { TocSidebar } from '@/components/common/toc-sidebar'
import { MobileMenuToggle } from '@/components/common/mobile-menu-toggle'
import { MarkCompleteButton } from '@/components/common/mark-complete-button'
import { ReadingProgressBar } from '@/components/common/reading-progress-bar'
import { FloatingProgressButton } from '@/components/common/floating-progress-button'
import { getTopicMeta } from '@/lib/topic-data'
import type { LessonFrontmatter, LessonEntry } from '@/types/content'

interface Props {
  frontmatter: LessonFrontmatter
  topic: string
  prevLesson: LessonEntry | null
  nextLesson: LessonEntry | null
  currentSlug: string
  children: React.ReactNode
}

export function LessonLayout({ frontmatter, topic, prevLesson, nextLesson, currentSlug, children }: Props) {
  const topicMeta = getTopicMeta(topic)
  const topicColor = topicMeta?.color ?? '#6C5CE7'

  return (
    <>
      {/* Slim top progress rail */}
      <ReadingProgressBar color={topicColor} />

      {/* Mobile header */}
      <header className="md:hidden fixed top-0 left-0 right-0 z-50 flex items-center gap-3 px-4 py-3 bg-card border-b border-border">
        <MobileMenuToggle />
        <span className="font-display font-semibold text-sm truncate">{frontmatter.title}</span>
      </header>

      <div className="flex min-h-screen">
        <Sidebar currentTopic={topic} currentSlug={currentSlug} />

        {/* Overlay for mobile sidebar close */}
        <div
          id="sidebar-overlay"
          className="fixed inset-0 z-30 bg-black/50 hidden md:hidden"
          onClick={() => {
            document.getElementById('sidebar')?.classList.add('-translate-x-full')
            document.getElementById('sidebar-overlay')?.classList.add('hidden')
          }}
        />

        {/* Main content area */}
        <div className="flex-1 md:ml-64 min-w-0">
          <div className="flex gap-8 max-w-5xl mx-auto px-6 py-8 pt-16 md:pt-8">

            {/* Reading column — Variation B focused layout */}
            <main className="flex-1 min-w-0 relative">
              {/* Sticky topic-gradient progress rail on left edge */}
              <div
                className="absolute left-0 top-0 bottom-0 w-1 rounded-full opacity-30 pointer-events-none"
                style={{ background: `linear-gradient(to bottom, ${topicColor}, ${topicColor}88)` }}
                aria-hidden="true"
              />

              {/* Content with left padding for the rail */}
              <div className="pl-5">
                <Breadcrumbs topic={topic} subtopic={frontmatter.subtopic} title={frontmatter.title} />

                <h1
                  className="font-display text-4xl font-bold mt-4 mb-1 leading-tight tracking-tight"
                  style={{ color: 'hsl(var(--foreground))' }}
                >
                  {frontmatter.title}
                </h1>

                <p className="text-muted-foreground text-base mb-2 leading-relaxed">
                  {frontmatter.hook}
                </p>

                <MetadataBar
                  difficulty={frontmatter.difficulty}
                  estimatedMinutes={frontmatter.estimatedMinutes}
                  tags={frontmatter.tags}
                />

                <article className="prose dark:prose-invert max-w-3xl">
                  {children}
                </article>

                {/* Mark complete section */}
                <div className="mt-10 pt-6 border-t border-border flex items-center justify-between max-w-3xl">
                  <p className="text-sm text-muted-foreground">Done with this concept?</p>
                  <MarkCompleteButton conceptSlug={`${topic}/${currentSlug}`} />
                </div>

                <div className="max-w-3xl">
                  <LessonNavFooter prev={prevLesson} next={nextLesson} topic={topic} />
                </div>
              </div>
            </main>

            {/* Desktop right-rail TOC — xl screens only */}
            <TocSidebar />
          </div>
        </div>
      </div>

      {/* Floating progress button with mini-TOC — visible on all sizes */}
      <FloatingProgressButton topicColor={topicColor} />
    </>
  )
}
