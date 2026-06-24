import type { TopicMeta } from '@/types/content'

// Topic metadata — replaces YAML files, type-safe with zero dependencies
// icon: Lucide icon name string (mapped in src/components/common/topic-icon.tsx)
// color: design-system topic accent (from design-system.md §Color)
const topics: Record<string, TopicMeta> = {
  'discrete-math': {
    title: 'Discrete Mathematics',
    description: 'Logic, sets, graphs, and combinatorics — the foundation of computer science',
    icon: 'network',
    order: 1,
    color: '#E056A8',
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
    icon: 'gauge',
    order: 2,
    color: '#3DA5F4',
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
    icon: 'grid-3x3',
    order: 3,
    color: '#6C5CE7',
    estimatedHours: 14,
    subtopics: [
      { slug: 'vectors', title: 'Vectors', conceptCount: 3 },
      { slug: 'matrices', title: 'Matrices', conceptCount: 4 },
    ],
  },
  calculus: {
    title: 'Calculus',
    description: 'Derivatives and integrals for optimization, backpropagation, and physics simulations',
    icon: 'sigma',
    order: 4,
    color: '#FF6B6B',
    estimatedHours: 16,
    subtopics: [
      { slug: 'derivatives', title: 'Derivatives', conceptCount: 4 },
      { slug: 'integrals', title: 'Integrals', conceptCount: 3 },
    ],
  },
  'probability-statistics': {
    title: 'Probability & Statistics',
    description: 'Probability theory and statistics for ML, A/B testing, and data analysis',
    icon: 'dices',
    order: 5,
    color: '#12B8A6',
    estimatedHours: 12,
    subtopics: [
      { slug: 'probability', title: 'Probability Theory', conceptCount: 4 },
      { slug: 'distributions', title: 'Distributions', conceptCount: 3 },
    ],
  },
  'number-theory-cryptography': {
    title: 'Number Theory & Cryptography',
    description: 'Prime numbers, modular arithmetic, and cryptographic algorithms for secure systems',
    icon: 'lock',
    order: 6,
    color: '#F7A823',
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
