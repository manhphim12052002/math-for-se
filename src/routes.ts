import { lazy } from 'react'

export const HomePage = lazy(() => import('./pages/home-page'))
export const TopicIndexPage = lazy(() => import('./pages/topic-index-page'))
export const LessonPage = lazy(() => import('./pages/lesson-page'))
export const ProgressPage = lazy(() => import('./pages/progress-page'))
export const NotFoundPage = lazy(() => import('./pages/not-found-page'))
