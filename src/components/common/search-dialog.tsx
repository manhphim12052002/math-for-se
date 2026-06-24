import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router'
import * as Dialog from '@radix-ui/react-dialog'
import { Search, X } from 'lucide-react'
import { search } from '@/lib/search'

// Custom event name for external triggers (e.g. site-header button)
const OPEN_SEARCH_EVENT = 'open-search'

export function SearchDialog() {
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<ReturnType<typeof search>>([])

  // Run search on query change (Fuse.js is synchronous)
  useEffect(() => {
    setResults(search(query))
  }, [query])

  // Cmd+K shortcut
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        setOpen((o) => !o)
      }
    }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [])

  // Listen for external trigger (site-header search button)
  useEffect(() => {
    const handler = () => setOpen(true)
    document.addEventListener(OPEN_SEARCH_EVENT, handler)
    return () => document.removeEventListener(OPEN_SEARCH_EVENT, handler)
  }, [])

  const handleClose = () => {
    setOpen(false)
    setQuery('')
    setResults([])
  }

  const handleSelect = (url: string) => {
    handleClose()
    navigate(url)
  }

  return (
    <Dialog.Root open={open} onOpenChange={(val) => { if (!val) handleClose(); else setOpen(true) }}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm" />
        <Dialog.Content
          className="fixed left-1/2 top-[20%] z-50 w-full max-w-lg -translate-x-1/2
                     bg-card border border-border rounded-card shadow-card-hover outline-none"
          aria-describedby={undefined}
        >
          <Dialog.Title className="sr-only">Search lessons</Dialog.Title>

          {/* Search input row */}
          <div className="flex items-center border-b border-border px-4 py-3 gap-3">
            <Search
              size={16}
              strokeWidth={1.75}
              className="text-muted-foreground shrink-0"
              aria-hidden="true"
            />
            <input
              autoFocus
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search lessons…"
              className="flex-1 bg-transparent text-foreground placeholder:text-muted-foreground
                         text-sm outline-none"
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="text-muted-foreground hover:text-foreground transition-colors p-0.5"
              >
                <X size={14} strokeWidth={2} aria-hidden="true" />
              </button>
            )}
            <kbd
              className="hidden sm:inline text-[10px] bg-muted px-1.5 py-0.5 rounded
                         text-muted-foreground font-mono border border-border/60"
            >
              ESC
            </kbd>
          </div>

          {/* Results list */}
          <div className="max-h-72 overflow-y-auto py-2">
            {!query && (
              <p className="px-4 py-3 text-sm text-muted-foreground">Type to search lessons…</p>
            )}
            {query && results.length === 0 && (
              <p className="px-4 py-3 text-sm text-muted-foreground">
                No results for &ldquo;{query}&rdquo;
              </p>
            )}
            {results.map((r) => (
              <button
                key={r.url}
                onClick={() => handleSelect(r.url)}
                className="w-full text-left block px-4 py-3 hover:bg-accent hover:text-accent-foreground
                           border-b border-border/50 last:border-0 transition-colors"
              >
                <p className="text-sm font-medium text-foreground truncate">{r.title}</p>
                <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">{r.excerpt}</p>
              </button>
            ))}
          </div>

          {/* Footer hint */}
          {results.length > 0 && (
            <div className="border-t border-border px-4 py-2 text-xs text-muted-foreground">
              Click or Enter to navigate · ESC to close
            </div>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
