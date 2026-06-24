import { BrowserRouter, Routes, Route } from 'react-router'
import { HelmetProvider } from 'react-helmet-async'
import { Suspense } from 'react'
import { BaseLayout } from './layouts/base-layout'
import { HomePage, TopicIndexPage, LessonPage, ProgressPage, NotFoundPage } from './routes'

export function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <Suspense fallback={<div className="min-h-screen bg-background" />}>
          <Routes>
            <Route element={<BaseLayout />}>
              <Route index element={<HomePage />} />
              <Route path="progress" element={<ProgressPage />} />
              <Route path=":topic" element={<TopicIndexPage />} />
              <Route path=":topic/*" element={<LessonPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
        </Suspense>
      </BrowserRouter>
    </HelmetProvider>
  )
}
