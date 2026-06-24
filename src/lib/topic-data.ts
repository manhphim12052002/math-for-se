import type { TopicMeta } from '@/types/content'

// Topic metadata — replaces YAML files, type-safe with zero dependencies
const topics: Record<string, TopicMeta> = {
  'discrete-math': {
    title: 'Discrete Mathematics',
    description: 'Logic, sets, graphs, and combinatorics — the foundation of computer science',
    icon: '🔢',
    order: 1,
    color: '#6366f1',
    estimatedHours: 12,
    subtopics: [
      { slug: 'logic', title: 'Logic & Boolean Algebra', conceptCount: 3 },
      { slug: 'set-theory', title: 'Set Theory', conceptCount: 2 },
      { slug: 'graph-theory', title: 'Graph Theory', conceptCount: 3 },
    ],
  },
  'algorithm-complexity': {
    title: 'Algorithm Complexity',
    description: 'Big-O notation, time complexity, and space-time tradeoffs for efficient code',
    icon: '⚡',
    order: 2,
    color: '#f59e0b',
    estimatedHours: 8,
    subtopics: [
      { slug: 'big-o', title: 'Big-O Notation', conceptCount: 2 },
      { slug: 'time-complexity', title: 'Time Complexity', conceptCount: 2 },
      { slug: 'space-complexity', title: 'Space Complexity', conceptCount: 2 },
    ],
  },
  'linear-algebra': {
    title: 'Linear Algebra',
    description: 'Vectors, matrices, and transformations powering ML, graphics, and data science',
    icon: '📐',
    order: 3,
    color: '#10b981',
    estimatedHours: 14,
    subtopics: [
      { slug: 'vectors', title: 'Vectors', conceptCount: 3 },
      { slug: 'matrices', title: 'Matrices', conceptCount: 4 },
    ],
  },
  calculus: {
    title: 'Calculus',
    description: 'Derivatives and integrals for optimization, backpropagation, and physics simulations',
    icon: '📈',
    order: 4,
    color: '#ef4444',
    estimatedHours: 16,
    subtopics: [
      { slug: 'derivatives', title: 'Derivatives', conceptCount: 4 },
      { slug: 'integrals', title: 'Integrals', conceptCount: 3 },
    ],
  },
  'probability-statistics': {
    title: 'Probability & Statistics',
    description: 'Probability theory and statistics for ML, A/B testing, and data analysis',
    icon: '🎲',
    order: 5,
    color: '#8b5cf6',
    estimatedHours: 12,
    subtopics: [
      { slug: 'probability', title: 'Probability Theory', conceptCount: 4 },
      { slug: 'distributions', title: 'Distributions', conceptCount: 3 },
    ],
  },
  'number-theory-cryptography': {
    title: 'Number Theory & Cryptography',
    description: 'Prime numbers, modular arithmetic, and cryptographic algorithms for secure systems',
    icon: '🔐',
    order: 6,
    color: '#0ea5e9',
    estimatedHours: 10,
    subtopics: [
      { slug: 'number-theory', title: 'Number Theory', conceptCount: 3 },
      { slug: 'cryptography', title: 'Cryptographic Algorithms', conceptCount: 3 },
    ],
  },
}

export function getTopicMeta(slug: string): TopicMeta | undefined {
  return topics[slug]
}

export function getAllTopics(): { slug: string; meta: TopicMeta }[] {
  return Object.entries(topics)
    .map(([slug, meta]) => ({ slug, meta }))
    .sort((a, b) => a.meta.order - b.meta.order)
}
