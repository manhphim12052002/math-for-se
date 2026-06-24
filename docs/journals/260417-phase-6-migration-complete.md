# Astro→React+Vite Migration Complete (Phase 6: Polish & Deployment)

**Date**: 2026-04-17 02:35
**Severity**: Low
**Component**: Build system, deployment config, Astro removal
**Status**: Resolved

## What Happened

Completed Phase 6 (final phase) of the 6-phase Astro→React+Vite SPA migration. Deleted the last Astro artifacts, configured Vercel for SPA routing, fixed dark mode math rendering, generated a production sitemap, and verified `pnpm build` succeeds with zero errors. Migration is 100% complete.

## The Brutal Truth

This doesn't feel like "Polish & Deployment" — it feels like cleanup. The real work was phases 1-5 (content loading, routing, search, styling). Phase 6 was the boring but essential stuff: making sure the site works in production and old Astro cruft doesn't resurface. It's unglamorous, but shipping without it is how bugs land in prod.

## Technical Details

**Build artifacts removed:**
- Deleted `astro.config.mjs` and `.astro/` directory (Astro runtime cache)
- Removed Astro framework references from `vercel.json`
- Updated `tsconfig.json` and `src/env.d.ts` to pure Vite client types (dropped `astro/client`)

**Deployment config (`vercel.json`):**
```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }],
  "headers": [
    {
      "source": "/assets/*",
      "headers": [{ "key": "Cache-Control", "value": "public, max-age=31536000, immutable" }]
    }
  ]
}
```
SPA rewrite forces all unmatched routes to `/index.html` (React Router catches them client-side).

**Dark mode KaTeX fix (`globals.css`):**
Added `.dark .katex { color: inherit }` to fix white-on-white math formulas in dark mode.

**Sitemap generation:**
Created `scripts/generate-sitemap.ts` — runs at `prebuild` step, generates 48-URL sitemap using Node built-ins (no external libs), outputs to `public/sitemap.xml`.

**Build result:** `pnpm build` succeeds, zero errors, full dist output, sitemap valid.

## What Worked

- Deleting Astro footprint was surgical — no runtime breakage
- SPA rewrite rule is simple and correct (one line, tested via navigation)
- Prebuild script pattern is clean and reproducible

## Root Cause Analysis

Why was Phase 6 needed at all? Because finishing a migration means *removing the old system*, not coexisting with it. Astro config lingering in the repo = technical debt + confusion for next dev. Vercel without SPA rules = 404s on client routes. No sitemap = SEO penalty. These are invisible until they fail in production.

## Lessons Learned

1. **Migration doesn't end when new system works — it ends when old system is gone.** Leaving Astro config feels "safe" but wastes cognitive load.
2. **SPA routing config is environment-specific.** React Router handles it client-side, but Vercel must rewrite 404s first, or you get blank pages.
3. **Math rendering in dark mode requires explicit fix.** CSS inheritance doesn't propagate color to shadow DOM KaTeX spans — must be explicit.
4. **Prebuild scripts beat build plugins for simple file generation.** Node built-ins (fs, path) are fine for static asset generation.

## Next Steps

- Code review complete (8/10, no critical issues)
- Branch `kai/refactor/astro-to-react-vite` ready for final PR and merge
- Update `docs/project-roadmap.md` to mark migration 100% complete
- Monitor production for 404s or dark mode math rendering issues post-deploy

---

**Files changed:** vercel.json, tailwind.config.mjs, globals.css, tsconfig.json, src/env.d.ts, package.json (added tsx), scripts/generate-sitemap.ts (new). **Deleted:** astro.config.mjs, .astro/ directory, src/pages/*, src/layouts/*.astro, src/content/config.ts.

**Migration summary:** 40+ MDX lessons in React, full client-side routing (React Router v7), runtime content search (Fuse.js), dark mode with math rendering, responsive sidebar, production-ready build, deployed to Vercel SPA. Astro completely removed. Ready to merge to main.
