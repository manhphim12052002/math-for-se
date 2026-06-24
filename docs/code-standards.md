# Code Standards & Conventions

## Overview

This document defines code quality standards, naming conventions, architectural patterns, and best practices for the Math for SE project.

**Core Principles**: YAGNI (You Aren't Gonna Need It) · KISS (Keep It Simple, Stupid) · DRY (Don't Repeat Yourself)

## Naming Conventions

### Files & Directories

| Type | Convention | Example |
|------|-----------|---------|
| React components | PascalCase `.tsx` | `SearchDialog.tsx` |
| Astro components | PascalCase `.astro` | `SeoHead.astro` |
| Utilities / helpers | camelCase `.ts` | `content-utils.ts` |
| Config files | camelCase `.mjs` or `.json` | `astro.config.mjs` |
| Directories | kebab-case | `common/`, `viz/` |
| MDX content files | kebab-case `.mdx` | `boolean-algebra-intro.mdx` |

### Variables & Functions

```typescript
// Constants: UPPER_SNAKE_CASE
const OPEN_SEARCH_EVENT = 'open-search';
const PAGEFIND_BUNDLE_SIZE = 5000; // bytes

// Functions: camelCase
function handleClose() { }
const parseQuery = (q: string) => { };

// React component props: camelCase
interface SearchDialogProps {
  maxResults?: number;
  onSelect?: (url: string) => void;
}

// React state variables: camelCase
const [isOpen, setIsOpen] = useState(false);
const [searchQuery, setSearchQuery] = useState('');

// Event handlers: camelCase, prefix with "handle"
const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => { };
const handleSearchSubmit = () => { };

// Callback props: camelCase, prefix with "on"
<SearchDialog onClose={handleClose} onSearch={handleSearch} />
```

### Class & Interface Names

```typescript
// Interfaces: PascalCase (with or without "I" prefix)
interface SearchResult {
  url: string;
  title: string;
  excerpt: string;
}

// Type aliases: PascalCase
type LessonDifficulty = 'Beginner' | 'Intermediate' | 'Advanced';

// Enums: PascalCase
enum VisualizationType {
  Graph = 'graph',
  MathFunction = 'math-function',
  TruthTable = 'truth-table',
}
```

## File Organization

### React Component Structure

```typescript
// 1. Imports (external, then internal)
import { useState, useEffect } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { SearchIcon } from 'lucide-react';
import type { SearchResult } from '@/lib/types';

// 2. Type/Interface definitions
interface Props {
  maxResults?: number;
  onClose?: () => void;
}

interface ComponentState {
  isLoading: boolean;
  results: SearchResult[];
}

// 3. Component definition
export function SearchDialog({ maxResults = 8, onClose }: Props) {
  // State hooks at top
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);

  // Effect hooks (organized by dependency)
  useEffect(() => {
    // Load Pagefind on first open
  }, [open]);

  useEffect(() => {
    // Search on query change
  }, [query]);

  // Event handlers (grouped logically)
  const handleClose = () => {
    setOpen(false);
    setQuery('');
  };

  const handleSearch = async (q: string) => {
    // Implementation
  };

  // Render
  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      {/* JSX */}
    </Dialog.Root>
  );
}

// 4. Export at end (already exported above, but keep exports clear)
```

### Astro Component Structure

```astro
---
// 1. Imports
import type { Props } from 'astro';
import { Image } from 'astro:assets';
import SeoHead from '@/components/common/seo-head.astro';

// 2. Interface definitions
interface Frontmatter {
  title: string;
  description: string;
  author?: string;
}

// 3. Props destructuring
const { title, description } = Astro.props;

// 4. Server-side logic
const lessons = await Astro.glob('../content/lessons/*.mdx');
const sorted = lessons.sort((a, b) => a.frontmatter.title.localeCompare(b.frontmatter.title));
---

<!-- 5. Template -->
<html>
  <head>
    <SeoHead {title} {description} />
  </head>
  <body>
    <main>
      {sorted.map(lesson => (
        <a href={lesson.url}>{lesson.frontmatter.title}</a>
      ))}
    </main>
  </body>
</html>
```

## Code Quality Standards

### TypeScript

**Strict Mode**: `tsconfig.json` enforces:
```json
{
  "compilerOptions": {
    "strict": true,
    "noImplicitAny": true,
    "strictNullChecks": true,
    "strictFunctionTypes": true,
    "noImplicitThis": true
  }
}
```

**Type Safety Rules**:
- Always annotate function parameters and returns
- Use `interface` for object shapes, `type` for unions/primitives
- Prefer `unknown` over `any` when type is uncertain
- Mark external APIs as `any` only with `// eslint-disable-next-line`

**Example**:
```typescript
// ✓ Good: explicit types
function search(query: string): Promise<SearchResult[]> {
  return pagefind.search(query).then(procesResults);
}

// ✗ Bad: implicit types
function search(query) {
  return pagefind.search(query);
}

// ✓ Good: reasonable use of any
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const [pagefind, setPagefind] = useState<any>(null);
// Justification: Pagefind is external API with dynamic shape
```

### React Best Practices

**Functional Components Only**:
- Use function declarations, not class components
- Prefer arrow functions for consistency

**Hooks**:
- Call hooks at top level (not in loops, conditions, nested functions)
- Extract complex hook logic into custom hooks
- Use `useCallback` for event handlers passed to optimized children
- Use `useEffect` cleanup functions to prevent memory leaks

**Props & State**:
```typescript
// ✓ Good: typed props
interface ButtonProps {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  variant?: 'primary' | 'secondary';
}

function Button({ label, onClick, disabled, variant = 'primary' }: ButtonProps) {
  return <button onClick={onClick} disabled={disabled}>{label}</button>;
}

// ✗ Avoid: untyped or spreading props
function Button(props: any) {
  return <button {...props} />;
}
```

**Conditional Rendering**:
```typescript
// ✓ Good: explicit conditions
{loading && <p>Searching…</p>}
{!loading && results.length === 0 && <p>No results</p>}
{results.map(r => <ResultItem key={r.url} result={r} />)}

// ✗ Avoid: ternary chains
{loading ? <p>Searching…</p> : results.length === 0 ? <p>No results</p> : results.map(...)}
```

### Error Handling

**Always handle errors**:
```typescript
// ✓ Good: try-catch with logging
useEffect(() => {
  const loadSearch = async () => {
    try {
      const pf = await import('/pagefind/pagefind.js');
      pf.init();
      setPagefind(pf);
    } catch (error) {
      console.error('Failed to load Pagefind:', error);
      // Gracefully fall back (no search available in dev mode)
    }
  };
  if (open) loadSearch();
}, [open]);

// ✗ Avoid: ignoring errors
useEffect(() => {
  import('/pagefind/pagefind.js').then(pf => pf.init());
}, [open]);
```

**User-facing errors**:
```typescript
// ✓ Good: user-friendly message
{error && <p className="text-red-600">Something went wrong. Please try again.</p>}

// ✗ Avoid: technical error message
{error && <p>{error.toString()}</p>}
```

### Performance

**Lazy Loading**:
- Use `client:visible` for visualization islands (load only when in viewport)
- Use `client:load` only for interactive UI that must respond immediately (search dialog)

```astro
<!-- ✓ Good: lazy-load visualization -->
<MathsVisualization client:visible />

<!-- ✗ Avoid: loading non-critical viz immediately -->
<MathsVisualization client:load />
```

**Avoid Unnecessary Renders**:
```typescript
// ✓ Good: memoize results list item
const ResultItem = memo(({ result }: { result: SearchResult }) => (
  <a href={result.url}>{result.title}</a>
));

// ✓ Good: use useCallback for event handlers
const handleSelect = useCallback((url: string) => {
  navigate(url);
  onClose();
}, [onClose]);

// ✗ Avoid: inline functions (creates new function on every render)
<div onClick={() => handleSelect(result.url)}>
```

**CSS Optimization**:
- Use Tailwind utility classes (pre-optimized)
- Avoid inline styles
- No CSS-in-JS (runtime cost)

```tsx
// ✓ Good: Tailwind classes
<div className="flex items-center gap-3 px-4 py-2">

// ✗ Avoid: inline styles
<div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '8px 16px' }}>
```

## Component Patterns

### Accessible Components

Use Radix UI primitives (built-in accessibility):
```typescript
import * as Dialog from '@radix-ui/react-dialog';
import * as Accordion from '@radix-ui/react-accordion';

// ✓ Good: Radix Dialog (ARIA + keyboard support)
<Dialog.Root open={open} onOpenChange={setOpen}>
  <Dialog.Content aria-describedby={undefined}>
    {/* ... */}
  </Dialog.Content>
</Dialog.Root>

// ✗ Avoid: custom modal (hard to make accessible)
<div className="modal" onClick={closeOnBackdropClick}>
```

**Keyboard Support**:
```typescript
// ✓ Good: handle Escape to close
useEffect(() => {
  const handler = (e: KeyboardEvent) => {
    if (e.key === 'Escape') handleClose();
  };
  document.addEventListener('keydown', handler);
  return () => document.removeEventListener('keydown', handler);
}, []);

// Screen reader labels
<Dialog.Title className="sr-only">Search lessons</Dialog.Title>
```

### Reusable Utilities

**Keep utility functions in `src/lib/`**:
```typescript
// src/lib/content-utils.ts
export function formatDifficulty(level: string): string {
  return level.charAt(0).toUpperCase() + level.slice(1);
}

export function estimateReadTime(words: number): string {
  const minutes = Math.ceil(words / 200);
  return `${minutes} min read`;
}

// Usage in components
import { formatDifficulty, estimateReadTime } from '@/lib/content-utils';
```

**Avoid code duplication**:
```typescript
// ✗ Bad: duplicated logic in two components
// SearchDialog.tsx
const snippetLength = 150;
const snippet = result.excerpt.slice(0, snippetLength);

// SimilarLessons.tsx
const snippetLength = 150;
const snippet = lesson.description.slice(0, snippetLength);

// ✓ Good: shared utility
// src/lib/text-utils.ts
export const SNIPPET_LENGTH = 150;
export function truncateSnippet(text: string): string {
  return text.slice(0, SNIPPET_LENGTH);
}
```

## Testing Standards

### Unit Tests

**Test critical logic**:
```typescript
// ✓ Good: test search result formatting
import { formatSearchResult } from '@/lib/search-utils';

describe('formatSearchResult', () => {
  it('highlights matching query terms', () => {
    const result = formatSearchResult('Boolean Algebra', 'boolean');
    expect(result).toContain('<mark>Boolean</mark>');
  });

  it('handles empty query gracefully', () => {
    const result = formatSearchResult('Boolean Algebra', '');
    expect(result).toBe('Boolean Algebra');
  });
});
```

**Skip tests for**:
- UI rendering (verify in browser)
- Third-party library integration (Pagefind, Radix UI)
- Async effects (test with integration tests)

### Integration Tests

Focus on critical user flows:
- Search dialog opens/closes with Cmd+K
- Search returns relevant results
- Lesson pages load with correct metadata

## Documentation Standards

### Code Comments

**Only comment "why", not "what"**:
```typescript
// ✗ Bad: explains what code does (obvious from reading it)
// Increment counter
count++;

// ✓ Good: explains why
// Increment to track visible search results
count++;
```

**Comment complex logic**:
```typescript
// ✓ Good: explain non-obvious algorithm
// Pagefind returns results unranked; sort by title relevance
// (if query matches early in title, rank higher)
const ranked = results.sort((a, b) => {
  const aIndex = a.title.toLowerCase().indexOf(query.toLowerCase());
  const bIndex = b.title.toLowerCase().indexOf(query.toLowerCase());
  return aIndex - bIndex;
});
```

### JSDoc for Public APIs

```typescript
/**
 * Search all indexed lessons for matching query
 * @param query Search string (e.g., "Boolean Algebra")
 * @param maxResults Max results to return (default: 8)
 * @returns Promise of SearchResult array
 * @throws Error if Pagefind not initialized
 */
export async function search(query: string, maxResults = 8): Promise<SearchResult[]> {
  // Implementation
}
```

## Git & Commit Standards

### Conventional Commits

```
feat: Add full-text search via Pagefind
fix: Correct SEO title truncation at 60 chars
docs: Update Phase 8 architecture documentation
refactor: Extract SearchDialog into separate component
test: Add search result ranking tests
chore: Update Tailwind config for new color vars
```

**Rules**:
- No AI references in messages
- Keep commits focused on one logical change
- Reference issue numbers: `feat: Add search (#42)`

### Before Committing

```bash
npm run lint                  # ESLint checks
npm run build                 # Verify build succeeds
npm run test                  # Run tests (if applicable)
git status                    # No .env, secrets, large binaries
```

### No Secrets in Repo

**Forbidden**:
- `.env` files (use Vercel env vars)
- API keys, tokens, passwords
- Private credentials

**Allowed**:
- `vercel.json` (public deployment config)
- `astro.config.mjs` (public build config)
- `tsconfig.json`, `tailwind.config.ts`

## Linting & Formatting

### ESLint

**Config**: `.eslintrc.cjs`

```javascript
module.exports = {
  parser: '@typescript-eslint/parser',
  extends: [
    'eslint:recommended',
    'plugin:@typescript-eslint/recommended',
    'plugin:astro/recommended',
  ],
  rules: {
    '@typescript-eslint/no-explicit-any': 'warn',
    'no-console': ['warn', { allow: ['warn', 'error'] }],
  },
};
```

**Run before commit**:
```bash
npm run lint
```

### Prettier

**Config**: `.prettierrc`

```json
{
  "semi": true,
  "singleQuote": true,
  "trailingComma": "es5",
  "printWidth": 100
}
```

**Auto-format**:
```bash
npx prettier --write src/
```

## Accessibility Standards

### WCAG 2.1 AA Compliance

**Required**:
- Semantic HTML (use `<button>`, `<a>`, `<nav>`, not `<div>` + CSS)
- Keyboard navigation (Tab, Enter, Escape)
- ARIA labels for screen readers
- Color contrast >4.5:1 for text
- Alternative text for images

**Example**:
```tsx
// ✓ Good: semantic + accessible
<button 
  onClick={handleOpen}
  aria-label="Open search dialog"
  className="p-2 hover:bg-accent"
>
  <SearchIcon size={20} aria-hidden="true" />
</button>

// ✗ Avoid: non-semantic + no labels
<div 
  onClick={handleOpen}
  className="clickable-icon"
>
  <img src="search.svg" />
</div>
```

### Testing for Accessibility

```bash
npm run build && npm run preview
# Open DevTools → Lighthouse → Accessibility
# Target score: >90
```

## Deployment Checklist

Before deploying to production:

- [ ] All TypeScript compiles with zero errors
- [ ] ESLint passes (`npm run lint`)
- [ ] Tests pass (if applicable)
- [ ] Build succeeds (`npm run build` <30s)
- [ ] Search index generated (<500KB)
- [ ] Lighthouse Performance >90
- [ ] Lighthouse Accessibility >90
- [ ] Lighthouse SEO >95
- [ ] No console errors in preview
- [ ] robots.txt accessible at `/robots.txt`
- [ ] Sitemap accessible at `/sitemap-index.xml`
- [ ] 404 page displays for invalid routes

---

**Last Updated**: April 14, 2026  
**Version**: Phase 8 (Complete)  
**Maintainer**: Engineering Team
