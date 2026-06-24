# Deployment Guide

## Overview

Math for SE is deployed as a **React SPA (Single-Page Application)** on Vercel with automatic builds and previews for every pull request.

## Build Process

### Local Build

```bash
pnpm install       # Install dependencies
pnpm build         # Full production build
```

**Pipeline**:
1. **Type Check** (`tsc -b`) — Validates all TypeScript
2. **Sitemap Generation** (`tsx scripts/generate-sitemap.ts`) — Creates `sitemap.xml`
3. **Vite Build** (`vite build`) — Bundles React SPA
   - MDX files transformed with Remark/Rehype plugins (KaTeX, frontmatter)
   - React components code-split by route
   - Tailwind CSS processed
   - Assets fingerprinted (cache-busting)
4. **Output** — All files in `dist/` directory

**Build Time**: ~10-15 seconds

### Development Server

```bash
pnpm dev           # Start Vite dev server
```

Opens at `http://localhost:5173` with instant HMR (Hot Module Reload).

### Preview Production Build

```bash
pnpm build && pnpm preview
```

Serves `dist/` at `http://localhost:4173` to test production behavior locally.

## Vercel Deployment

### Configuration

**File**: `vercel.json`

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

**Key Points**:
- **buildCommand**: Runs `pnpm build` (type check → sitemap → Vite)
- **outputDirectory**: Serves `dist/` as static files
- **rewrites**: SPA routing — all requests to `/*` served from `index.html` (React Router takes over)
- **headers**: Assets (JS, CSS) cached for 1 year (immutable due to fingerprinting)

### Auto-Deploy Flow

```
Push to main branch
    ↓
GitHub webhook triggers Vercel
    ↓
Vercel pulls code + installs dependencies
    ↓
Runs: pnpm build
  ├─ tsc -b (type check)
  ├─ tsx scripts/generate-sitemap.ts (sitemap)
  └─ vite build (bundle React SPA)
    ↓
Vercel uploads dist/ to CDN
    ↓
Applies rewrite rules (/* → /index.html)
    ↓
Site live at https://math-for-se.vercel.app
```

**Deployment Time**: ~2-3 minutes (including build + upload)

### Preview Deployments

Every pull request gets an automatic preview deployment:
- URL: `https://math-for-se-pr-{number}.vercel.app`
- Builds with same pipeline as production
- Useful for testing before merging to main

## SEO & Crawling

### Sitemap

**File**: `sitemap.xml` (generated at build time)

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://math-for-se.vercel.app/</loc>
    <lastmod>2026-04-17</lastmod>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://math-for-se.vercel.app/linear-algebra</loc>
    <lastmod>2026-04-17</lastmod>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://math-for-se.vercel.app/linear-algebra/vectors</loc>
    <lastmod>2026-04-14</lastmod>
    <priority>0.7</priority>
  </url>
  ...
</urlset>
```

**Updated**: Automatically regenerated on every build.

### Robots.txt

**File**: `public/robots.txt`

```
User-agent: *
Allow: /
Sitemap: https://math-for-se.vercel.app/sitemap.xml
```

Allows all crawlers to index the site and directs them to the sitemap.

### Meta Tags

Each page injects meta tags via **react-helmet-async**:

```html
<title>Vectors | Math for SE</title>
<meta name="description" content="...">
<meta property="og:title" content="Vectors">
<meta property="og:description" content="...">
<meta property="og:image" content="...">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "LearningResource",
  "name": "Vectors",
  "educationalLevel": "Professional",
  "audience": { "audienceType": "Software Engineers" }
}
</script>
```

**Important Note**: SPA requires JavaScript execution for crawlers to see Helmet tags. Modern crawlers (Googlebot, Bingbot) execute JavaScript, but some may not. For guaranteed pre-rendered SEO, consider using a prerendering service or SSG approach.

## Performance Optimization

### Bundle Size

| Component | Size (gzipped) | Strategy |
|-----------|----------------|----------|
| React app | ~45KB | Code-split by route |
| Vendor libs | ~20KB | Minified + deduped |
| Tailwind CSS | ~35KB | Production build (optimized) |
| Fonts | ~18KB | WOFF2 format (preloaded) |
| **Total** | **~102KB** | Gzipped initial load |

### Caching Strategy

- **HTML** (`index.html`): No cache (must be fresh)
- **Assets** (`/assets/*.js`, `/assets/*.css`): 1 year immutable (fingerprinted)
- **Fonts** (`/fonts/*.woff2`): Long-lived cache
- **Sitemap** (`sitemap.xml`): No special caching

**Fingerprinting**: Vite automatically adds hash to filenames (`app.abc123.js`), enabling aggressive caching.

### Vercel Edge Caching

- Static assets cached globally at edge locations
- Automatic gzip compression
- Brotli compression for modern browsers
- Geographic routing (users served from nearest edge)

## Rollback & Troubleshooting

### Rollback to Previous Deployment

```bash
# In Vercel dashboard:
# Deployments tab → find previous successful build → click "Promote to Production"
```

### Build Failure Diagnosis

1. Check Vercel build logs:
   - https://vercel.com/[project]/[name]/deployments
   - Look for error in build output

2. Common issues:
   - **TypeScript errors**: `tsc -b` will fail → fix types locally
   - **MDX parsing errors**: Check `src/content/[topic]/*.mdx` frontmatter
   - **Missing imports**: Check component imports in page files
   - **Vite build errors**: Check console for specific module issues

3. Local reproduction:
   ```bash
   pnpm build        # Run build locally to see full errors
   ```

### Search Issues

**Search not working in production?**
- Fuse.js builds index client-side from `getAllLessons()`
- Verify all MDX files have proper exports
- Check browser console for import errors
- Test locally: `pnpm build && pnpm preview` → press Cmd+K

### Routing Issues

**Page not loading correctly?**
- Verify URL matches route definition in `src/app.tsx`
- Check React Router wildcard routes (`:topic/*` must come after specific routes)
- Vercel rewrite may not apply locally (test with `pnpm preview`)

## Monitoring

### Build Metrics

- **Build time**: Tracked in Vercel dashboard
- **Bundle size**: Use `npm bundle-buddy` to analyze
- **Performance**: Run Lighthouse audit after deployment

### Runtime Errors

- **Browser console**: Check for JavaScript errors in dev tools
- **Network tab**: Verify assets load correctly
- **Vercel Analytics**: Monitor Core Web Vitals

### Search Indexing

- Verify sitemap: `https://math-for-se.vercel.app/sitemap.xml`
- Check coverage: Google Search Console → Coverage tab
- Monitor crawl errors in Google Search Console

## Deployment Checklist

Before pushing to main:

- [ ] Local build succeeds (`pnpm build`)
- [ ] No TypeScript errors (`tsc -b`)
- [ ] New content has proper frontmatter (title, description, etc.)
- [ ] New routes added to `src/routes/index.ts`
- [ ] Search terms can find new content (test with `pnpm preview`)
- [ ] Links between pages work correctly
- [ ] No broken imports or console errors
- [ ] Lighthouse score acceptable (>80 performance)

## Emergency Procedures

### Immediate Rollback

If production is broken:

1. Go to Vercel dashboard
2. Find last good deployment
3. Click "Promote to Production"

### Force Rebuild

Force Vercel to rebuild (useful if external resource changed):

```bash
# In Vercel dashboard: Deployments tab
# Click "..." menu on any deployment → "Redeploy"
```

### Clear Cache

Vercel edge cache is automatic. If stale content detected:

1. Redeploy to invalidate cache
2. Or wait up to 24 hours for natural expiration

---

**Last Updated**: April 17, 2026
**Deployment Platform**: Vercel
**Framework**: React 18 + Vite 5
**Build Tool**: pnpm + TypeScript + Vite
**Site**: https://math-for-se.vercel.app
