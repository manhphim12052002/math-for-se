// localStorage CRUD for user progress tracking

import type { UserProgress, ConceptProgress } from './progress-types';

const STORAGE_KEY = 'math-for-se-progress';
const CURRENT_VERSION = 1;

function getDefaultProgress(): UserProgress {
  return {
    version: CURRENT_VERSION,
    concepts: {},
    settings: { theme: 'dark' },
    streak: { currentDays: 0, lastActiveDate: '' },
  };
}

export function loadProgress(): UserProgress {
  if (typeof window === 'undefined') return getDefaultProgress();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultProgress();
    const data = JSON.parse(raw);
    if (data.version !== CURRENT_VERSION) return migrateProgress(data);
    return data as UserProgress;
  } catch {
    return getDefaultProgress();
  }
}

export function saveProgress(progress: UserProgress): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  window.dispatchEvent(new CustomEvent('progress-updated', { detail: progress }));
}

export function markConceptComplete(slug: string): void {
  const progress = loadProgress();
  progress.concepts[slug] = {
    ...progress.concepts[slug],
    completed: true,
    completedAt: new Date().toISOString(),
    quizAttempts: progress.concepts[slug]?.quizAttempts ?? 0,
  };
  updateStreak(progress);
  saveProgress(progress);
}

export function saveQuizScore(slug: string, score: number): void {
  const progress = loadProgress();
  const existing: ConceptProgress = progress.concepts[slug] ?? {
    completed: false,
    quizAttempts: 0,
  };
  progress.concepts[slug] = {
    ...existing,
    // Keep best score across attempts
    quizScore: Math.max(existing.quizScore ?? 0, score),
    quizAttempts: existing.quizAttempts + 1,
    lastAttemptAt: new Date().toISOString(),
  };
  saveProgress(progress);
}

export function getTopicProgress(topic: string): { completed: number; total: number } {
  const progress = loadProgress();
  const topicConcepts = Object.entries(progress.concepts).filter(([key]) =>
    key.startsWith(topic + '/')
  );
  return {
    completed: topicConcepts.filter(([, v]) => v.completed).length,
    total: topicConcepts.length,
  };
}

export function isConceptCompleted(slug: string): boolean {
  return loadProgress().concepts[slug]?.completed ?? false;
}

export function clearProgress(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(STORAGE_KEY);
  window.dispatchEvent(new CustomEvent('progress-updated', { detail: null }));
}

function updateStreak(progress: UserProgress): void {
  const today = new Date().toISOString().split('T')[0];
  if (progress.streak.lastActiveDate === today) return;
  const yesterday = new Date(Date.now() - 86_400_000).toISOString().split('T')[0];
  progress.streak.currentDays =
    progress.streak.lastActiveDate === yesterday ? progress.streak.currentDays + 1 : 1;
  progress.streak.lastActiveDate = today;
}

// Placeholder for future schema upgrades
function migrateProgress(_data: unknown): UserProgress {
  return getDefaultProgress();
}
