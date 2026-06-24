// Shared site header — brand, search trigger, progress link, dark mode toggle.
// Rendered in base-layout (home / topic-index / progress / not-found).
// NOT rendered inside the lesson layout which has a sidebar already.

import { Link } from 'react-router'
import { Search, BarChart3 } from 'lucide-react'
import { DarkModeToggle } from '@/components/common/dark-mode-toggle'

const OPEN_SEARCH_EVENT = 'open-search'

function triggerSearch() {
  document.dispatchEvent(new CustomEvent(OPEN_SEARCH_EVENT))
}

export function SiteHeader() {
  return (
    <header
      className="sticky top-0 z-40 w-full border-b border-border bg-background/80 backdrop-blur-md"
    >
      <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between gap-4">
        {/* Brand */}
        <Link
          to="/"
          className="flex items-center gap-1.5 font-display font-bold text-lg text-foreground
                     hover:text-primary transition-colors shrink-0"
          aria-label="Math for SE — home"
        >
          <span className="text-primary" aria-hidden="true">∑</span>
          <span className="hidden sm:inline">Math for SE</span>
        </Link>

        {/* Right controls */}
        <div className="flex items-center gap-1">
          {/* Search trigger */}
          <button
            onClick={triggerSearch}
            aria-label="Search lessons"
            className="flex items-center gap-2 px-3 py-1.5 rounded-button text-sm
                       text-muted-foreground hover:text-foreground hover:bg-muted
                       transition-colors border border-transparent hover:border-border"
          >
            <Search size={15} strokeWidth={1.75} aria-hidden="true" />
            <span className="hidden md:inline">Search</span>
            <kbd
              className="hidden md:inline text-[10px] bg-muted px-1.5 py-0.5 rounded
                         text-muted-foreground font-mono border border-border/60"
            >
              ⌘K
            </kbd>
          </button>

          {/* My Progress link */}
          <Link
            to="/progress"
            aria-label="My progress"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-button text-sm
                       text-muted-foreground hover:text-foreground hover:bg-muted
                       transition-colors"
          >
            <BarChart3 size={15} strokeWidth={1.75} aria-hidden="true" />
            <span className="hidden md:inline">Progress</span>
          </Link>

          {/* Theme toggle */}
          <DarkModeToggle />
        </div>
      </div>
    </header>
  )
}
