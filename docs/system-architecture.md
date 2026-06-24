# System Architecture

## High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    User Browser                              │
│  ┌───────────────────────────────────────────────────────┐   │
│  │  SPA (React app shell from Vite build)                │   │
│  │  + React Router (client-side navigation)              │   │
│  │  + React components (search, viz, pages)              │   │
│  │  + Fuse.js search (full-text indexing)                │   │
│  └───────────────────────────────────────────────────────┘   │
└──────────────────────┬──────────────────────────────────────┘
                       │ HTTP GET (SPA + assets)
┌──────────────────────▼──────────────────────────────────────┐
│            Vercel CDN (Global Edge)                          │
│  ┌───────────────────────────────────────────────────────┐   │
│  │  dist/                 (Vite SPA output)              │   │
│  │  ├─ index.html         (SPA entry point)              │   │
│  │  ├─ assets/            (JS + CSS bundles)             │   │
│  │  ├─ [topic]/           (fallback HTML for SPA routing)│   │
│  │  ├─ robots.txt         (SEO)                          │   │
│  │  ├─ sitemap.xml        (SEO, prebuild)               │   │
│  │  └─ 404.html           (error fallback)               │   │
│  └───────────────────────────────────────────────────────┘   │
└───────────────────────────────────────────────────────────────┘
```

## Build Pipeline

```
Source Code
    │
    ├─ MDX content         (src/content/[topic]/*.mdx)
    ├─ React components    (src/components/**/*.tsx)
    ├─ React pages         (src/pages/**/*.tsx)
    ├─ React layout        (src/layouts/base-layout.tsx)
    ├─ Tailwind styles     (src/styles/globals.css)
    └─ Config files        (vite.config.ts, tsconfig.json)
    │
    ▼
TypeScript Build (tsc -b)
    │
    └─ Type-check all sources
    │
    ▼
Prebuild Sitemap (scripts/generate-sitemap.ts)
    │
    └─ Generate sitemap.xml from src/content/**
    │
    ▼
Vite Build (vite build)
    │
    ├─ Transform MDX with Remark+Rehype plugins (KaTeX, frontmatter)
    ├─ Bundle React components + routing with code-splitting
    ├─ Process Tailwind CSS → optimized CSS
    ├─ Generate SPA entry point (index.html)
    ├─ Create fallback HTML files for each route (for static hosting)
    └─ Output to dist/ (bundles in assets/)
    │
    ▼
Vercel Deploy
    │
    ├─ Upload dist/ to CDN
    ├─ Apply SPA rewrite rules from vercel.json (/* → /index.html)
    └─ Site live at https://math-for-se.vercel.app
```

## Component Architecture

### Page Hierarchy (React SPA)

```
App (src/app.tsx)
├─ BrowserRouter (React Router v7 setup)
│  └─ Routes
│     └─ BaseLayout (src/layouts/base-layout.tsx)
│        ├─ Header + Sidebar
│        ├─ Route: / → HomePage
│        ├─ Route: /progress → ProgressPage
│        ├─ Route: /:topic → TopicIndexPage
│        ├─ Route: /:topic/* → LessonPage
│        └─ Route: /* → NotFoundPage
└─ HelmetProvider (react-helmet-async for SEO)
   └─ Metadata injection per page
```

### Search Dialog (React Component)

**File**: `src/components/common/search-dialog.tsx`

**Flow**:
```
User presses Cmd+K
    │
    ▼
SearchDialog opens (React state)
    │
    ├─ First open: builds Fuse.js index from getAllLessons()
    │  └─ getAllLessons() eagerly imports all MDX files
    │
    ▼
User types query
    │
    ├─ Input triggers fuse.search(query)
    ├─ Returns top results { item, score }
    │
    ▼
Render results list
    │
    └─ Click result → React Router navigate + close dialog
```

**Key Details**:
- Build-time: Fuse.js index created from `getAllLessons()` in `content-utils.ts`
- Cmd+K + Ctrl+K supported (Mac + Linux/Windows)
- Search runs client-side (no server needed)
- Instant results as user types
- Up to 8 results displayed per query

### SEO Metadata (React Helmet)

**File**: `src/layouts/base-layout.tsx`

**Tool**: react-helmet-async injects meta tags dynamically per route

**Generates** (per page):
```
<title>{pageTitle} | Math for SE</title>
<meta name="description" content={description} />
<link rel="canonical" href={fullUrl} />
<meta property="og:title" content={fullTitle} />
<meta property="og:description" content={description} />
<meta property="og:type" content="article|website" />
<meta property="og:image" content={ogImage} />
<meta name="twitter:card" content="summary_large_image" />
<script type="application/ld+json">...</script>
```

**Integration**: BaseLayout wraps all routes inside HelmetProvider; each page component sets its Helmet tags dynamically.

### 404 Error Page

**File**: `src/pages/not-found-page.tsx`

React Router fallback for unmatched routes. Provides:
- Large "404" heading
- User-friendly error message
- "Back to home" link
- Styled with Tailwind

## Data Flow: Content → Search Index

```
MDX Lesson File (src/content/[topic]/lesson.mdx)
├─ Frontmatter: { title, description, difficulty, timeEstimate }
└─ Body: Markdown + React components

    ▼ (Vite MDX transform via mdx-js/rollup)

React Component
└─ Exported as default + frontmatter as named export

    ▼ (Import in lesson-page.tsx)

LessonPage renders:
├─ Page layout + metadata (via Helmet)
├─ Lesson content (MDX component with KaTeX + viz)
└─ Navigation (prev/next lessons)

    ▼ (Fuse.js index build)

Search Index (in-memory, built from getAllLessons())
├─ getAllLessons() eagerly imports all MDX modules
├─ Extracts title + description from frontmatter
└─ Creates Fuse.js searchable index

    ▼ (Runtime)

User Query: "Big-O"
    │
    ├─ SearchDialog.open() triggers getAllLessons()
    ├─ fuse.search("Big-O") via Fuse.js
    └─ Returns matching lessons
        └─ Render SearchDialog results
```

**Key**: Search index is built client-side from exported lesson metadata. No build-time index file needed.

## Deployment Architecture

### Vercel Integration

**Config**: `vercel.json`
```json
{
  "buildCommand": "pnpm build",
  "outputDirectory": "dist",
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ],
  "headers": [
    {
      "source": "/assets/(.*)",
      "headers": [
        { "key": "Cache-Control", "value": "public, max-age=31536000, immutable" }
      ]
    }
  ]
}
```

**Auto-Deploy Flow**:
```
Push to main branch
    │
    ▼
Vercel webhook triggered
    │
    ├─ Pull latest code
    ├─ Install dependencies (pnpm)
    ├─ Run: pnpm build
    │  ├─ tsc -b → type check
    │  ├─ tsx scripts/generate-sitemap.ts → sitemap.xml
    │  └─ vite build → dist/ (SPA + asset bundles)
    ├─ Upload dist/ to Vercel CDN
    ├─ Apply SPA rewrites (/* → /index.html)
    └─ Site live at https://math-for-se.vercel.app
```

**Advantages**:
- Vite SPA: faster build time (~10-15s vs Astro ~20-25s)
- SPA rewrites enable client-side routing for all paths
- Cache headers for assets (1 year immutable)
- Global edge caching via Vercel CDN
- Preview deployments for pull requests

### SEO Integration

**robots.txt**:
```
User-agent: *
Allow: /
Sitemap: https://math-for-se.vercel.app/sitemap.xml
```

**Sitemap** (prebuild via `scripts/generate-sitemap.ts`):
```
sitemap.xml (generated at build time)
├─ <loc> → / + /{topic} + /{topic}/{lesson}
├─ <lastmod> → lesson lastUpdated date
└─ <priority> → 1.0 (home), 0.8 (topics), 0.7 (lessons)
```

**Search Engine Crawling**:
1. Bot fetches `/robots.txt` → allowed + sitemap location
2. Bot fetches `/sitemap.xml` → learns all pages
3. Bot fetches SPA entry point → JavaScript executes React Router
4. Bot reads `<title>` + `<meta>` tags injected by Helmet
   - Reads `<meta name="description">`
   - Reads OpenGraph tags (`og:title`, `og:description`, `og:image`)
   - Parses JSON-LD schema → understands page is LearningResource
5. Bot waits for client-side rendering to complete (some crawlers)

## Performance Characteristics

### Build Time
- Target: <20s for full build (optimized from Astro's ~25s)
- Breakdown:
  - TypeScript check (tsc -b): ~2-3s
  - Sitemap generation: <1s
  - Vite bundle (React + 40 lessons): ~8-10s
  - Total with deps: ~10-15s (including network)

### Bundle Sizes (v1.1, 40 lessons)
| Asset | Size | Gzipped | Notes |
|-------|------|---------|-------|
| React app bundle | ~180KB | ~45KB | Code-split by route |
| Tailwind CSS | ~120KB | ~35KB | Topic colors + components |
| Vendor libs | ~70KB | ~20KB | React Router, Radix UI, etc. |
| **Initial HTML** | **~6KB** | **~2.2KB** | SPA entry point |
| **Total (gzipped)** | **~370KB** | **~102KB** | Excluding images/fonts |

### Lighthouse Metrics
- **Performance**: >85 (SPA = slightly slower first-paint vs SSG, but HMR faster in dev)
- **Accessibility**: >95 (Radix UI primitives + semantic HTML)
- **SEO**: >90 (React Helmet + JSON-LD, but no pre-rendered pages for crawlers)
- **Best Practices**: >95 (secure dependencies, HTTPS, no tracking)

## Extensibility Points

### Adding New Lesson
```
1. Create src/content/[topic]/lesson-name.mdx
2. Frontmatter: { title, description, difficulty, timeEstimate, lastUpdated }
3. Add markdown + React components
4. On next build:
   - tsc -b validates types
   - scripts/generate-sitemap.ts auto-adds route to sitemap
   - vite build bundles lesson MDX
   - React Router serves lesson via LessonPage component
```

### Adding New Visualization
```
1. Create src/components/visualizations/your-viz.tsx
2. Use React hooks (useState, useEffect) for interactivity
3. Import in lesson MDX:
   import YourViz from '@/components/visualizations/your-viz'
   <YourViz />
4. Component lazy-loads with route (no extra overhead)
```

### Adding New Global Feature
```
1. Add React component to src/components/common/
2. Import in BaseLayout
3. Feature available on all routes automatically
4. If interactive, use React hooks (not client: directives)
```

## Monitoring & Debugging

### Build Errors
```bash
pnpm build
# Check output for:
# - TypeScript errors (tsc -b will fail)
# - MDX frontmatter errors
# - Component import errors
# - Vite bundle errors
```

### Type Checking
```bash
tsc -b
# Validates all TypeScript files before Vite build
# Catches missing imports, wrong prop types, etc.
```

### Lighthouse Audit
```bash
pnpm build && pnpm preview
# Open http://localhost:4173
# DevTools → Lighthouse → audit
# Note: SPA will have slower FCP than pre-rendered SSG
```

### Search Testing
```bash
pnpm dev
# Open http://localhost:5173
# Press Cmd+K to test search
# Verify Fuse.js loads all lessons and returns results
```

### React Router Testing
```bash
pnpm dev
# Test navigation:
/                     → home
/linear-algebra       → topic index
/linear-algebra/vectors → lesson page
/nonexistent          → 404 page
```

---

**Last Updated**: April 17, 2026
**Phase**: 6 (Complete - Astro→Vite+React SPA Migration)
**Framework**: Vite 5 + React 18 + React Router v7 (CSR)
**Build Time**: ~10-15s (improved from ~25s Astro)
