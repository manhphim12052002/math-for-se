# Content Expansion & Brilliant.org UI Redesign

**Date**: 2026-04-14 15:16
**Severity**: Medium
**Component**: Content (4 topics), UI/Theme System
**Status**: Resolved

## What Happened

Completed phases 1-5 of content redesign plan: 26 new MDX lesson files added across Linear Algebra, Calculus, Probability & Statistics, and Number Theory & Cryptography. Simultaneously redesigned UI to match Brilliant.org aesthetic — light mode now default, topic-color-coded progress tracking, vertical lesson path layout.

## The Brutal Truth

This was a massive scope of work compressed into one day. The risk was high: adding that much content + rewriting the entire visual system could easily break the build or leave half-done components. We shipped it without regressions.

## Technical Details

**Content**: 26 MDX files covering topic fundamentals to advanced concepts (eigenvalues, differential equations, CLT, hash functions). Build validated across 49 pages.

**UI Changes**: 
- `client:visible` hydration on progress rings — SSR + localStorage don't mix, visibility-based loading prevents error
- Sidebar completion badges ("3/7") computed in vanilla JS, no React overhead
- Active lessons use dynamic topic color (`bg-${topic}`) instead of static primary color
- ReadingProgressBar: 2px fixed height, topic-aware coloring

## What Worked

- Phased approach (content first, then UI) prevented merge chaos
- Client-side hydration strategy avoided SSR localStorage errors that killed earlier attempts
- Pagefind search index regenerated without intervention — build system robust

## Root Cause Analysis

Why compress so much? Deadline pressure + plan scope underestimation. Could have split UI redesign into separate phase, but light mode + progress rings needed to ship with new content to feel cohesive.

## Lessons Learned

1. **Hydration > SSR for interactive state**: Progress rings learning localStorage client-side, not during build
2. **Vanilla JS beats React for simple DOM reads**: Sidebar badges don't need component overhead
3. **Test the full build path**: 26 files + major theme swap = must verify all 49 pages render

## Next Steps

- Monitor localStorage behavior in production (no reported issues yet)
- Consider extracting progress computation to shared utility if similar patterns emerge
- Update docs/project-roadmap.md to reflect content completion

---

**Files changed**: astro.config.mjs, tailwind.config.mjs, globals.css, all layout/page components, + 26 lesson MDX files, 3 new React/Astro components
