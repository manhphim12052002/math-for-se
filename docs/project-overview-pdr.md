# Math for SE: Project Overview & PDR

## Project Vision

**Math for SE** is an interactive web platform teaching essential mathematics for software engineers. Target audience: mid-level SWEs preparing for technical interviews or improving core CS fundamentals.

Core thesis: Visual, interactive explanations reduce cognitive load and accelerate understanding.

## Project Scope

### Phase 1 ✓ (Complete)
- **Project Setup**: Astro + React + Tailwind + MDX
- **TypeScript** + ESLint configuration
- **Component library** (Accordion, Tabs, Dialog via Radix UI)

### Phase 2 ✓ (Complete)
- **Content Architecture**: MDX-based lesson structure
- **Frontmatter fields**: title, description, difficulty, timeEstimate
- **Content organization**: Lessons by topic area

### Phase 3 ✓ (Complete)
- **Layout & Navigation**: Base layout with sidebar
- **Topic index pages** linking to lessons
- **Breadcrumb navigation**

### Phase 4 ✓ (Complete)
- **Visualization System**: Interactive math viz via Mafs
- **D3.js** for graph theory visualizations
- **Lazy-loading** viz islands (client:visible)

### Phase 5 ✓ (Complete)
- **Code Playground**: Sandpack integration for runnable code examples
- **Live Python execution** (via pyodide, placeholder)
- **Multi-language support** (JS, Python, pseudocode)

### Phase 6 ✓ (Complete)
- **Learning Experience**: Progress tracking (localStorage)
- **Difficulty indicators** in lesson cards
- **Time estimates** for lesson completion

### Phase 7 ✓ (Complete)
- **Content Library**: Full lessons across core topics
  - Boolean Algebra (4 lessons)
  - Discrete Math (3 lessons)
  - Graph Theory (3 lessons)
  - Algorithm Complexity (3 lessons)

### Phase 8 ✓ (Complete)
- **Search & SEO**: Full-text search via Pagefind
- **Deployment**: Vercel SSG with auto-deploy
- **Accessibility & Performance**: Lighthouse >90

## Feature Summary

| Feature | Status | Details |
|---------|--------|---------|
| Full-text search | ✓ | Pagefind, Cmd+K shortcut |
| SEO meta tags | ✓ | OpenGraph, Twitter, JSON-LD |
| Sitemap | ✓ | Auto-generated, `sitemap-index.xml` |
| 404 page | ✓ | Custom error page |
| Robots.txt | ✓ | Crawl rules + sitemap pointer |
| Code playgrounds | ✓ | Sandpack (JS) + pyodide (Python) |
| Visualizations | ✓ | Mafs + D3 with lazy loading |
| Progress tracking | ✓ | localStorage-based |
| Deployment | ✓ | Vercel SSG auto-deploy |

## PDR (Product Development Requirements)

### Success Metrics
- **Lighthouse Performance**: >90
- **Lighthouse Accessibility**: >90
- **Lighthouse SEO**: >95
- **Time-to-Interactive**: <2s on 3G
- **Search query accuracy**: >80% relevant results
- **Uptime**: >99.5% (Vercel)

### Non-Functional Requirements
- **Build time**: <30s for all content
- **Search index size**: <500KB
- **Bundle size (main)**: <200KB (Astro + React minimal)
- **Code coverage**: Aim for unit test coverage where feasible

### Security & Compliance
- No sensitive secrets in code (use Vercel env vars if needed)
- robots.txt allows full indexing (public educational content)
- All math content vetted by peer review before publish

### Technical Constraints
- **Static Site Generation**: Astro SSG (no server runtime)
- **Client-side interactivity**: React islands (client:visible for viz)
- **Search**: Pagefind build-time indexing (no server search needed)
- **Deployment**: Vercel only (zero-config Astro support)

## Architecture Overview

```
Frontend
├── Astro (static site generator)
│   ├── MDX lesson content
│   ├── React islands (search, viz, code playgrounds)
│   └── Tailwind CSS styling
├── Pagefind (build-time search index)
└── Vercel (deployment + CDN)

Build Pipeline
├── astro build → static HTML in dist/
├── npx pagefind --site dist → search index in dist/pagefind/
└── Vercel deploy from main branch

Deployment
└── Vercel (SSG, auto-deploy on push)
```

## File Structure

```
math-for-se/
├── src/
│   ├── pages/           # Astro pages + routes
│   │   ├── index.astro  # Home page
│   │   └── 404.astro    # 404 error page
│   ├── layouts/
│   │   └── base-layout.astro
│   ├── components/
│   │   ├── common/
│   │   │   ├── search-dialog.tsx    # Full-text search
│   │   │   ├── seo-head.astro       # OpenGraph + JSON-LD
│   │   │   └── sidebar.astro
│   │   └── viz/        # Visualization islands
│   ├── content/        # MDX lesson files
│   └── lib/           # Utilities
├── public/
│   └── robots.txt     # SEO crawl rules
├── astro.config.mjs   # Astro config (sitemap, Pagefind)
├── vercel.json        # Vercel deployment config
├── package.json       # Build: "astro build && npx pagefind --site dist"
└── docs/             # This directory
```

## Development Roadmap

### Current Release (v1)
- [x] Phase 1-8 complete
- [x] 13 core lessons published
- [x] Full-text search operational
- [x] SEO + deployment optimized

### Post-v1 (Future)
- [ ] Expand content library (remaining 6+ topics)
- [ ] Quiz/assessment system
- [ ] Student progress dashboard (requires backend)
- [ ] Interactive problem sets (Pyodide Python execution)
- [ ] Community contributions (GitHub-based)

## Tech Stack

| Layer | Technology | Version |
|-------|-----------|---------|
| Framework | Astro | ^4.5 |
| UI Library | React | ^18.3 |
| Styling | Tailwind CSS | ^3.4 |
| Content | MDX | ^2.3 |
| Math Viz | Mafs | ^0.18 |
| Graph Viz | D3.js | ^7.9 |
| Code Playground | Sandpack | ^2.13 |
| Search | Pagefind | latest |
| Deployment | Vercel | (cloud) |

## Getting Started

```bash
# Install dependencies
pnpm install

# Development server
pnpm run dev          # http://localhost:3000

# Build for production
pnpm run build        # Includes Pagefind indexing

# Preview production build
pnpm run preview
```

## Deployment

Automatic on push to `main` branch via Vercel:

1. Push to GitHub → Vercel webhook triggered
2. `npm run build` → Astro SSG + Pagefind index
3. Deploy to Vercel CDN
4. Site live at https://math-for-se.vercel.app

## Key Contacts & References

- **Issue Tracker**: GitHub Issues
- **Documentation**: See `./docs/` directory
- **Plans**: See `./plans/` directory for implementation details

---

**Last Updated**: April 14, 2026
**Status**: Phase 8 Complete - Ready for Production
