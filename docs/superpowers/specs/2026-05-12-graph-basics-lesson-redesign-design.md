# Graph Basics Lesson Redesign — Design Spec

**Date:** 2026-05-12
**Lesson:** `src/content/discrete-math/graph-theory/01-graphs-basics.mdx`
**Status:** Approved, ready for implementation plan

## Problem

The current lesson is informational ("here are facts about graphs"), not operational. A mid-level SWE already vaguely knows what a graph is; the page gives them no new verbs. Specific failures:

- The hook (git/npm/DNS/React) is namedropped once on line 20–22 and never returned to. The remaining 90 lines use abstract A/B/C/D nodes.
- Five key terms (degree, path, cycle, connected, DAG) are defined in a bullet list with no graph nearby to point at.
- Adjacency list and adjacency matrix appear as two static code blocks. The hardest mental jump in the lesson — mapping the same graph across three encodings — gets zero visual help.
- The trade-off table (`O(V+E)` vs `O(V²)`) is presented as a fact to memorize, after the reader has lost momentum.
- The three force-directed graphs added recently (one per type) are cosmetic; the drag-to-move interaction teaches nothing prose cannot.
- Practice section has three trivial questions about a 4-edge graph, answerable from the figure above.

## Goal

Redesign the lesson so every concept lands as a label on something the learner has already touched. Move from *"read text, glance at picture"* to *"manipulate something, prose annotates what you discover."*

**Audience:** Mid-level SWEs (per `docs/project-overview-pdr.md`), preparing for interviews or shoring up CS fundamentals.

**Core thesis (from the PDR):** Visual, interactive explanations reduce cognitive load and accelerate understanding.

## Framing

**Build-first, anchored in npm.** The lesson opens with a tiny pre-seeded npm dependency graph (`your-app → react`). The learner extends it. Every subsequent concept is introduced as a label on the graph they just built.

**One shared graph G threads through all 6 graph-using sections.** Same state, different widgets reading/writing it.

## Lesson structure (7 sections)

| # | Section | Graph role | Widget | Prose role |
|---|---|---|---|---|
| 1 | Why your tools are graphs | — | none | Concrete examples (git, npm, DNS); promise the rest |
| 2 | Build it: npm in 30 seconds | seed → extend | `<GraphCanvas mode="build" />` | "Add `lodash`. Make `react` depend on `scheduler`." |
| 3 | Name what you made | same G | `<GraphCanvas mode="inspect" />` | Defines vertex/edge/degree/path/cycle as labels on what they see on hover |
| 4 | Three flavors of edges | same G + flavor | `<GraphFlavorToggle />` + `<GraphCanvas />` | Each toggle changes the rendering; prose asks "does this make sense for npm?" DAG lands here |
| 5 | How the computer stores it | same G | `<RepresentationTriple />` (graph + adj list + adj matrix, linked selection) | Click an edge anywhere → highlights in all three views |
| 6 | Sparse vs dense | same G + density | `<DensitySlider />` | Slider 0→1 synthesizes edges; matrix from §5 fills; space readout makes O(V²) visceral |
| 7 | Check yourself | same G | `<GraphCanvas mode="display" />` + `<GraphQuiz />` | 3–4 questions referring to the *learner's actual graph* |

**Common mistakes** move from a list-at-the-end to **inline callouts** at the section where they apply (§4: directed/undirected confusion; §5: off-by-one).

**Prose length budget:** ~300 words total (current: ~400). Widgets carry concepts that previously needed 50–80 words of explanation.

## Architecture

### State: module-level store, no Provider

Flat module store using React 18's `useSyncExternalStore`. Lives outside the React tree so MDX (which can't easily host a Provider wrapping all children) just imports a hook.

```ts
type Flavor = 'undirected' | 'directed' | 'weighted';
interface Node { id: string; label: string; }
interface Edge { source: string; target: string; weight?: number; }
interface Selection { edge?: [string, string]; node?: string; }
interface GraphState {
  nodes: Node[];
  edges: Edge[];
  flavor: Flavor;
  selection: Selection;
}
```

**Actions:** `addNode`, `removeNode` (cascades incident edges), `addEdge`, `removeEdge`, `setFlavor`, `setSelection`, `setDensity(0..1)` (deterministic edge synthesis), `resetToSeed(seed)`.

**Reset semantics:** `<GraphLessonInit seed={...} />` is an invisible component placed at the top of the MDX. Its `useEffect` calls `resetToSeed` on mount. React Router navigation away from the lesson remounts the MDX module, naturally re-seeding next visit.

### Components

All new code lives in **`src/components/lessons/graph-basics/`** (new directory; keeps lesson-specific widgets separate from the reusable `src/components/visualizations/`).

| File | Lines (est.) | Purpose |
|---|---|---|
| `graph-store.ts` | ~80 | Module store + actions |
| `graph-lesson-init.tsx` | ~20 | Invisible component, seeds store on mount |
| `graph-canvas.tsx` | ~180 | d3 force renderer with 3 modes: `build` / `inspect` / `display` |
| `graph-canvas-renderer.ts` | (if needed) | Extracted d3 setup if `graph-canvas` exceeds 200 lines |
| `graph-flavor-toggle.tsx` | ~40 | 3 buttons; updates `flavor`; 1-line description per flavor |
| `representation-triple.tsx` | ~60 | Layout: graph + list + matrix side-by-side; linked selection |
| `adj-list-view.tsx` | ~50 | Adjacency list pane; click row → `setSelection` |
| `adj-matrix-view.tsx` | ~70 | Adjacency matrix pane; click cell → `setSelection`. Cell rendering: blank/filled for undirected & directed (binary), weight-value with intensity shading for weighted |
| `density-slider.tsx` | ~90 | Slider 0→1; deterministic edge synthesis; space readout |
| `graph-quiz.tsx` | ~60 | Wraps a question; computes answer from store; reveals on click |
| `index.ts` | ~10 | Barrel export |

Every file stays under the project's 200-line ceiling (`CLAUDE.md` → Modularization). `force-directed-graph.tsx` is left untouched — used by 5 other lessons.

### Canvas modes

- **`build`** — click empty space adds a node (auto-labeled or via prompt for npm-style names); drag node-to-node creates an edge; double-click node deletes it (with incident edges).
- **`inspect`** — read-only; hover node highlights incident edges and shows `deg(node)=N` + neighbor list in a tooltip.
- **`display`** — read-only, no interaction except node drag for repositioning. Used in §7.

### Data flow

```
       ┌─────────────────────────────────────────┐
       │   graph-store.ts (module-level store)   │
       │   { nodes, edges, flavor, selection }   │
       └────────────────┬────────────────────────┘
                        │ useSyncExternalStore
     ┌──────────────────┼──────────────────────────────┐
     ▼                  ▼                              ▼
GraphCanvas       RepresentationTriple           DensitySlider
(write: build      (read all; write selection      (write: edges
 adds nodes/        on click in any pane;           via setDensity)
 edges)             re-renders 3 views in sync)
```

User actions → store mutation → all subscribed components re-render. d3 inside `graph-canvas` reconciles via a diffing pass in `useEffect`.

## Edge cases

- **Duplicate edge added** → idempotent, ignored.
- **Self-loop attempted** → ignored (out of scope for this lesson).
- **Node deleted** → cascades to its incident edges; if it was in the current selection, selection clears.
- **Empty graph** in inspect/display sections → renders a placeholder ("build something first") instead of breaking layout.
- **Flavor toggled to `weighted` with no weights** → all edges get weight 1; user can click an edge to edit weight.
- **Density slider at 1.0** → complete graph on N nodes; matrix shows V² ones; space readout maxes.
- **Selection refers to deleted edge** → cleared automatically on next render.
- **Mobile (<768px)** → triple-view stacks vertically (graph → list → matrix); matrix horizontally scrollable if V > 5. Build mode: tap empty = add node, tap-drag node-to-node = edge.

## Non-goals (YAGNI)

- Saving graphs (no localStorage persistence — lesson is meant to be re-walkable)
- Sharing graphs (no URL state)
- Animations beyond d3's existing force simulation
- Algorithms running on the graph (BFS/DFS/Dijkstra are lessons 02 and 03)
- Self-loops or multi-edges
- Full keyboard graph construction (tab order + ARIA on toggles/sliders/buttons IS in scope; keyboard *editing* of the canvas is not)

## Risks & mitigations

| Risk | Mitigation |
|---|---|
| d3 force sim wobbles after every edit | Lower `alpha` on edits; freeze simulation after settling, restart only on structural change |
| Module store leaks across SPA route changes | `graph-lesson-init`'s `useEffect` resets unconditionally on mount |
| Triple-view mobile layout breaks | Stack vertically below `md`; matrix horizontally scrollable if V > 5 |
| Prose redundant once widgets carry concepts | Editorial pass after phase G; cut anything the viz already conveys |
| `remark-gfm` (already installed) breaks an unrelated lesson | Build-wide check after the rewrite; `remark-gfm` is additive (supports a superset of CommonMark tables/strikethrough/autolinks) — low risk |

## Testing

- **Unit tests** for `graph-store.ts`: `addNode`, `removeNode` cascades incident edges, `setDensity` determinism, `resetToSeed`. Vitest.
- **Component tests** (Testing Library): `<GraphFlavorToggle />` renders 3 buttons and writes flavor; `<RepresentationTriple />` highlights matrix cell when adj-list row is clicked; `<GraphQuiz />` computes degree correctly from current store state.
- **Smoke test** for `<GraphCanvas mode="build" />`: mount, assert SVG renders, simulate add-node action via store, assert circle count increments.
- **Manual browser walkthrough** of the rewritten MDX across desktop + mobile breakpoints (phase H).
- **No d3-internals testing** — treat force simulation as a black box; assert outputs (DOM/store state), not tick-by-tick positions.

## Migration plan (single PR, phased)

| Phase | Deliverable | Verifiable independently? |
|---|---|---|
| A | `graph-store.ts` + unit tests | Yes (pure logic) |
| B | `graph-canvas.tsx` build mode + smoke test | Yes (temp-mount in existing MDX) |
| C | Flavor toggle + inspect/display modes | Yes |
| D | `representation-triple.tsx` + sub-views | Yes |
| E | `density-slider.tsx` + space readout | Yes |
| F | `graph-quiz.tsx` | Yes |
| G | Rewrite `01-graphs-basics.mdx` with new 7-section structure | Yes (browser walkthrough) |
| H | Mobile + cross-lesson smoke (verify other lessons still build) | Yes |

The 3 stopgap `ForceDirectedGraph` instances added earlier in this lesson are **fully replaced** in phase G. The earlier `remark-gfm` install stays — used by the trade-off summary table in §6.

## File changes summary

**Created:**
- `src/components/lessons/graph-basics/` (10 files listed above)
- `docs/superpowers/specs/2026-05-12-graph-basics-lesson-redesign-design.md` (this file)

**Modified:**
- `src/content/discrete-math/graph-theory/01-graphs-basics.mdx` (full rewrite)

**Untouched:**
- `src/components/visualizations/d3/force-directed-graph.tsx` (used by 5 other lessons)
- `vite.config.ts` / `vite.config.js` (`remark-gfm` already wired in)

## Unresolved questions

- **d3 reconciliation strategy** — on every store mutation, fully recompute the force simulation from scratch, or diff and update incrementally? Decision deferred to phase B; benchmark with N=10 nodes first. If reset-from-scratch is <50ms, prefer it for simplicity.
- **Quiz answer phrasing** — should the quiz computed-answer be revealed verbatim ("`deg(your-app) = 2`") or as a natural sentence? Defer to phase F editorial pass.
- **Node-add UX in build mode** — prompt for label, or auto-generate (`pkg-1`, `pkg-2`, ...)? Recommend prompt with a default ("`new-pkg`") to keep the npm narrative honest; revisit if friction observed during phase H walkthrough.
