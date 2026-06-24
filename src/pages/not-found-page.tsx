import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router'

export default function NotFoundPage() {
  return (
    <>
      <Helmet>
        <title>Not Found | Math for SE</title>
      </Helmet>
      <div className="flex flex-col items-center justify-center min-h-[60vh] px-6">
        <h1 className="text-6xl font-bold text-muted-foreground mb-4">404</h1>
        <p className="text-lg text-muted-foreground mb-6">Page not found</p>
        <Link to="/" className="text-primary hover:underline">
          Back to home
        </Link>
      </div>
    </>
  )
}
