# Math for SE Documentation

Welcome to the **Math for SE** documentation hub. This directory contains all technical documentation for the project.

## Quick Navigation

### For New Developers
Start here to get up and running:
1. **[Getting Started](./getting-started.md)** — Setup, dev server, common tasks
2. **[Project Overview](./project-overview-pdr.md)** — Project vision & scope
3. **[Code Standards](./code-standards.md)** — Coding guidelines & patterns

### For Architects & Technical Leads
Understand the system design:
1. **[System Architecture](./system-architecture.md)** — Technical design, data flow, deployment
2. **[Development Roadmap](./development-roadmap.md)** — Long-term vision, v1-v3 planning
3. **[Codebase Summary](./codebase-summary.md)** — File organization, component details

### For Maintainers
Keep the project on track:
1. **[Code Standards](./code-standards.md)** — Quality guidelines, testing, git workflow
2. **[Project Changelog](./project-changelog.md)** — Version history, features per release
3. **[Codebase Summary](./codebase-summary.md)** — Implementation details, configuration

### For Quick Reference
- **API/Component Details** → [Codebase Summary](./codebase-summary.md)
- **Naming Conventions** → [Code Standards](./code-standards.md)
- **How It Works** → [System Architecture](./system-architecture.md)
- **What Changed** → [Project Changelog](./project-changelog.md)
- **What's Next** → [Development Roadmap](./development-roadmap.md)

---

## Documentation Files

### [project-overview-pdr.md](./project-overview-pdr.md)
**Project Vision & Product Development Requirements**

High-level project summary for stakeholders and new team members.

**Covers**:
- Project vision & target audience
- Phase 1-8 completion status
- Feature summary
- PDR (success metrics, constraints)
- Tech stack overview
- Getting started instructions

**Best for**: Understanding project scope, onboarding

---

### [system-architecture.md](./system-architecture.md)
**Technical Architecture & Design**

Detailed technical documentation of system design, build pipeline, and deployment.

**Covers**:
- High-level architecture diagram
- Build pipeline (Astro → Pagefind → Vercel)
- Component architecture & hierarchy
- Search system design
- SEO meta tag injection
- Data flow (MDX → HTML → Index)
- Deployment architecture
- Performance metrics
- Extensibility points

**Best for**: Engineers, architects, understanding how system works

---

### [codebase-summary.md](./codebase-summary.md)
**Codebase Organization & Component Details**

Complete overview of source code structure and all Phase 8 additions.

**Covers**:
- Directory structure
- Phase 8 file additions (search-dialog, seo-head, 404 page, etc.)
- Component breakdown with props & state
- Content structure & rendering
- Dependencies added
- Configuration changes
- Search indexing mechanics
- Build output structure
- Type definitions
- Validation procedures

**Best for**: Understanding code organization, component details, Phase 8 features

---

### [code-standards.md](./code-standards.md)
**Code Quality Standards & Best Practices**

Coding guidelines, naming conventions, and development practices.

**Covers**:
- Naming conventions (files, functions, components)
- File organization patterns
- TypeScript best practices
- React patterns & hooks
- Error handling
- Performance optimization
- Accessibility standards (WCAG 2.1 AA)
- Testing guidelines
- Git workflow & commit format
- Deployment checklist

**Best for**: Code review, implementing features, maintaining quality

---

### [project-changelog.md](./project-changelog.md)
**Version History & Release Notes**

Complete change log of all versions from v0.1 to v1.0.

**Covers**:
- v1.0.0 Phase 8 details (search, SEO, deployment)
- Previous versions (v0.7 - v0.1)
- Features per release
- Dependencies added per version
- Release notes & migration guides
- Roadmap for v1.1 - v2.1
- Known limitations & future features

**Best for**: Understanding what changed, release planning, feature discovery

---

### [getting-started.md](./getting-started.md)
**Developer Setup & Common Tasks**

Quick-start guide for local development and common workflows.

**Covers**:
- Prerequisites & installation
- Starting dev server
- Building for production
- Project structure
- Adding lessons & visualizations
- Testing search & performance
- Deploying to Vercel
- Keyboard shortcuts
- Troubleshooting
- Useful resources

**Best for**: Onboarding, quick reference, debugging

---

### [development-roadmap.md](./development-roadmap.md)
**Product Vision & Long-term Planning**

Roadmap for v1.1 through v3.0 with detailed phase planning.

**Covers**:
- Current project status (v1.0.0, Phase 8/8)
- Post-launch roadmap (v1.1 - v3.0, 2026-2027)
- Content expansion plan (13 → 40+ lessons)
- Performance & quality goals
- Technical debt tracking
- Risk assessment & mitigation
- Dependencies & ecosystem
- Success metrics by version
- Decision log

**Best for**: Product planning, feature prioritization, long-term strategy

---

## Key Concepts

### Full-Text Search (Phase 8)

Powered by **Pagefind** — build-time search indexing:

```
Build Time:
  Astro renders MDX → HTML pages
  Pagefind indexes all <article data-pagefind-body> content
  Creates compressed index: dist/pagefind/*.pf

Runtime:
  User opens search dialog (Cmd+K)
  Pagefind.js (5KB) dynamically imported
  Query executed against local index
  Results: title + snippet + link
```

→ See [System Architecture](./system-architecture.md#search-dialog-react-island)

### SEO Optimization (Phase 8)

Every page includes:
- **OpenGraph tags** (og:title, og:description, og:image, og:url)
- **Twitter Card tags** (twitter:card, twitter:title, twitter:image)
- **JSON-LD structured data** (LearningResource schema)
- **Canonical URL** (duplicate page prevention)
- **Auto-generated sitemap** (all lesson URLs)
- **robots.txt** (crawl rules + sitemap pointer)

→ See [System Architecture](./system-architecture.md#seo-integration)

### Deployment (Phase 8)

Automatic deployment to Vercel:

```
Push to main branch
  ↓
Vercel webhook triggered
  ↓
npm run build (astro build && npx pagefind --site dist)
  ↓
dist/ uploaded to Vercel CDN
  ↓
Site live at https://math-for-se.vercel.app
```

→ See [System Architecture](./system-architecture.md#vercel-integration)

---

## Documentation Standards

### How to Contribute

1. **Read [Code Standards](./code-standards.md)** before implementing
2. **Update relevant docs** when adding features
3. **Verify code references** (grep for actual file names)
4. **Keep files under 800 LOC** (split if needed)
5. **Link to related docs** using relative paths
6. **Update [Changelog](./project-changelog.md)** for releases

### Accuracy Protocol

All documentation is **evidence-based**:
- ✓ Code references verified against actual files
- ✓ File paths confirmed to exist
- ✓ Function/component names match implementation
- ✓ Configuration matches actual config files
- ✓ No assumptions — only documented reality

### Size Management

Docs follow strict size limits:
- Target: 800 LOC per file (code documentation limit)
- Strategy: Split large topics into focused files
- Link between files for navigation

---

## Related Resources

### In This Repository
- **Plans**: `/plans/` — Implementation phase files
- **Source Code**: `/src/` — Actual implementation
- **Config**: `astro.config.mjs`, `tsconfig.json`, `vercel.json`
- **Package Info**: `package.json`, `package-lock.json`

### External Resources
- **Astro Docs**: https://docs.astro.build
- **React Docs**: https://react.dev
- **Tailwind CSS**: https://tailwindcss.com/docs
- **Pagefind**: https://pagefind.app
- **Vercel**: https://vercel.com/docs

---

## Status

**Current Version**: v1.0.0  
**Phase**: 8/8 (Complete)  
**Status**: Production Ready  
**Live Site**: https://math-for-se.vercel.app  
**Last Updated**: April 14, 2026

**Next Phase**: v1.1.0 Content Expansion (May-June 2026)

---

## Questions?

1. **Setup issues** → [Getting Started](./getting-started.md#troubleshooting)
2. **Code questions** → [Code Standards](./code-standards.md) + [Codebase Summary](./codebase-summary.md)
3. **Architecture questions** → [System Architecture](./system-architecture.md)
4. **Feature requests** → [Development Roadmap](./development-roadmap.md)
5. **Changes/versions** → [Project Changelog](./project-changelog.md)

---

**Math for SE** — Making math accessible to software engineers.
