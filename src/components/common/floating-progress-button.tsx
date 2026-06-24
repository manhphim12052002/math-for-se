// Floating circular progress button (bottom-right).
// Shows scroll completion percentage; clicking reveals a mini-TOC panel.
// On ≥xl screens the desktop TocSidebar is shown instead — this handles
// everything smaller (and also works on xl when TocSidebar is hidden).
import { useState, useEffect, useRef, useCallback } from 'react'
import { X, List } from 'lucide-react'

interface Heading {
  id: string
  text: string
  level: number
}

interface Props {
  /** Topic accent color hex, e.g. "#6C5CE7" */
  topicColor?: string
}

export function FloatingProgressButton({ topicColor = '#6C5CE7' }: Props) {
  const [progress, setProgress] = useState(0)
  const [open, setOpen] = useState(false)
  const [headings, setHeadings] = useState<Heading[]>([])
  const [activeId, setActiveId] = useState('')
  const observerRef = useRef<IntersectionObserver | null>(null)
  const panelRef = useRef<HTMLDivElement>(null)

  // Scan headings from article
  useEffect(() => {
    const article = document.querySelector('article')
    if (!article) return

    const els = Array.from(article.querySelectorAll('h2, h3'))
    const parsed: Heading[] = els.map((el) => ({
      id:
        el.id ||
        el.textContent
          ?.toLowerCase()
          .replace(/\s+/g, '-')
          .replace(/[^\w-]/g, '') ||
        '',
      text: el.textContent || '',
      level: parseInt(el.tagName[1]),
    }))
    els.forEach((el, i) => { if (!el.id) el.id = parsed[i].id })
    setHeadings(parsed)

    observerRef.current?.disconnect()
    observerRef.current = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) { setActiveId(entry.target.id); break }
        }
      },
      { rootMargin: '0px 0px -70% 0px' }
    )
    els.forEach((el) => observerRef.current?.observe(el))
    return () => observerRef.current?.disconnect()
  }, [])

  // Track scroll progress
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY
      const docHeight = document.body.scrollHeight - window.innerHeight
      setProgress(docHeight <= 0 ? 100 : Math.min((scrollTop / docHeight) * 100, 100))
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close panel on outside click
  const handleOutside = useCallback((e: MouseEvent) => {
    if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
      setOpen(false)
    }
  }, [])
  useEffect(() => {
    if (open) document.addEventListener('mousedown', handleOutside)
    return () => document.removeEventListener('mousedown', handleOutside)
  }, [open, handleOutside])

  // SVG circle params
  const R = 20
  const CIRC = 2 * Math.PI * R
  const dash = (progress / 100) * CIRC

  if (headings.length === 0) return null

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3" ref={panelRef}>
      {/* Mini-TOC panel */}
      {open && (
        <div
          className="w-64 max-h-80 overflow-y-auto rounded-card bg-card border border-border shadow-card p-4"
          role="dialog"
          aria-label="Table of contents"
        >
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
            On this page
          </p>
          <nav className="space-y-1">
            {headings.map((h) => (
              <a
                key={h.id}
                href={`#${h.id}`}
                onClick={() => setOpen(false)}
                className={`block text-sm leading-5 transition-colors rounded px-2 py-1
                  ${h.level === 3 ? 'pl-4' : ''}
                  ${activeId === h.id
                    ? 'font-medium'
                    : 'text-muted-foreground hover:text-foreground'}`}
                style={activeId === h.id ? { color: topicColor } : undefined}
              >
                {h.text}
              </a>
            ))}
          </nav>
        </div>
      )}

      {/* Circular button */}
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? 'Close table of contents' : `Open table of contents (${Math.round(progress)}% read)`}
        className="relative w-12 h-12 rounded-full bg-card border border-border shadow-card
                   flex items-center justify-center
                   hover:shadow-card-hover transition-all duration-150 hover:-translate-y-0.5
                   focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        {/* Progress ring */}
        <svg
          className="absolute inset-0 w-full h-full -rotate-90"
          viewBox="0 0 48 48"
          aria-hidden="true"
        >
          {/* Track */}
          <circle
            cx="24" cy="24" r={R}
            fill="none"
            stroke="hsl(var(--border))"
            strokeWidth="3"
          />
          {/* Fill */}
          <circle
            cx="24" cy="24" r={R}
            fill="none"
            stroke={topicColor}
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray={`${dash} ${CIRC}`}
            style={{ transition: 'stroke-dasharray 0.2s ease-out' }}
          />
        </svg>
        {/* Icon */}
        {open
          ? <X size={16} className="text-foreground relative z-10" strokeWidth={2} />
          : <List size={16} className="text-foreground relative z-10" strokeWidth={2} />
        }
      </button>
    </div>
  )
}
