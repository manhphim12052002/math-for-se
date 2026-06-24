// Progress tracking types for localStorage persistence

export interface ConceptProgress {
  completed: boolean;
  completedAt?: string;   // ISO date
  quizScore?: number;     // 0-100, best score kept
  quizAttempts: number;
  lastAttemptAt?: string;
}

export interface UserProgress {
  version: 1;
  /** Key: "{topic}/{lesson-slug}" e.g. "discrete-math/logic/01-boolean-operators" */
  concepts: Record<string, ConceptProgress>;
  settings: {
    theme: 'dark' | 'light';
  };
  streak: {
    currentDays: number;
    lastActiveDate: string; // YYYY-MM-DD
  };
}
