import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router'
import { ArrowLeft, SearchX } from 'lucide-react'

export default function NotFoundPage() {
  return (
    <>
      <Helmet>
        <title>Not Found | Math for SE</title>
      </Helmet>
      <div className="flex flex-col items-center justify-center min-h-[60vh] px-6 text-center">
        <div
          className="w-16 h-16 rounded-card flex items-center justify-center mb-6"
          style={{ backgroundColor: 'hsl(var(--muted))' }}
        >
          <SearchX size={32} strokeWidth={1.5} className="text-muted-foreground" aria-hidden="true" />
        </div>
        <h1 className="font-display text-6xl font-bold text-muted-foreground mb-3">404</h1>
        <p className="text-lg text-foreground font-medium mb-2">Page not found</p>
        <p className="text-muted-foreground text-sm mb-8 max-w-xs leading-relaxed">
          This page doesn't exist — but there's plenty of math waiting for you.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-button
                     bg-primary text-primary-foreground font-medium text-sm
                     hover:bg-primary/90 hover:-translate-y-0.5 hover:shadow-card
                     transition-all duration-150"
        >
          <ArrowLeft size={16} strokeWidth={2} aria-hidden="true" />
          Back to home
        </Link>
      </div>
    </>
  )
}
