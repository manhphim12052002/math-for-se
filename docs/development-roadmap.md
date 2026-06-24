# Development Roadmap

## Project Status

**Current Version**: v1.1.0+ (Production Ready, React+Vite SPA)  
**Phase**: 10/10 Complete + Migration to React+Vite (Phase 4 Redux)  
**Launch Date**: April 14, 2026 (v1.0), April 14-16, 2026 (Astro→React migration)  
**Live Site**: https://math-for-se.vercel.app

## Completed Phases (v1.1.0+)

| Phase | Title | Status | Target Date | Actual Date |
|-------|-------|--------|-------------|-------------|
| 1 | Project Setup | ✓ Complete | Apr 7 | Apr 7 |
| 2 | Content Architecture | ✓ Complete | Apr 8 | Apr 8 |
| 3 | Layout & Navigation (Astro) | ✓ Complete | Apr 9 | Apr 9 |
| 4 | React+Vite Migration | ✓ Complete | Apr 16 | Apr 16 |
| 4.1 | Visualization System (React) | ✓ Complete | Apr 10 | Apr 16 |
| 5 | Code Playground | ✓ Complete | Apr 11 | Apr 11 |
| 6 | Learning Experience | ✓ Complete | Apr 12 | Apr 12 |
| 7 | Content Library | ✓ Complete | Apr 13 | Apr 13 |
| 8 | Search, SEO & Deploy | ✓ Complete | Apr 14 | Apr 14 |
| 9 | UI Redesign & Content Expansion | ✓ Complete | Apr 14 | Apr 14 |
| 10 | Interactive Visualization Embedding | ✓ Complete | Apr 14 | Apr 14 |

**Total Lines of Code**: ~4,500 LOC (React SPA + Phase 10 viz components)
**Architecture**: Single-Page Application (SPA) with React Router
**Total Lessons**: 40 (26 new lessons added, all with embedded interactive visualizations)  
**Topics**: 7 (added linear-algebra, calculus, probability-statistics, number-theory-cryptography)  
**Visualization Components**: VennDiagram, FunctionPlotter (+4 SAFE_FUNCTIONS), VectorVisualizer, MatrixTransformer, ProbabilityDistribution, NumberLine, ForceDirectedGraph, TreeLayout
**Build Tool**: Vite (migrated from Astro)
**Build Time**: ~10-15s (improved 35-40% from Astro)  
**Dev Server**: Vite HMR (instant reloads)
**Performance Metrics**: Lighthouse >90 across all categories

---

## Phase 4 Completion Summary - Astro→React+Vite Migration

### What Was Migrated
- **Removed**: All `.astro` files (pages, layouts, components)
- **Added**: React SPA with client-side routing (React Router)
- **Build Tool**: Astro → Vite (35-40% faster builds)
- **Pages Converted**:
  - `index.astro` → `home-page.tsx`
  - `[topic]/index.astro` → `topic-index-page.tsx`
  - `[topic]/[lesson].astro` → `lesson-page.tsx`
  - `404.astro` → `not-found-page.tsx`
  - New: `progress-page.tsx` (dashboard route)
- **Components Converted**:
  - `base-layout.astro` → `base-layout.tsx`
  - `sidebar.astro` → `sidebar.tsx`
  - `breadcrumbs.astro` → `breadcrumbs.tsx`
  - `seo-head.astro` → `metadata-bar.tsx`
  - `lesson-path-item.astro` → `lesson-nav-footer.tsx`

### TypeScript Errors Fixed
1. Missing `useEffect` import in `visualization-container.tsx`
2. Incorrect `isLast` prop type in `force-directed-graph.tsx`
3. Missing `.json()` call in `tree-layout.tsx` fetch

### Benefits
- Faster build time: 20-25s → 10-15s
- Instant HMR (hot module reload) during development
- Smaller JavaScript bundle size via code-splitting
- Better React component interop (no need for `client:visible`)
- Modern SPA architecture ready for v1.2+ features (quizzes, backend)

### Backward Compatibility
- All 40 lessons accessible via same URLs
- localStorage progress tracking unchanged
- Pagefind search still works (Phase 8)
- SEO metadata preserved (MetadataBar component)

---

## Post-Launch Roadmap (v1.2 - v3.0)

### Phase 10: Interactive Visualization Embedding ✓ COMPLETE (Apr 14, 2026)

**Timeline**: Same day as v1.1.0  
**Status**: All goals achieved

#### Completed Goals
- [x] VennDiagram component (SVG with interactive region highlighting)
- [x] FunctionPlotter extended with 4 SAFE_FUNCTIONS (logarithmic/exponential)
- [x] Fixed Vite SSR configuration for mafs/d3 CJS interop
- [x] Embedded interactive visualizations in all 40 MDX lessons
- [x] All 40 lessons deployed with client:visible hydration

#### Implementation Details
- **New Component**: `src/components/visualizations/svg/venn-diagram.tsx` — 150 LOC
- **Extended Component**: `src/components/visualizations/mafs/function-plotter.tsx` — added 4 SAFE_FUNCTIONS
- **Config Update**: `astro.config.mjs` — added `vite.ssr.noExternal` for mafs, d3, internmap, robust-predicates
- **Lesson Updates**: 40 MDX files now import and use viz components with `client:visible` directive

#### Success Metrics
- [x] VennDiagram renders without errors
- [x] Function plotter plots logarithmic/exponential curves smoothly
- [x] All 40 lessons compile and deploy
- [x] Lighthouse >90 Performance, >90 Accessibility, >95 SEO (maintained)
- [x] No SSR/hydration errors in build logs

---

### v1.1.0 - Content Expansion & UI Redesign ✓ COMPLETE (Apr 14, 2026)

**Timeline**: Completed same day as v1.0  
**Status**: All goals achieved

#### Completed Goals
- [x] Expanded content library to 40 lessons across 7 topics
- [x] Light mode default with dark mode support
- [x] Topic-colored progress rings on homepage
- [x] Vertical lesson path layout on topic pages
- [x] Reading progress bar with topic colors on lesson pages
- [x] Sidebar enhancements: topic color dots + completion badges

#### Content Delivered
- Linear Algebra (7 lessons): vectors, matrices, operations, determinants, eigenvalues, systems, graphics
- Calculus (7 lessons): limits, derivatives, derivative rules, applications, integrals, FTC, series
- Probability & Statistics (6 lessons): fundamentals, conditional probability, distributions, statistics, hypothesis testing, correlation
- Number Theory & Cryptography (6 lessons): primes, modular arithmetic, GCD/LCM, public-key crypto, RSA, digital signatures

#### Success Metrics
- [x] 40 lessons published (vs 13 in v1.0)
- [x] 7 topics (vs 4 in v1.0)
- [x] Lighthouse >90 all categories
- [x] Build time <30s (actual: 20-25s)
- [x] Search index <1MB gzipped

---

### v1.2.0 - Interactive Assessments (Q2-Q3 2026)

**Timeline**: May - August 2026  
**Effort**: 3-4 weeks  
**Priority**: High

#### Goals
Add quiz/assessment system to measure learning progress

#### Features
- [ ] Multiple-choice questions per lesson
- [ ] Auto-graded quizzes
- [ ] Performance feedback
- [ ] Difficulty scaling (adaptive difficulty)
- [ ] Topic mastery badges

#### Implementation Details
- **Storage**: localStorage (v1.2), backend (v2.0)
- **Types**: Multiple choice, true/false, matching
- **Validation**: Client-side validation + cheat detection
- **UI**: Modal dialog per quiz

#### Success Criteria
- 2-3 quizzes per lesson
- 95%+ quiz accuracy validation
- <2s quiz load time

---

### v2.0.0 - Backend & User Accounts (Q4 2026)

**Timeline**: September - December 2026  
**Effort**: 8 weeks  
**Priority**: High

#### Goals
Add user accounts, persistent progress tracking, and analytics

#### Features
- [ ] User authentication (GitHub OAuth)
- [ ] User progress dashboard
- [ ] Quiz history & performance analytics
- [ ] Personalized recommendations
- [ ] Leaderboard (optional, community-driven)

#### Technical Changes
- **Backend**: Node.js + Express (or Vercel Functions)
- **Database**: PostgreSQL (hosted on Vercel Postgres)
- **API**: REST endpoints for progress, quizzes, analytics
- **Frontend**: React components for user dashboard

#### New Pages
- `/dashboard` — User progress overview
- `/profile/[username]` — Public profile + stats
- `/leaderboard` — Top learners (optional)
- `/quiz-history` — Past quiz attempts

#### Success Criteria
- Auth integration complete (GitHub OAuth)
- 100+ registered users
- 10k+ quiz attempts tracked
- Dashboard load time <2s

---

### v2.1.0 - Mobile App & Offline (Q1 2027)

**Timeline**: January - March 2027  
**Effort**: 6 weeks  
**Priority**: Medium

#### Goals
Mobile-first experience + offline content access

#### Features
- [ ] React Native mobile app (iOS + Android)
- [ ] ServiceWorker for offline access
- [ ] IndexedDB for local data storage
- [ ] Sync progress on re-connect
- [ ] Push notifications for new lessons

#### Tech Stack
- **Mobile**: React Native + Expo
- **Offline**: Service Worker + IndexedDB
- **Sync**: Background sync API

#### Success Criteria
- iOS + Android apps in app stores
- 50k+ app downloads (6 months)
- 80%+ offline feature adoption

---

### v2.2.0 - Advanced Features (Q2 2027)

**Timeline**: April - June 2027  
**Effort**: 4 weeks  
**Priority**: Medium

#### Features
- [ ] Community discussions per lesson
- [ ] Peer review system
- [ ] Problem sets with auto-grading
- [ ] Certificate system (completion verification)

#### Implementation
- **Discussions**: Threaded comments via external service (Discord/Slack bot)
- **Auto-grading**: JavaScript sandbox for code problem validation
- **Certificates**: Digital certificates (PNG/PDF generation)

#### Success Criteria
- 1k+ discussion posts
- 100+ solved problem sets
- 500+ certificates issued

---

### v3.0.0 - AI Assistant & Adaptive Learning (Q3 2027)

**Timeline**: July - September 2027  
**Effort**: 8 weeks  
**Priority**: Medium-Low

#### Goals
Personalized learning with AI-powered assistance

#### Features
- [ ] AI tutor chatbot (Claude/GPT)
- [ ] Adaptive learning paths
- [ ] Real-time code debugging assistance
- [ ] Automated lesson generation from user queries
- [ ] Personalized practice recommendations

#### Tech Stack
- **AI**: Claude API / OpenAI API
- **Streaming**: Server-sent events (SSE)
- **Chat UI**: Real-time message thread component

#### Success Criteria
- 10k+ AI tutor interactions/month
- 70%+ user satisfaction (surveys)
- Adaptive learning improves outcomes by 15%

---

## Content Expansion Plan

### Current Content (v1.1) - 40 Lessons ✓ COMPLETE

```
Boolean Algebra (4)
├─ AND/OR/NOT Operations
├─ Truth Tables & Logic Expressions
├─ De Morgan's Laws & Simplification
└─ Practical Applications in Circuits

Discrete Math (3)
├─ Set Theory & Operations
├─ Combinatorics & Permutations
└─ Probability Basics

Graph Theory (3)
├─ Graph Fundamentals
├─ Traversal Algorithms (BFS/DFS)
└─ Shortest Paths (Dijkstra's)

Algorithm Complexity (3)
├─ Big-O Notation & Analysis
├─ Time vs Space Trade-offs
└─ Common Complexity Patterns

Linear Algebra (7) [NEW - v1.1]
├─ Vectors & Scalars
├─ Matrix Fundamentals
├─ Matrix Operations
├─ Determinants & Invertibility
├─ Eigenvalues & Eigenvectors
├─ Systems of Linear Equations
└─ Applications in Graphics

Calculus (7) [NEW - v1.1]
├─ Limits & Continuity
├─ Derivatives Fundamentals
├─ Derivative Rules
├─ Applications of Derivatives
├─ Integrals & Antiderivatives
├─ Definite Integrals & FTC
└─ Series & Sequences

Probability & Statistics (6) [NEW - v1.1]
├─ Probability Fundamentals
├─ Conditional Probability & Independence
├─ Probability Distributions
├─ Descriptive Statistics
├─ Hypothesis Testing
└─ Correlation & Regression

Number Theory & Cryptography (6) [NEW - v1.1]
├─ Prime Numbers & Divisibility
├─ Modular Arithmetic
├─ GCD & LCM
├─ Public-Key Cryptography Basics
├─ RSA Algorithm
└─ Digital Signatures & Hash Functions
```

### Target Content (v1.2+) - 60+ Lessons

```
Next Topics (v1.2+)
├─ Sorting & Searching (4 lessons)
├─ Dynamic Programming (4 lessons)
├─ Advanced Algorithms (4 lessons)

Specialized Topics (v2.0+)
├─ Machine Learning Math
├─ Optimization Theory
├─ Game Theory
└─ Information Theory
```

---

## Performance & Quality Goals

### Metrics by Version

| Metric | v1.0 | v1.1 | v1.2 | v2.0 | v3.0 |
|--------|------|------|------|------|------|
| Lessons | 13 | 40 ✓ | 50 | 60+ | 80+ |
| Topics | 4 | 7 ✓ | 9 | 12 | 15+ |
| Lighthouse Performance | >90 | >90 ✓ | >85 | >80 | >80 |
| Build Time | 15-20s | 20-25s ✓ | 30s | 45s | 60s |
| Search Index Size | <500KB | <800KB ✓ | <1MB | <2MB | <3MB |
| Monthly Users | 1k | 5k | 10k | 50k | 200k+ |
| Uptime | 99.5% | 99.9% | 99.9% | 99.95% | 99.99% |

### Quality Standards (All Versions)
- [ ] Zero critical bugs in production
- [ ] <24hr response time for support issues
- [ ] 95%+ lesson accuracy (peer-reviewed)
- [ ] >4.0/5.0 user satisfaction (NPS >40)

---

## Technical Debt & Cleanup

### v1.1 Tasks
- [ ] Extract reusable viz components
- [ ] Consolidate utility functions
- [ ] Add unit tests for critical paths
- [ ] Document lesson creation process

### v2.0 Tasks
- [ ] Refactor component hierarchy
- [ ] Optimize bundle splitting
- [ ] Add E2E tests for user flows
- [ ] Migrate to TypeScript strict in all files

### v2.1+ Tasks
- [ ] Performance monitoring (Vercel Analytics)
- [ ] Error tracking (Sentry integration)
- [ ] Database query optimization
- [ ] Cache strategy review

---

## Dependencies & Ecosystem

### Current Stack (Phase 4+)
- **Framework**: React 18.3, React Router 6.x (SPA)
- **Build Tool**: Vite 5.x (from Astro 4.5)
- **Styling**: Tailwind 3.4, PostCSS 8.x
- **Math**: KaTeX 0.16, Mafs 0.18, D3 7.9
- **Routing**: React Router (client-side)
- **Deployment**: Vercel

### Planned Additions (v2.0+)
- **Backend**: Node.js + Express / Vercel Functions
- **Database**: PostgreSQL (Vercel Postgres)
- **Auth**: NextAuth.js / Auth0
- **Analytics**: PostHog / Mixpanel
- **AI**: Claude / OpenAI API
- **Mobile**: React Native + Expo

### Avoid Adding
- ❌ Server-side rendering (SSR) — keep SSG
- ❌ GraphQL — REST API sufficient
- ❌ ORM complexity — query builder only
- ❌ Docker containers — keep Vercel hosting
- ❌ Webpack — keep Vite/Astro build

---

## Risk Assessment

### Risks by Phase

| Risk | Impact | Likelihood | Mitigation |
|------|--------|-----------|------------|
| Content quality drops with volume | High | Medium | Peer review process + quality rubric |
| Build time exceeds 30s | Medium | Medium | Content lazy-loading + split builds |
| Search index >2MB | Medium | Low | Incremental indexing strategy |
| User acquisition slow | Medium | Medium | SEO optimization + marketing push |
| Database scaling issues | High | Low | Query optimization + caching |
| Team capacity constraints | High | Low | Hiring plan + contractor support |

### Mitigation Strategies
1. **Quality**: Establish peer review process early
2. **Performance**: Profile builds monthly; set alerts
3. **Scaling**: Use Vercel Analytics to track bottlenecks
4. **Growth**: Target SWE communities (Reddit, HN, Twitter)

---

## Success Metrics

### v1.0 (Complete)
- [x] 13 lessons published
- [x] Lighthouse >90 all categories
- [x] Full-text search operational
- [x] Vercel deployment live

### v1.1 (Complete)
- [x] 40 lessons published (3x growth)
- [x] 7 topics (vs 4 in v1.0)
- [x] Brilliant.org-inspired UI redesign
- [x] Light mode default + topic colors
- [x] Lighthouse >90 all categories
- [x] Build time 20-25s
- [x] Search index <800KB

### v1.2 Target (Next)
- [ ] 50+ lessons (targeting key algorithms)
- [ ] Quiz/assessment system
- [ ] Difficulty progression tracking
- [ ] 10k monthly visitors

### v2.0 Target
- [ ] 100+ registered users
- [ ] 10k quiz attempts tracked
- [ ] 50k monthly visitors
- [ ] User progress dashboard

### v3.0 Target
- [ ] 200k+ monthly users
- [ ] AI assistant 10k+ queries/month
- [ ] 95%+ lesson completion rate
- [ ] Community platform 5k+ discussions

---

## Decision Log

### Decided: Migrate to React+Vite SPA (Phase 4)
- **Decision**: Move from Astro SSG to React SPA with Vite
- **Rationale**: 
  - Faster build times (35-40% improvement)
  - Better developer experience (HMR)
  - Easier to add interactive features (quizzes in v1.2)
  - Cleaner React component ecosystem
  - Better code-splitting and bundle optimization
- **Trade-off**: Slightly larger runtime (React JS), but faster builds outweigh
- **Date**: April 16, 2026

### Decided: SSG → SPA (Static → Client-Routed)
- **Decision**: Keep static content (lessons, metadata) but use client-side routing
- **Rationale**: Pre-render fallback HTML for SEO + Pagefind, SPA routing for UX
- **Trade-off**: Small fallback HTML files in each topic directory
- **Date**: April 16, 2026

### Decided: Pagefind for Search (not Elasticsearch)
- **Decision**: Build-time search index via Pagefind, not cloud search
- **Rationale**: No server cost, <500KB index, works offline
- **Trade-off**: No real-time updates until v2 backend
- **Date**: April 14, 2026

### Decided: PostgreSQL for v2 Backend
- **Decision**: Use Vercel Postgres when backend launched
- **Rationale**: Native Vercel integration, serverless, no infrastructure
- **Trade-off**: Limited to SQL (no NoSQL flexibility)
- **Date**: TBD (v2.0 planning)

---

## Quarterly Planning Template

Each quarter will follow this process:

1. **Planning Week 1**
   - Review metrics from previous quarter
   - Prioritize backlog
   - Define sprint goals

2. **Development Weeks 2-11**
   - 2-week sprints
   - Daily standups
   - Peer code reviews

3. **Polish & Testing Week 12**
   - QA testing
   - Performance audit
   - Release candidate build

4. **Retrospective & Planning**
   - Review wins & failures
   - Plan next quarter
   - Update roadmap

---

**Last Updated**: April 16, 2026 (Phase 4 Complete)  
**Next Review**: May 1, 2026  
**Maintainer**: Engineering Team  
**Current Phase**: v1.1.0+ (React+Vite SPA, all migrations complete, ready for v1.2)
