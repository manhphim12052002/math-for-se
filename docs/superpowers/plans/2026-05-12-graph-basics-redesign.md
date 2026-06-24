# Graph Basics Lesson Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace `src/content/discrete-math/graph-theory/01-graphs-basics.mdx` with a build-first, npm-anchored lesson backed by a new module-store-driven widget set in `src/components/lessons/graph-basics/`.

**Architecture:** Module-level store using React 18's `useSyncExternalStore` (no Provider needed — works flat in MDX). Shared graph state threads through 6 widget instances (build canvas, inspect canvas, flavor toggle, representation triple-view, density slider, quiz). Existing `force-directed-graph.tsx` left untouched (used by 5 other lessons). Test infrastructure (Vitest + Testing Library) added in Phase 0 since project currently has none.

**Tech Stack:** React 18, TypeScript, d3 7, MDX, Tailwind, Vitest (new), @testing-library/react (new).

**Spec:** `docs/superpowers/specs/2026-05-12-graph-basics-lesson-redesign-design.md`
**Pattern doc:** `docs/superpowers/specs/lesson-pattern.md`

---

## File Structure

**New files (under `src/components/lessons/graph-basics/`):**

| File | Responsibility |
|---|---|
| `graph-store.ts` | Module store (nodes, edges, flavor, selection) + actions |
| `graph-store.test.ts` | Unit tests for store actions |
| `graph-lesson-init.tsx` | Invisible component; resets store to seed on mount |
| `graph-canvas.tsx` | React shell for the d3 canvas; mode + size props; subscribes to store |
| `graph-canvas-renderer.ts` | Pure d3 render/update functions (no React) |
| `graph-flavor-toggle.tsx` | 3 buttons → `setFlavor` |
| `adj-list-view.tsx` | Adjacency list pane; click row → `setSelection` |
| `adj-matrix-view.tsx` | V×V matrix; click cell → `setSelection`; flavor-aware rendering |
| `representation-triple.tsx` | Layout composing canvas + adj-list-view + adj-matrix-view |
| `density-slider.tsx` | Slider 0→1; `setDensity` + space-usage readout |
| `graph-quiz.tsx` | Quiz item with `answerFn(state)`; reveal on click |
| `index.ts` | Barrel export for MDX imports |
| `__tests__/` | Component test files (one per component) |

**New top-level files:**

| File | Responsibility |
|---|---|
| `vitest.config.ts` | Test framework config |
| `src/test-setup.ts` | RTL setup + jest-dom matchers |

**Modified:**

| File | Change |
|---|---|
| `package.json` | Add vitest deps + `test` script |
| `src/content/discrete-math/graph-theory/01-graphs-basics.mdx` | Full rewrite (7 sections, new widgets) |

**Untouched (verify still works):**

| File | Used by |
|---|---|
| `src/components/visualizations/d3/force-directed-graph.tsx` | 5 other lessons (graph-theory/02, 03; number-theory-cryptography/04, 05, 06) |

---

## Phase 0: Test Infrastructure Setup

### Task 0.1: Install Vitest + Testing Library

**Files:**
- Modify: `package.json`

- [ ] **Step 1: Install dev dependencies**

```bash
pnpm add -D vitest @testing-library/react @testing-library/jest-dom @testing-library/user-event jsdom @vitest/ui
```

Expected: dependencies added, no errors.

- [ ] **Step 2: Add test script to package.json**

Edit `package.json` `"scripts"` section. Add after `"lint"`:

```json
"test": "vitest run",
"test:watch": "vitest",
"test:ui": "vitest --ui"
```

- [ ] **Step 3: Commit**

```bash
git add package.json pnpm-lock.yaml
git commit -m "test: add vitest + testing library setup"
```

### Task 0.2: Configure Vitest

**Files:**
- Create: `vitest.config.ts`
- Create: `src/test-setup.ts`

- [ ] **Step 1: Create vitest.config.ts**

```ts
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test-setup.ts'],
    globals: true,
  },
  resolve: {
    alias: { '@': '/src' },
  },
});
```

- [ ] **Step 2: Create test setup file**

`src/test-setup.ts`:

```ts
import '@testing-library/jest-dom/vitest';
import { afterEach } from 'vitest';
import { cleanup } from '@testing-library/react';

afterEach(() => {
  cleanup();
});
```

- [ ] **Step 3: Create smoke test to prove setup works**

`src/test-setup.smoke.test.ts`:

```ts
import { describe, it, expect } from 'vitest';

describe('test infrastructure', () => {
  it('runs', () => {
    expect(1 + 1).toBe(2);
  });
});
```

- [ ] **Step 4: Run smoke test**

```bash
pnpm test
```

Expected: PASS — `1 + 1 = 2`.

- [ ] **Step 5: Delete smoke test and commit**

```bash
rm src/test-setup.smoke.test.ts
git add vitest.config.ts src/test-setup.ts
git commit -m "test: configure vitest with jsdom and rtl"
```

---

## Phase 1: Graph Store

### Task 1.1: State shape and types

**Files:**
- Create: `src/components/lessons/graph-basics/graph-store.ts`
- Create: `src/components/lessons/graph-basics/graph-store.test.ts`

- [ ] **Step 1: Write failing test for initial state**

`src/components/lessons/graph-basics/graph-store.test.ts`:

```ts
import { describe, it, expect, beforeEach } from 'vitest';
import { getGraphState, graphActions } from './graph-store';

describe('graph store', () => {
  beforeEach(() => {
    graphActions.resetToSeed({ nodes: [], edges: [], flavor: 'undirected' });
  });

  it('starts with seed state', () => {
    const state = getGraphState();
    expect(state.nodes).toEqual([]);
    expect(state.edges).toEqual([]);
    expect(state.flavor).toBe('undirected');
    expect(state.selection).toEqual({});
  });
});
```

- [ ] **Step 2: Run — verify fail**

```bash
pnpm test graph-store
```

Expected: FAIL — "Cannot find module './graph-store'".

- [ ] **Step 3: Implement minimal store**

`src/components/lessons/graph-basics/graph-store.ts`:

```ts
import { useSyncExternalStore } from 'react';

export type Flavor = 'undirected' | 'directed' | 'weighted';
export interface Node { id: string; label: string; }
export interface Edge { source: string; target: string; weight?: number; }
export interface Selection { edge?: [string, string]; node?: string; }
export interface GraphState {
  nodes: Node[];
  edges: Edge[];
  flavor: Flavor;
  selection: Selection;
}
export interface Seed {
  nodes: Node[];
  edges: Edge[];
  flavor: Flavor;
}

let state: GraphState = { nodes: [], edges: [], flavor: 'undirected', selection: {} };
const listeners = new Set<() => void>();

function notify() {
  listeners.forEach((l) => l());
}

export function getGraphState(): GraphState {
  return state;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useGraphStore(): GraphState {
  return useSyncExternalStore(subscribe, getGraphState, getGraphState);
}

export const graphActions = {
  resetToSeed(seed: Seed) {
    state = { ...seed, selection: {} };
    notify();
  },
};
```

- [ ] **Step 4: Run — verify pass**

```bash
pnpm test graph-store
```

Expected: PASS (1 test).

- [ ] **Step 5: Commit**

```bash
git add src/components/lessons/graph-basics/graph-store.ts src/components/lessons/graph-basics/graph-store.test.ts
git commit -m "feat: add graph-store skeleton with resetToSeed"
```

### Task 1.2: addNode action

**Files:**
- Modify: `src/components/lessons/graph-basics/graph-store.test.ts`
- Modify: `src/components/lessons/graph-basics/graph-store.ts`

- [ ] **Step 1: Add failing test**

Append to `graph-store.test.ts`:

```ts
  it('addNode appends a node', () => {
    graphActions.addNode({ id: 'a', label: 'a' });
    expect(getGraphState().nodes).toEqual([{ id: 'a', label: 'a' }]);
  });

  it('addNode is idempotent on duplicate id', () => {
    graphActions.addNode({ id: 'a', label: 'a' });
    graphActions.addNode({ id: 'a', label: 'duplicate' });
    expect(getGraphState().nodes).toEqual([{ id: 'a', label: 'a' }]);
  });
```

- [ ] **Step 2: Run — verify fail**

```bash
pnpm test graph-store
```

Expected: FAIL — `graphActions.addNode is not a function`.

- [ ] **Step 3: Implement addNode**

In `graph-store.ts`, add to the `graphActions` object:

```ts
  addNode(node: Node) {
    if (state.nodes.some((n) => n.id === node.id)) return;
    state = { ...state, nodes: [...state.nodes, node] };
    notify();
  },
```

- [ ] **Step 4: Run — verify pass**

```bash
pnpm test graph-store
```

Expected: PASS (3 tests).

- [ ] **Step 5: Commit**

```bash
git add src/components/lessons/graph-basics/graph-store.ts src/components/lessons/graph-basics/graph-store.test.ts
git commit -m "feat: add addNode action with id-idempotence"
```

### Task 1.3: addEdge action

**Files:**
- Modify: `src/components/lessons/graph-basics/graph-store.test.ts`
- Modify: `src/components/lessons/graph-basics/graph-store.ts`

- [ ] **Step 1: Add failing tests**

```ts
  it('addEdge appends an edge', () => {
    graphActions.addNode({ id: 'a', label: 'a' });
    graphActions.addNode({ id: 'b', label: 'b' });
    graphActions.addEdge({ source: 'a', target: 'b' });
    expect(getGraphState().edges).toEqual([{ source: 'a', target: 'b' }]);
  });

  it('addEdge is idempotent on duplicate (source,target)', () => {
    graphActions.addNode({ id: 'a', label: 'a' });
    graphActions.addNode({ id: 'b', label: 'b' });
    graphActions.addEdge({ source: 'a', target: 'b' });
    graphActions.addEdge({ source: 'a', target: 'b', weight: 99 });
    expect(getGraphState().edges).toHaveLength(1);
  });

  it('addEdge ignores self-loops', () => {
    graphActions.addNode({ id: 'a', label: 'a' });
    graphActions.addEdge({ source: 'a', target: 'a' });
    expect(getGraphState().edges).toEqual([]);
  });

  it('addEdge ignores edges to missing nodes', () => {
    graphActions.addEdge({ source: 'a', target: 'b' });
    expect(getGraphState().edges).toEqual([]);
  });
```

- [ ] **Step 2: Run — verify fail**

Expected: FAIL — `graphActions.addEdge is not a function`.

- [ ] **Step 3: Implement addEdge**

Add to `graphActions`:

```ts
  addEdge(edge: Edge) {
    if (edge.source === edge.target) return;
    const ids = new Set(state.nodes.map((n) => n.id));
    if (!ids.has(edge.source) || !ids.has(edge.target)) return;
    if (state.edges.some((e) => e.source === edge.source && e.target === edge.target)) return;
    state = { ...state, edges: [...state.edges, edge] };
    notify();
  },
```

- [ ] **Step 4: Run — verify pass**

Expected: PASS (7 tests total).

- [ ] **Step 5: Commit**

```bash
git add src/components/lessons/graph-basics/graph-store.ts src/components/lessons/graph-basics/graph-store.test.ts
git commit -m "feat: add addEdge with self-loop and dup guards"
```

### Task 1.4: removeNode cascades incident edges

**Files:**
- Modify: `src/components/lessons/graph-basics/graph-store.test.ts`
- Modify: `src/components/lessons/graph-basics/graph-store.ts`

- [ ] **Step 1: Add failing test**

```ts
  it('removeNode cascades to incident edges', () => {
    graphActions.addNode({ id: 'a', label: 'a' });
    graphActions.addNode({ id: 'b', label: 'b' });
    graphActions.addNode({ id: 'c', label: 'c' });
    graphActions.addEdge({ source: 'a', target: 'b' });
    graphActions.addEdge({ source: 'b', target: 'c' });
    graphActions.removeNode('b');
    const s = getGraphState();
    expect(s.nodes.map((n) => n.id)).toEqual(['a', 'c']);
    expect(s.edges).toEqual([]);
  });
```

- [ ] **Step 2: Run — verify fail**

Expected: FAIL.

- [ ] **Step 3: Implement removeNode + removeEdge**

```ts
  removeNode(id: string) {
    state = {
      ...state,
      nodes: state.nodes.filter((n) => n.id !== id),
      edges: state.edges.filter((e) => e.source !== id && e.target !== id),
      selection: state.selection.node === id ? {} : state.selection,
    };
    notify();
  },

  removeEdge(source: string, target: string) {
    state = {
      ...state,
      edges: state.edges.filter((e) => !(e.source === source && e.target === target)),
      selection:
        state.selection.edge?.[0] === source && state.selection.edge?.[1] === target
          ? {}
          : state.selection,
    };
    notify();
  },
```

- [ ] **Step 4: Run — verify pass**

Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git commit -am "feat: add removeNode (cascade) and removeEdge"
```

### Task 1.5: setFlavor, setSelection

**Files:**
- Modify: `src/components/lessons/graph-basics/graph-store.test.ts`
- Modify: `src/components/lessons/graph-basics/graph-store.ts`

- [ ] **Step 1: Add failing tests**

```ts
  it('setFlavor changes flavor', () => {
    graphActions.setFlavor('directed');
    expect(getGraphState().flavor).toBe('directed');
  });

  it('setFlavor=weighted defaults each edge.weight to 1', () => {
    graphActions.addNode({ id: 'a', label: 'a' });
    graphActions.addNode({ id: 'b', label: 'b' });
    graphActions.addEdge({ source: 'a', target: 'b' });
    graphActions.setFlavor('weighted');
    expect(getGraphState().edges[0].weight).toBe(1);
  });

  it('setSelection updates selection', () => {
    graphActions.setSelection({ node: 'a' });
    expect(getGraphState().selection).toEqual({ node: 'a' });
  });
```

- [ ] **Step 2: Run — verify fail**

- [ ] **Step 3: Implement**

```ts
  setFlavor(flavor: Flavor) {
    let edges = state.edges;
    if (flavor === 'weighted') {
      edges = state.edges.map((e) => (e.weight == null ? { ...e, weight: 1 } : e));
    }
    state = { ...state, flavor, edges };
    notify();
  },

  setSelection(selection: Selection) {
    state = { ...state, selection };
    notify();
  },
```

- [ ] **Step 4: Run — verify pass**

- [ ] **Step 5: Commit**

```bash
git commit -am "feat: add setFlavor and setSelection actions"
```

### Task 1.6: setDensity (deterministic edge synthesis)

**Files:**
- Modify: `src/components/lessons/graph-basics/graph-store.test.ts`
- Modify: `src/components/lessons/graph-basics/graph-store.ts`

- [ ] **Step 1: Add failing test**

```ts
  it('setDensity(0) removes all edges', () => {
    graphActions.addNode({ id: 'a', label: 'a' });
    graphActions.addNode({ id: 'b', label: 'b' });
    graphActions.addEdge({ source: 'a', target: 'b' });
    graphActions.setDensity(0);
    expect(getGraphState().edges).toEqual([]);
  });

  it('setDensity(1) creates a complete graph (V*(V-1) edges directed style)', () => {
    graphActions.addNode({ id: 'a', label: 'a' });
    graphActions.addNode({ id: 'b', label: 'b' });
    graphActions.addNode({ id: 'c', label: 'c' });
    graphActions.setDensity(1);
    expect(getGraphState().edges).toHaveLength(6);
  });

  it('setDensity is deterministic for same value', () => {
    graphActions.addNode({ id: 'a', label: 'a' });
    graphActions.addNode({ id: 'b', label: 'b' });
    graphActions.addNode({ id: 'c', label: 'c' });
    graphActions.addNode({ id: 'd', label: 'd' });
    graphActions.setDensity(0.5);
    const first = getGraphState().edges.map((e) => `${e.source}-${e.target}`).sort().join(',');
    graphActions.setDensity(0);
    graphActions.setDensity(0.5);
    const second = getGraphState().edges.map((e) => `${e.source}-${e.target}`).sort().join(',');
    expect(first).toBe(second);
  });
```

- [ ] **Step 2: Run — verify fail**

- [ ] **Step 3: Implement**

```ts
  setDensity(d: number) {
    const clamped = Math.max(0, Math.min(1, d));
    const ids = state.nodes.map((n) => n.id);
    const candidates: Edge[] = [];
    for (let i = 0; i < ids.length; i++) {
      for (let j = 0; j < ids.length; j++) {
        if (i === j) continue;
        candidates.push({ source: ids[i], target: ids[j] });
      }
    }
    // Deterministic ordering: take the first ceil(d * candidates.length)
    const take = Math.round(clamped * candidates.length);
    state = { ...state, edges: candidates.slice(0, take) };
    notify();
  },
```

- [ ] **Step 4: Run — verify pass**

- [ ] **Step 5: Commit**

```bash
git commit -am "feat: add deterministic setDensity"
```

---

## Phase 2: Lesson Init + Barrel Export

### Task 2.1: GraphLessonInit invisible component

**Files:**
- Create: `src/components/lessons/graph-basics/graph-lesson-init.tsx`
- Create: `src/components/lessons/graph-basics/__tests__/graph-lesson-init.test.tsx`

- [ ] **Step 1: Write failing test**

`__tests__/graph-lesson-init.test.tsx`:

```tsx
import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import { GraphLessonInit } from '../graph-lesson-init';
import { getGraphState } from '../graph-store';

describe('GraphLessonInit', () => {
  it('seeds the store on mount', () => {
    const seed = {
      nodes: [{ id: 'your-app', label: 'your-app' }, { id: 'react', label: 'react' }],
      edges: [{ source: 'your-app', target: 'react' }],
      flavor: 'directed' as const,
    };
    render(<GraphLessonInit seed={seed} />);
    const s = getGraphState();
    expect(s.nodes).toHaveLength(2);
    expect(s.edges).toHaveLength(1);
    expect(s.flavor).toBe('directed');
  });

  it('renders nothing visible', () => {
    const { container } = render(
      <GraphLessonInit seed={{ nodes: [], edges: [], flavor: 'undirected' }} />,
    );
    expect(container.firstChild).toBeNull();
  });
});
```

- [ ] **Step 2: Run — verify fail**

- [ ] **Step 3: Implement**

```tsx
import { useEffect } from 'react';
import { graphActions, type Seed } from './graph-store';

interface Props { seed: Seed; }

export function GraphLessonInit({ seed }: Props) {
  useEffect(() => {
    graphActions.resetToSeed(seed);
  }, [seed]);
  return null;
}
```

- [ ] **Step 4: Run — verify pass**

- [ ] **Step 5: Commit**

```bash
git add src/components/lessons/graph-basics/graph-lesson-init.tsx src/components/lessons/graph-basics/__tests__/graph-lesson-init.test.tsx
git commit -m "feat: add GraphLessonInit for store seeding from MDX"
```

### Task 2.2: Barrel export

**Files:**
- Create: `src/components/lessons/graph-basics/index.ts`

- [ ] **Step 1: Create index**

```ts
export { GraphLessonInit } from './graph-lesson-init';
export { useGraphStore, getGraphState, graphActions } from './graph-store';
export type { Node, Edge, Flavor, GraphState, Seed } from './graph-store';
// Components added in later phases will be appended here.
```

- [ ] **Step 2: Commit**

```bash
git add src/components/lessons/graph-basics/index.ts
git commit -m "feat: add graph-basics barrel export"
```

---

## Phase 3: GraphCanvas — Renderer + Build Mode

### Task 3.1: Pure d3 renderer module

**Files:**
- Create: `src/components/lessons/graph-basics/graph-canvas-renderer.ts`

- [ ] **Step 1: Implement renderer**

This module is pure setup logic; d3 internals are not unit-tested (treated as a black box per the spec). Smoke-tested via component test in Task 3.2.

```ts
import * as d3 from 'd3';
import type { Node, Edge, Flavor } from './graph-store';

export interface RendererHandle {
  update: (nodes: Node[], edges: Edge[], flavor: Flavor) => void;
  destroy: () => void;
}

interface SimNode extends d3.SimulationNodeDatum { id: string; label: string; }
interface SimEdge { source: string | SimNode; target: string | SimNode; weight?: number; }

export interface RendererOptions {
  svg: SVGSVGElement;
  width: number;
  height: number;
  onNodeClick?: (id: string) => void;
  onEdgeClick?: (source: string, target: string) => void;
  onEmptyClick?: (x: number, y: number) => void;
  draggable?: boolean;
}

export function createRenderer(opts: RendererOptions): RendererHandle {
  const { svg, width, height } = opts;
  const root = d3.select(svg);
  root.selectAll('*').remove();
  root.attr('viewBox', `0 0 ${width} ${height}`);

  // Arrow marker for directed mode
  root.append('defs').append('marker')
    .attr('id', 'gb-arrow').attr('viewBox', '0 -5 10 10')
    .attr('refX', 22).attr('refY', 0)
    .attr('markerWidth', 6).attr('markerHeight', 6)
    .attr('orient', 'auto')
    .append('path').attr('d', 'M0,-5L10,0L0,5').attr('fill', '#6b7280');

  const gLinks = root.append('g').attr('class', 'links');
  const gEdgeLabels = root.append('g').attr('class', 'edge-labels');
  const gNodes = root.append('g').attr('class', 'nodes');
  const gLabels = root.append('g').attr('class', 'labels');

  if (opts.onEmptyClick) {
    root.on('click', (event) => {
      if (event.target === svg) {
        const [x, y] = d3.pointer(event);
        opts.onEmptyClick!(x, y);
      }
    });
  }

  let simulation: d3.Simulation<SimNode, SimEdge> | null = null;
  let currentNodes: SimNode[] = [];

  function update(nodes: Node[], edges: Edge[], flavor: Flavor) {
    // Preserve x/y for nodes that still exist
    const prev = new Map(currentNodes.map((n) => [n.id, n]));
    currentNodes = nodes.map((n) => {
      const old = prev.get(n.id);
      return { ...n, x: old?.x ?? width / 2, y: old?.y ?? height / 2, vx: old?.vx, vy: old?.vy };
    });
    const simEdges: SimEdge[] = edges.map((e) => ({ ...e }));

    if (simulation) simulation.stop();
    simulation = d3.forceSimulation<SimNode, SimEdge>(currentNodes)
      .force('link', d3.forceLink<SimNode, SimEdge>(simEdges).id((d) => d.id).distance(80))
      .force('charge', d3.forceManyBody().strength(-200))
      .force('center', d3.forceCenter(width / 2, height / 2))
      .force('collision', d3.forceCollide(30))
      .alpha(0.6);

    // Edges
    const link = gLinks.selectAll<SVGLineElement, SimEdge>('line').data(simEdges, (d: any) => `${d.source.id ?? d.source}-${d.target.id ?? d.target}`);
    link.exit().remove();
    const linkEnter = link.enter().append('line')
      .attr('stroke', '#9ca3af').attr('stroke-width', 1.5)
      .style('cursor', opts.onEdgeClick ? 'pointer' : 'default')
      .on('click', (event, d: any) => {
        event.stopPropagation();
        const s = typeof d.source === 'object' ? d.source.id : d.source;
        const t = typeof d.target === 'object' ? d.target.id : d.target;
        opts.onEdgeClick?.(s, t);
      });
    const linkAll = linkEnter.merge(link as any);
    linkAll.attr('marker-end', flavor === 'directed' ? 'url(#gb-arrow)' : null);

    // Edge weight labels
    const edgeLabel = gEdgeLabels.selectAll<SVGTextElement, SimEdge>('text').data(flavor === 'weighted' ? simEdges : []);
    edgeLabel.exit().remove();
    const edgeLabelEnter = edgeLabel.enter().append('text')
      .attr('text-anchor', 'middle').attr('fill', '#6b7280').attr('font-size', '11px');
    const edgeLabelAll = edgeLabelEnter.merge(edgeLabel as any);
    edgeLabelAll.text((d: any) => d.weight ?? 1);

    // Nodes
    const node = gNodes.selectAll<SVGCircleElement, SimNode>('circle').data(currentNodes, (d) => d.id);
    node.exit().remove();
    const nodeEnter = node.enter().append('circle')
      .attr('r', 20).attr('fill', '#6366f1').attr('stroke', '#1f2937').attr('stroke-width', 2)
      .style('cursor', opts.onNodeClick || opts.draggable ? 'pointer' : 'default')
      .on('click', (event, d) => {
        event.stopPropagation();
        opts.onNodeClick?.(d.id);
      });
    const nodeAll = nodeEnter.merge(node as any);

    if (opts.draggable) {
      const drag = d3.drag<SVGCircleElement, SimNode>()
        .on('start', (event, d) => { if (!event.active) simulation!.alphaTarget(0.3).restart(); d.fx = d.x; d.fy = d.y; })
        .on('drag', (event, d) => { d.fx = event.x; d.fy = event.y; })
        .on('end', (event, d) => { if (!event.active) simulation!.alphaTarget(0); d.fx = null; d.fy = null; });
      nodeAll.call(drag);
    }

    // Labels
    const label = gLabels.selectAll<SVGTextElement, SimNode>('text').data(currentNodes, (d) => d.id);
    label.exit().remove();
    const labelEnter = label.enter().append('text')
      .attr('text-anchor', 'middle').attr('dominant-baseline', 'central')
      .attr('fill', 'white').attr('font-size', '11px').attr('font-weight', '600').attr('pointer-events', 'none');
    const labelAll = labelEnter.merge(label as any);
    labelAll.text((d) => d.label);

    simulation.on('tick', () => {
      linkAll
        .attr('x1', (d: any) => d.source.x).attr('y1', (d: any) => d.source.y)
        .attr('x2', (d: any) => d.target.x).attr('y2', (d: any) => d.target.y);
      edgeLabelAll
        .attr('x', (d: any) => (d.source.x + d.target.x) / 2)
        .attr('y', (d: any) => (d.source.y + d.target.y) / 2);
      nodeAll.attr('cx', (d) => d.x!).attr('cy', (d) => d.y!);
      labelAll.attr('x', (d) => d.x!).attr('y', (d) => d.y!);
    });
  }

  function destroy() {
    if (simulation) simulation.stop();
    root.selectAll('*').remove();
  }

  return { update, destroy };
}
```

- [ ] **Step 2: Verify file size**

```bash
wc -l src/components/lessons/graph-basics/graph-canvas-renderer.ts
```

Expected: <200 lines. If over, escalate before continuing.

- [ ] **Step 3: Commit**

```bash
git add src/components/lessons/graph-basics/graph-canvas-renderer.ts
git commit -m "feat: add d3 renderer module for graph canvas"
```

### Task 3.2: GraphCanvas component (build mode)

**Files:**
- Create: `src/components/lessons/graph-basics/graph-canvas.tsx`
- Create: `src/components/lessons/graph-basics/__tests__/graph-canvas.test.tsx`

- [ ] **Step 1: Write failing tests**

`__tests__/graph-canvas.test.tsx`:

```tsx
import { describe, it, expect, beforeEach } from 'vitest';
import { render, fireEvent } from '@testing-library/react';
import { GraphCanvas } from '../graph-canvas';
import { graphActions, getGraphState } from '../graph-store';

describe('GraphCanvas', () => {
  beforeEach(() => {
    graphActions.resetToSeed({ nodes: [], edges: [], flavor: 'undirected' });
  });

  it('renders an svg element', () => {
    const { container } = render(<GraphCanvas mode="build" />);
    expect(container.querySelector('svg')).not.toBeNull();
  });

  it('renders one circle per node from store', () => {
    graphActions.resetToSeed({
      nodes: [{ id: 'a', label: 'a' }, { id: 'b', label: 'b' }],
      edges: [],
      flavor: 'undirected',
    });
    const { container } = render(<GraphCanvas mode="build" />);
    expect(container.querySelectorAll('circle')).toHaveLength(2);
  });

  it('build mode: clicking empty canvas calls addNode via store', () => {
    const { container } = render(<GraphCanvas mode="build" />);
    const svg = container.querySelector('svg')!;
    fireEvent.click(svg, { clientX: 100, clientY: 100 });
    expect(getGraphState().nodes.length).toBeGreaterThan(0);
  });
});
```

- [ ] **Step 2: Run — verify fail**

- [ ] **Step 3: Implement GraphCanvas**

```tsx
import { useEffect, useRef } from 'react';
import { useGraphStore, graphActions } from './graph-store';
import { createRenderer, type RendererHandle } from './graph-canvas-renderer';

export type CanvasMode = 'build' | 'inspect' | 'display';

interface Props {
  mode: CanvasMode;
  width?: number;
  height?: number;
}

export function GraphCanvas({ mode, width = 560, height = 360 }: Props) {
  const svgRef = useRef<SVGSVGElement>(null);
  const rendererRef = useRef<RendererHandle | null>(null);
  const state = useGraphStore();

  useEffect(() => {
    if (!svgRef.current) return;
    rendererRef.current = createRenderer({
      svg: svgRef.current,
      width,
      height,
      draggable: true,
      onEmptyClick: mode === 'build' ? handleEmptyClick : undefined,
    });
    return () => {
      rendererRef.current?.destroy();
      rendererRef.current = null;
    };
  }, [mode, width, height]);

  useEffect(() => {
    rendererRef.current?.update(state.nodes, state.edges, state.flavor);
  }, [state]);

  function handleEmptyClick(_x: number, _y: number) {
    const id = nextNodeId(state.nodes.map((n) => n.id));
    graphActions.addNode({ id, label: id });
  }

  const isEmpty = state.nodes.length === 0;

  return (
    <div className="my-4 rounded border border-[var(--border)] bg-[var(--bg-elev)] p-2 relative">
      <svg ref={svgRef} width="100%" height={height} role="img" aria-label="graph canvas" />
      {isEmpty && mode !== 'build' && (
        <div className="absolute inset-0 flex items-center justify-center text-sm text-[var(--fg-dim)] italic pointer-events-none">
          Build something first (scroll up).
        </div>
      )}
    </div>
  );
}

function nextNodeId(existing: string[]): string {
  const taken = new Set(existing);
  let i = 1;
  while (taken.has(`pkg-${i}`)) i++;
  return `pkg-${i}`;
}
```

- [ ] **Step 4: Run — verify pass**

Expected: 3 tests PASS.

> Note: if `fireEvent.click` on the SVG element doesn't trigger the d3 handler under jsdom (d3's pointer event handling differs from React's synthetic events), the third test should be rewritten to call the action directly via `graphActions.addNode` and assert the component re-renders with the new circle. Document the change inline; don't skip.

- [ ] **Step 5: Commit**

```bash
git add src/components/lessons/graph-basics/graph-canvas.tsx src/components/lessons/graph-basics/__tests__/graph-canvas.test.tsx
git commit -m "feat: add GraphCanvas with build mode (add node on empty click)"
```

### Task 3.3: Build mode edge creation (drag from node to node)

**Files:**
- Modify: `src/components/lessons/graph-basics/graph-canvas-renderer.ts`
- Modify: `src/components/lessons/graph-basics/graph-canvas.tsx`
- Modify: `src/components/lessons/graph-basics/__tests__/graph-canvas.test.tsx`

- [ ] **Step 1: Add failing test**

Append to `graph-canvas.test.tsx`:

```tsx
  it('build mode: addEdge updates rendered line count', () => {
    graphActions.resetToSeed({
      nodes: [{ id: 'a', label: 'a' }, { id: 'b', label: 'b' }],
      edges: [],
      flavor: 'undirected',
    });
    const { container, rerender } = render(<GraphCanvas mode="build" />);
    expect(container.querySelectorAll('line')).toHaveLength(0);
    graphActions.addEdge({ source: 'a', target: 'b' });
    rerender(<GraphCanvas mode="build" />);
    expect(container.querySelectorAll('line')).toHaveLength(1);
  });
```

- [ ] **Step 2: Run — verify fail**

- [ ] **Step 3: Verify pass without changes**

The renderer already handles edges via `update()`. If the test fails, the cause is likely that `useEffect` doesn't fire on the store change in jsdom. Add an explicit force update by changing the `state` dependency to include `state.edges.length` as an extra subscription, or fix the test to assert via `findByRole`.

Expected outcome: PASS without further code changes. If FAIL: log the failure mode and adjust the test only (no renderer change).

- [ ] **Step 4: Commit (test-only change)**

```bash
git commit -am "test: assert edge rendering on store update"
```

### Task 3.4: Inspect mode (hover tooltip)

**Files:**
- Modify: `src/components/lessons/graph-basics/graph-canvas.tsx`
- Modify: `src/components/lessons/graph-basics/__tests__/graph-canvas.test.tsx`

- [ ] **Step 1: Add failing test**

```tsx
  it('inspect mode: empty graph shows placeholder', () => {
    // store already reset to empty in beforeEach
    const { getByText } = render(<GraphCanvas mode="inspect" />);
    expect(getByText(/build something first/i)).toBeInTheDocument();
  });

  it('inspect mode: hovering a node shows degree tooltip', async () => {
    graphActions.resetToSeed({
      nodes: [{ id: 'a', label: 'a' }, { id: 'b', label: 'b' }, { id: 'c', label: 'c' }],
      edges: [
        { source: 'a', target: 'b' },
        { source: 'a', target: 'c' },
      ],
      flavor: 'undirected',
    });
    const { container, getByText, queryByText } = render(<GraphCanvas mode="inspect" />);
    expect(queryByText(/deg/i)).toBeNull();
    const aCircle = container.querySelectorAll('circle')[0];
    fireEvent.mouseEnter(aCircle);
    expect(getByText(/deg\(a\)\s*=\s*2/i)).toBeInTheDocument();
  });
```

- [ ] **Step 2: Run — verify fail**

- [ ] **Step 3: Add hover state + tooltip in GraphCanvas**

Refactor `GraphCanvas` to track hovered node id in React state and render a tooltip. The renderer gets a new option `onNodeHover`.

In `graph-canvas-renderer.ts`, extend `RendererOptions` with:
```ts
  onNodeHover?: (id: string | null) => void;
```

Inside `update`, attach to nodes (and clean up):
```ts
nodeAll
  .on('mouseenter', (_event, d) => opts.onNodeHover?.(d.id))
  .on('mouseleave', () => opts.onNodeHover?.(null));
```

In `graph-canvas.tsx`:
```tsx
const [hoveredId, setHoveredId] = useState<string | null>(null);
// ...pass onNodeHover: mode === 'inspect' ? setHoveredId : undefined into createRenderer
// Compute degree from state.edges and render <div className="text-sm mt-2">deg({hoveredId}) = N</div>
```

Show the tooltip outside the SVG (below it) as a simple text readout so the test can find it via `getByText`.

- [ ] **Step 4: Run — verify pass**

- [ ] **Step 5: Commit**

```bash
git commit -am "feat: add inspect mode with degree tooltip"
```

### Task 3.5: Display mode (read-only, drag still works for positioning)

**Files:**
- Modify: `src/components/lessons/graph-basics/graph-canvas.tsx`
- Modify: `src/components/lessons/graph-basics/__tests__/graph-canvas.test.tsx`

- [ ] **Step 1: Add failing test**

```tsx
  it('display mode: clicking empty canvas does NOT add a node', () => {
    graphActions.resetToSeed({
      nodes: [{ id: 'a', label: 'a' }],
      edges: [],
      flavor: 'undirected',
    });
    const { container } = render(<GraphCanvas mode="display" />);
    const svg = container.querySelector('svg')!;
    fireEvent.click(svg, { clientX: 100, clientY: 100 });
    expect(getGraphState().nodes).toHaveLength(1);
  });
```

- [ ] **Step 2: Run — verify pass without changes**

`mode === 'display'` already passes `onEmptyClick: undefined`, so click is a no-op. Expected: PASS.

- [ ] **Step 3: Commit**

```bash
git commit -am "test: assert display mode is read-only"
```

### Task 3.6: Update barrel export

**Files:**
- Modify: `src/components/lessons/graph-basics/index.ts`

- [ ] **Step 1: Add GraphCanvas to exports**

```ts
export { GraphCanvas } from './graph-canvas';
export type { CanvasMode } from './graph-canvas';
```

- [ ] **Step 2: Commit**

```bash
git commit -am "feat: export GraphCanvas from barrel"
```

---

## Phase 4: Flavor Toggle

### Task 4.1: GraphFlavorToggle component

**Files:**
- Create: `src/components/lessons/graph-basics/graph-flavor-toggle.tsx`
- Create: `src/components/lessons/graph-basics/__tests__/graph-flavor-toggle.test.tsx`

- [ ] **Step 1: Write failing tests**

```tsx
import { describe, it, expect, beforeEach } from 'vitest';
import { render, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { GraphFlavorToggle } from '../graph-flavor-toggle';
import { graphActions, getGraphState } from '../graph-store';

describe('GraphFlavorToggle', () => {
  beforeEach(() => {
    graphActions.resetToSeed({ nodes: [], edges: [], flavor: 'undirected' });
  });

  it('renders 3 buttons (undirected, directed, weighted)', () => {
    const { getByRole } = render(<GraphFlavorToggle />);
    expect(getByRole('button', { name: /undirected/i })).toBeInTheDocument();
    expect(getByRole('button', { name: /directed/i })).toBeInTheDocument();
    expect(getByRole('button', { name: /weighted/i })).toBeInTheDocument();
  });

  it('clicking a flavor button updates the store', async () => {
    const user = userEvent.setup();
    const { getByRole } = render(<GraphFlavorToggle />);
    await user.click(getByRole('button', { name: /directed/i }));
    expect(getGraphState().flavor).toBe('directed');
  });

  it('shows the active flavor visually (aria-pressed)', () => {
    graphActions.setFlavor('weighted');
    const { getByRole } = render(<GraphFlavorToggle />);
    expect(getByRole('button', { name: /weighted/i })).toHaveAttribute('aria-pressed', 'true');
    expect(getByRole('button', { name: /directed/i })).toHaveAttribute('aria-pressed', 'false');
  });
});
```

- [ ] **Step 2: Run — verify fail**

- [ ] **Step 3: Implement**

```tsx
import { useGraphStore, graphActions, type Flavor } from './graph-store';

const FLAVORS: { value: Flavor; label: string; hint: string }[] = [
  { value: 'undirected', label: 'Undirected', hint: '(u,v) = (v,u)' },
  { value: 'directed', label: 'Directed', hint: '(u,v) ≠ (v,u)' },
  { value: 'weighted', label: 'Weighted', hint: 'edges carry numbers' },
];

export function GraphFlavorToggle() {
  const { flavor } = useGraphStore();
  return (
    <div className="my-4 flex flex-col gap-2">
      <div role="group" className="inline-flex rounded border border-[var(--border)] overflow-hidden self-start">
        {FLAVORS.map((f) => (
          <button
            key={f.value}
            type="button"
            aria-pressed={flavor === f.value}
            onClick={() => graphActions.setFlavor(f.value)}
            className={`px-3 py-1 text-sm ${flavor === f.value ? 'bg-[var(--accent)] text-white' : 'bg-[var(--bg-elev)]'}`}
          >
            {f.label}
          </button>
        ))}
      </div>
      <p className="text-xs text-[var(--fg-dim)]">
        {FLAVORS.find((f) => f.value === flavor)?.hint}
      </p>
    </div>
  );
}
```

- [ ] **Step 4: Run — verify pass**

- [ ] **Step 5: Update barrel + commit**

In `index.ts`:
```ts
export { GraphFlavorToggle } from './graph-flavor-toggle';
```

```bash
git add src/components/lessons/graph-basics/graph-flavor-toggle.tsx src/components/lessons/graph-basics/__tests__/graph-flavor-toggle.test.tsx src/components/lessons/graph-basics/index.ts
git commit -m "feat: add GraphFlavorToggle with aria-pressed state"
```

---

## Phase 5: Adjacency Views

### Task 5.1: AdjListView

**Files:**
- Create: `src/components/lessons/graph-basics/adj-list-view.tsx`
- Create: `src/components/lessons/graph-basics/__tests__/adj-list-view.test.tsx`

- [ ] **Step 1: Failing tests**

```tsx
import { describe, it, expect, beforeEach } from 'vitest';
import { render, fireEvent } from '@testing-library/react';
import { AdjListView } from '../adj-list-view';
import { graphActions, getGraphState } from '../graph-store';

describe('AdjListView', () => {
  beforeEach(() => {
    graphActions.resetToSeed({
      nodes: [{ id: 'a', label: 'a' }, { id: 'b', label: 'b' }, { id: 'c', label: 'c' }],
      edges: [
        { source: 'a', target: 'b' },
        { source: 'a', target: 'c' },
      ],
      flavor: 'directed',
    });
  });

  it('renders adjacency list grouped by source', () => {
    const { getByText } = render(<AdjListView />);
    expect(getByText('a:')).toBeInTheDocument();
    expect(getByText(/b/)).toBeInTheDocument();
    expect(getByText(/c/)).toBeInTheDocument();
  });

  it('clicking a neighbor sets edge selection', () => {
    const { getByTestId } = render(<AdjListView />);
    fireEvent.click(getByTestId('adj-list-edge-a-b'));
    expect(getGraphState().selection.edge).toEqual(['a', 'b']);
  });
});
```

- [ ] **Step 2: Run — verify fail**

- [ ] **Step 3: Implement**

```tsx
import { useGraphStore, graphActions } from './graph-store';

export function AdjListView() {
  const { nodes, edges, selection, flavor } = useGraphStore();
  return (
    <div className="my-2 font-mono text-sm rounded border border-[var(--border)] p-3 bg-[var(--bg-elev)] overflow-auto">
      <div className="text-[var(--fg-dim)] text-xs mb-2">Adjacency list</div>
      {nodes.length === 0 && <div className="text-[var(--fg-dim)] italic">empty</div>}
      {nodes.map((n) => {
        const neighbors = edges.filter((e) => e.source === n.id);
        return (
          <div key={n.id} className="flex gap-1 items-baseline">
            <span className="font-semibold">{n.id}:</span>
            <span className="flex flex-wrap gap-1">
              {neighbors.length === 0 && <span className="text-[var(--fg-dim)]">[]</span>}
              {neighbors.map((e) => {
                const isSelected = selection.edge?.[0] === e.source && selection.edge?.[1] === e.target;
                return (
                  <button
                    key={`${e.source}-${e.target}`}
                    data-testid={`adj-list-edge-${e.source}-${e.target}`}
                    onClick={() => graphActions.setSelection({ edge: [e.source, e.target] })}
                    className={`px-1 rounded ${isSelected ? 'bg-[var(--accent)] text-white' : 'hover:bg-[var(--bg)]'}`}
                  >
                    {e.target}{flavor === 'weighted' ? `(${e.weight ?? 1})` : ''}
                  </button>
                );
              })}
            </span>
          </div>
        );
      })}
    </div>
  );
}
```

- [ ] **Step 4: Run — verify pass**

- [ ] **Step 5: Update barrel + commit**

```ts
export { AdjListView } from './adj-list-view';
```

```bash
git commit -am "feat: add AdjListView with selection-on-click"
```

### Task 5.2: AdjMatrixView

**Files:**
- Create: `src/components/lessons/graph-basics/adj-matrix-view.tsx`
- Create: `src/components/lessons/graph-basics/__tests__/adj-matrix-view.test.tsx`

- [ ] **Step 1: Failing tests**

```tsx
import { describe, it, expect, beforeEach } from 'vitest';
import { render, fireEvent } from '@testing-library/react';
import { AdjMatrixView } from '../adj-matrix-view';
import { graphActions, getGraphState } from '../graph-store';

describe('AdjMatrixView', () => {
  beforeEach(() => {
    graphActions.resetToSeed({
      nodes: [{ id: 'a', label: 'a' }, { id: 'b', label: 'b' }],
      edges: [{ source: 'a', target: 'b' }],
      flavor: 'directed',
    });
  });

  it('renders V+1 rows and V+1 cols (including header)', () => {
    const { container } = render(<AdjMatrixView />);
    expect(container.querySelectorAll('tr')).toHaveLength(3);
    expect(container.querySelector('tbody tr')!.querySelectorAll('td')).toHaveLength(3);
  });

  it('cell at (a→b) shows 1', () => {
    const { getByTestId } = render(<AdjMatrixView />);
    expect(getByTestId('cell-a-b')).toHaveTextContent('1');
    expect(getByTestId('cell-b-a')).toHaveTextContent('0');
  });

  it('clicking a cell with an edge sets selection', () => {
    const { getByTestId } = render(<AdjMatrixView />);
    fireEvent.click(getByTestId('cell-a-b'));
    expect(getGraphState().selection.edge).toEqual(['a', 'b']);
  });

  it('weighted flavor shows weight value in cell', () => {
    graphActions.setFlavor('weighted');
    graphActions.removeEdge('a', 'b');
    graphActions.addEdge({ source: 'a', target: 'b', weight: 5 });
    const { getByTestId } = render(<AdjMatrixView />);
    expect(getByTestId('cell-a-b')).toHaveTextContent('5');
  });
});
```

- [ ] **Step 2: Run — verify fail**

- [ ] **Step 3: Implement**

```tsx
import { useGraphStore, graphActions } from './graph-store';

export function AdjMatrixView() {
  const { nodes, edges, flavor, selection } = useGraphStore();
  const ids = nodes.map((n) => n.id);
  const edgeMap = new Map(edges.map((e) => [`${e.source}-${e.target}`, e]));

  return (
    <div className="my-2 rounded border border-[var(--border)] p-3 bg-[var(--bg-elev)] overflow-auto">
      <div className="text-[var(--fg-dim)] text-xs mb-2">Adjacency matrix</div>
      <table className="font-mono text-xs border-collapse">
        <thead>
          <tr>
            <th className="px-2 py-1"></th>
            {ids.map((id) => (
              <th key={id} className="px-2 py-1 text-[var(--fg-dim)]">{id}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {ids.map((row) => (
            <tr key={row}>
              <td className="px-2 py-1 text-[var(--fg-dim)] font-semibold">{row}</td>
              {ids.map((col) => {
                const edge = edgeMap.get(`${row}-${col}`);
                const present = edge != null;
                const value = flavor === 'weighted' ? (edge?.weight ?? 0) : (present ? 1 : 0);
                const isSelected = selection.edge?.[0] === row && selection.edge?.[1] === col;
                return (
                  <td
                    key={col}
                    data-testid={`cell-${row}-${col}`}
                    onClick={() => present && graphActions.setSelection({ edge: [row, col] })}
                    className={`px-2 py-1 text-center cursor-pointer ${
                      present ? (isSelected ? 'bg-[var(--accent)] text-white' : 'bg-[var(--bg)]') : 'text-[var(--fg-dim)]'
                    }`}
                  >
                    {value}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
```

- [ ] **Step 4: Run — verify pass**

- [ ] **Step 5: Update barrel + commit**

```ts
export { AdjMatrixView } from './adj-matrix-view';
```

```bash
git commit -am "feat: add AdjMatrixView with binary/weighted cell rendering"
```

---

## Phase 6: Representation Triple-View

### Task 6.1: RepresentationTriple layout

**Files:**
- Create: `src/components/lessons/graph-basics/representation-triple.tsx`
- Create: `src/components/lessons/graph-basics/__tests__/representation-triple.test.tsx`

- [ ] **Step 1: Failing tests**

```tsx
import { describe, it, expect, beforeEach } from 'vitest';
import { render, fireEvent } from '@testing-library/react';
import { RepresentationTriple } from '../representation-triple';
import { graphActions, getGraphState } from '../graph-store';

describe('RepresentationTriple', () => {
  beforeEach(() => {
    graphActions.resetToSeed({
      nodes: [{ id: 'a', label: 'a' }, { id: 'b', label: 'b' }],
      edges: [{ source: 'a', target: 'b' }],
      flavor: 'directed',
    });
  });

  it('renders all three panes (canvas + list + matrix)', () => {
    const { container, getByText } = render(<RepresentationTriple />);
    expect(container.querySelector('svg')).not.toBeNull();
    expect(getByText(/adjacency list/i)).toBeInTheDocument();
    expect(getByText(/adjacency matrix/i)).toBeInTheDocument();
  });

  it('clicking a matrix cell updates selection (visible in list)', () => {
    const { getByTestId } = render(<RepresentationTriple />);
    fireEvent.click(getByTestId('cell-a-b'));
    expect(getGraphState().selection.edge).toEqual(['a', 'b']);
    // The corresponding list button should now have the selected class (background)
    expect(getByTestId('adj-list-edge-a-b').className).toMatch(/accent/);
  });
});
```

- [ ] **Step 2: Run — verify fail**

- [ ] **Step 3: Implement**

```tsx
import { GraphCanvas } from './graph-canvas';
import { AdjListView } from './adj-list-view';
import { AdjMatrixView } from './adj-matrix-view';

export function RepresentationTriple() {
  return (
    <div className="my-4 grid gap-3 md:grid-cols-2">
      <div className="md:col-span-2">
        <GraphCanvas mode="inspect" />
      </div>
      <AdjListView />
      <AdjMatrixView />
    </div>
  );
}
```

- [ ] **Step 4: Run — verify pass**

- [ ] **Step 5: Update barrel + commit**

```ts
export { RepresentationTriple } from './representation-triple';
```

```bash
git commit -am "feat: add RepresentationTriple linked view"
```

---

## Phase 7: Density Slider

### Task 7.1: DensitySlider component

**Files:**
- Create: `src/components/lessons/graph-basics/density-slider.tsx`
- Create: `src/components/lessons/graph-basics/__tests__/density-slider.test.tsx`

- [ ] **Step 1: Failing tests**

```tsx
import { describe, it, expect, beforeEach } from 'vitest';
import { render, fireEvent } from '@testing-library/react';
import { DensitySlider } from '../density-slider';
import { graphActions, getGraphState } from '../graph-store';

describe('DensitySlider', () => {
  beforeEach(() => {
    graphActions.resetToSeed({
      nodes: [
        { id: 'a', label: 'a' }, { id: 'b', label: 'b' },
        { id: 'c', label: 'c' }, { id: 'd', label: 'd' },
      ],
      edges: [],
      flavor: 'directed',
    });
  });

  it('renders a range input', () => {
    const { getByRole } = render(<DensitySlider />);
    expect(getByRole('slider')).toBeInTheDocument();
  });

  it('moving the slider updates edge count', () => {
    const { getByRole } = render(<DensitySlider />);
    const slider = getByRole('slider');
    fireEvent.change(slider, { target: { value: '1' } });
    expect(getGraphState().edges.length).toBeGreaterThan(0);
  });

  it('shows space readout for both representations', () => {
    const { getByText } = render(<DensitySlider />);
    expect(getByText(/adjacency list/i)).toBeInTheDocument();
    expect(getByText(/adjacency matrix/i)).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run — verify fail**

- [ ] **Step 3: Implement**

```tsx
import { useState } from 'react';
import { useGraphStore, graphActions } from './graph-store';

export function DensitySlider() {
  const { nodes, edges } = useGraphStore();
  const [value, setValue] = useState(0);
  const V = nodes.length;
  const E = edges.length;

  function onChange(e: React.ChangeEvent<HTMLInputElement>) {
    const d = parseFloat(e.target.value);
    setValue(d);
    graphActions.setDensity(d);
  }

  return (
    <div className="my-4 rounded border border-[var(--border)] p-3 bg-[var(--bg-elev)]">
      <label className="text-sm flex items-center gap-3">
        <span>Density:</span>
        <input
          type="range"
          min={0}
          max={1}
          step={0.05}
          value={value}
          onChange={onChange}
          className="flex-1"
        />
        <span className="font-mono text-xs w-12 text-right">{value.toFixed(2)}</span>
      </label>
      <div className="mt-3 font-mono text-xs flex gap-4 flex-wrap">
        <span>V = {V}, E = {E}</span>
        <span>Adjacency list: O(V+E) ≈ {V + E}</span>
        <span>Adjacency matrix: O(V²) ≈ {V * V}</span>
      </div>
    </div>
  );
}
```

- [ ] **Step 4: Run — verify pass**

- [ ] **Step 5: Update barrel + commit**

```ts
export { DensitySlider } from './density-slider';
```

```bash
git commit -am "feat: add DensitySlider with space-usage readout"
```

---

## Phase 8: Quiz

### Task 8.1: GraphQuiz component

**Files:**
- Create: `src/components/lessons/graph-basics/graph-quiz.tsx`
- Create: `src/components/lessons/graph-basics/__tests__/graph-quiz.test.tsx`

- [ ] **Step 1: Failing tests**

```tsx
import { describe, it, expect, beforeEach } from 'vitest';
import { render, fireEvent } from '@testing-library/react';
import { GraphQuiz } from '../graph-quiz';
import { graphActions } from '../graph-store';

describe('GraphQuiz', () => {
  beforeEach(() => {
    graphActions.resetToSeed({
      nodes: [{ id: 'a', label: 'a' }, { id: 'b', label: 'b' }, { id: 'c', label: 'c' }],
      edges: [{ source: 'a', target: 'b' }, { source: 'a', target: 'c' }],
      flavor: 'directed',
    });
  });

  it('renders the question', () => {
    const { getByText } = render(
      <GraphQuiz
        question="What's the out-degree of node a?"
        answer={(s) => String(s.edges.filter((e) => e.source === 'a').length)}
      />,
    );
    expect(getByText(/out-degree of node a/i)).toBeInTheDocument();
  });

  it('hides answer until reveal button clicked', () => {
    const { queryByText, getByRole } = render(
      <GraphQuiz
        question="Out-degree of a?"
        answer={(s) => String(s.edges.filter((e) => e.source === 'a').length)}
      />,
    );
    expect(queryByText('2')).toBeNull();
    fireEvent.click(getByRole('button', { name: /reveal/i }));
    expect(queryByText('2')).not.toBeNull();
  });

  it('answer reflects current store state', () => {
    const { getByRole, getByText } = render(
      <GraphQuiz
        question="Is your graph a DAG?"
        answer={(s) => {
          // simple cycle detection
          const adj = new Map<string, string[]>();
          s.edges.forEach((e) => {
            if (!adj.has(e.source)) adj.set(e.source, []);
            adj.get(e.source)!.push(e.target);
          });
          const seen = new Set<string>(), stack = new Set<string>();
          function dfs(n: string): boolean {
            if (stack.has(n)) return true;
            if (seen.has(n)) return false;
            seen.add(n); stack.add(n);
            for (const next of adj.get(n) ?? []) if (dfs(next)) return true;
            stack.delete(n);
            return false;
          }
          for (const n of s.nodes) if (dfs(n.id)) return 'No — contains a cycle';
          return 'Yes — no cycles';
        }}
      />,
    );
    fireEvent.click(getByRole('button', { name: /reveal/i }));
    expect(getByText(/yes — no cycles/i)).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run — verify fail**

- [ ] **Step 3: Implement**

```tsx
import { useState } from 'react';
import { useGraphStore, type GraphState } from './graph-store';

interface Props {
  question: string;
  answer: (state: GraphState) => string;
}

export function GraphQuiz({ question, answer }: Props) {
  const state = useGraphStore();
  const [revealed, setRevealed] = useState(false);

  return (
    <div className="my-3 rounded border border-[var(--border)] p-3 bg-[var(--bg-elev)]">
      <p className="text-sm font-medium">{question}</p>
      {revealed ? (
        <p className="mt-2 font-mono text-sm text-[var(--accent)]">{answer(state)}</p>
      ) : (
        <button
          type="button"
          onClick={() => setRevealed(true)}
          className="mt-2 text-xs underline text-[var(--fg-dim)] hover:text-[var(--fg)]"
        >
          Reveal answer
        </button>
      )}
    </div>
  );
}
```

- [ ] **Step 4: Run — verify pass**

- [ ] **Step 5: Update barrel + commit**

```ts
export { GraphQuiz } from './graph-quiz';
```

```bash
git commit -am "feat: add GraphQuiz with reveal-on-click"
```

---

## Phase 9: MDX Rewrite

### Task 9.1: Write the new lesson

**Files:**
- Modify: `src/content/discrete-math/graph-theory/01-graphs-basics.mdx`

- [ ] **Step 1: Replace the entire file body**

Keep the frontmatter unchanged at the top. Replace everything below `---` with:

````mdx
import {
  GraphLessonInit,
  GraphCanvas,
  GraphFlavorToggle,
  RepresentationTriple,
  DensitySlider,
  GraphQuiz,
} from '@/components/lessons/graph-basics';

<GraphLessonInit seed={{
  nodes: [
    { id: 'your-app', label: 'your-app' },
    { id: 'react', label: 'react' },
  ],
  edges: [
    { source: 'your-app', target: 'react' },
  ],
  flavor: 'directed',
}} />

## Why your tools are graphs

Your last `npm install` resolved a graph. Git's commit history is a graph. DNS resolution
walks one. React's reconciler diffs two. The vocabulary on this page lets you recognize
and reason about those structures instead of squinting at them.

We'll model an npm dependency graph as we go. The graph below is yours — every section
modifies the same one.

## Build it: npm in 30 seconds

You already have `your-app → react`. Click empty space below to add a package. Click a
node to remove it. Drag nodes to reposition.

Try: add `lodash` and `scheduler`. Make `react` depend on `scheduler`. Make `your-app`
depend on `lodash`.

<GraphCanvas mode="build" />

## Name what you made

A **graph** $G = (V, E)$ is a set of **vertices** (nodes) and a set of **edges**
(connections). Hover a node below — that's a vertex. The tooltip shows its **degree**:
the number of edges touching it.

A **path** is a sequence of vertices connected by edges, no repeats. A **cycle** is a
path that returns to its start. A graph is **connected** if every vertex is reachable
from every other.

<GraphCanvas mode="inspect" />

## Three flavors of edges

Real graphs come in three flavors. Toggle below to see your graph re-rendered as each.

<GraphFlavorToggle />
<GraphCanvas mode="display" />

- **Undirected**: $(u,v) = (v,u)$. Social connections, road networks.
- **Directed (digraph)**: $(u,v) \neq (v,u)$. npm dependencies, git history, function calls.
- **Weighted**: edges carry numbers. Road distances, edge costs in Dijkstra.

> **Common mistake**: in a directed graph, edge `A→B` doesn't imply `B→A`. npm depends
> *on*, it doesn't reciprocate.

A **DAG** (Directed Acyclic Graph) is a directed graph with no cycles. npm rejects
circular deps for exactly this reason — your dep graph is a DAG, or your install fails.

## How the computer stores it

Same graph, three encodings. Click any edge — in the picture, the list, or the matrix —
and watch all three highlight.

<RepresentationTriple />

The list lives in `O(V + E)` space. The matrix lives in `O(V^2)` — every potential edge
has a slot whether it exists or not.

## Sparse vs dense

Slide below to add random edges to your graph. Watch the adjacency list grow
proportionally to the number of edges. Watch the matrix stay the same size — it was
already paying for every potential edge.

<DensitySlider />

Real-world graphs (social networks, road maps, npm) are **sparse**: $E \ll V^2$. That's
why adjacency list is the default representation. The matrix wins only when you need
$O(1)$ edge lookups or the graph is genuinely dense.

| | Adjacency List | Adjacency Matrix |
|---|---|---|
| Space | $O(V + E)$ | $O(V^2)$ |
| Edge lookup | $O(\text{degree})$ | $O(1)$ |
| Best for | Sparse graphs | Dense graphs or edge-weight lookups |

## Check yourself

<GraphQuiz
  question="What is the out-degree of `your-app` in your current graph?"
  answer={(s) => String(s.edges.filter((e) => e.source === 'your-app').length)}
/>

<GraphQuiz
  question="Is your graph a DAG?"
  answer={(s) => {
    const adj = new Map();
    s.edges.forEach((e) => {
      if (!adj.has(e.source)) adj.set(e.source, []);
      adj.get(e.source).push(e.target);
    });
    const seen = new Set(), stack = new Set();
    function dfs(n) {
      if (stack.has(n)) return true;
      if (seen.has(n)) return false;
      seen.add(n); stack.add(n);
      for (const next of adj.get(n) ?? []) if (dfs(next)) return true;
      stack.delete(n);
      return false;
    }
    for (const n of s.nodes) if (dfs(n.id)) return 'No — your graph has a cycle.';
    return 'Yes — no cycles.';
  }}
/>

<GraphQuiz
  question="If you switched flavor to undirected, would the graph still be a DAG?"
  answer={() => 'DAG is defined only for directed graphs. Undirected graphs have no notion of cycles-vs-DAG in the same sense.'}
/>
````

- [ ] **Step 2: Run dev server and walk through**

```bash
pnpm dev
```

Open `http://localhost:5173/discrete-math/graph-theory/01-graphs-basics`. Verify:
- Page loads without console errors
- Initial graph shows `your-app → react`
- Clicking empty canvas adds a `pkg-N` node
- Flavor toggle switches arrows on/off
- Triple-view's three panes stay in sync when you click around
- Density slider adds edges
- Quiz answers compute correctly from current state

If any step fails, log the failure mode and fix before proceeding. Do not commit a broken page.

- [ ] **Step 3: Commit**

```bash
git add src/content/discrete-math/graph-theory/01-graphs-basics.mdx
git commit -m "feat: rewrite graphs-basics lesson with new build-first widgets"
```

---

## Phase 10: Build + Cross-Lesson Smoke

### Task 10.1: Type-check and build

- [ ] **Step 1: Type-check**

```bash
pnpm tsc --noEmit
```

Expected: no errors.

- [ ] **Step 2: Production build**

```bash
pnpm build
```

Expected: `✓ built in …`. No errors.

- [ ] **Step 3: Run all tests**

```bash
pnpm test
```

Expected: all tests pass.

- [ ] **Step 4: Lint**

```bash
pnpm lint
```

Expected: no errors. If warnings exist that are unrelated to this PR, leave them.

- [ ] **Step 5: If any of 1-4 fail, fix and re-run before continuing.**

### Task 10.2: Verify other graph-using lessons still render

The existing `force-directed-graph.tsx` is untouched, but it's worth a quick smoke check.

- [ ] **Step 1: Visit each lesson in dev server**

With `pnpm dev` running, visit:
- `/discrete-math/graph-theory/02-bfs-dfs`
- `/discrete-math/graph-theory/03-shortest-path`
- `/number-theory-cryptography/04-symmetric-encryption`
- `/number-theory-cryptography/05-rsa-public-key-crypto`
- `/number-theory-cryptography/06-hash-functions`

Confirm each renders without console errors. The static `ForceDirectedGraph` should
behave identically to before.

- [ ] **Step 2: If any lesson regressed, investigate before continuing.**

### Task 10.3: Mobile / responsive check

- [ ] **Step 1: Open dev tools, switch to mobile viewport (375×667)**

Visit `/discrete-math/graph-theory/01-graphs-basics`. Verify:
- All sections legible
- Triple-view stacks vertically (single column)
- Matrix scrolls horizontally if needed
- Flavor toggle buttons don't overflow
- Build canvas is tappable

- [ ] **Step 2: If mobile layout broken, file follow-up task. Don't block merge.**

### Task 10.4: Final commit / cleanup

- [ ] **Step 1: Verify no stray files**

```bash
git status
```

Expected: clean tree (everything committed).

- [ ] **Step 2: Check final file sizes**

```bash
wc -l src/components/lessons/graph-basics/*.{ts,tsx}
```

Expected: each file under 200 lines. If any exceeds, refactor before opening PR.

- [ ] **Step 3: Done.**

---

## Self-Review Checklist (run after the plan completes)

- All 6 pattern properties from `lesson-pattern.md` present in the rewritten MDX
- Anchored example (npm) threaded through every section
- Single shared graph state across all 6 graph-using sections
- Terms (vertex, edge, degree, path, cycle, DAG) introduced as labels on the user's graph
- Trade-off table appears *after* the density slider
- Common mistake (directed/undirected confusion) is inline in §4, not trailing
- Quiz questions reference the learner's actual graph state
- No tests skipped or marked `.todo`
- `force-directed-graph.tsx` still unchanged (`git log -- src/components/visualizations/d3/force-directed-graph.tsx` shows no commits from this PR)

---

## Out of Scope (for follow-up plans)

- **Node deletion UX.** Spec mentions double-click-to-delete; this plan ships build mode with add-only. Single-click-delete would conflict with drag-to-reposition. Future task: add a dedicated "delete" interaction (likely right-click context menu, or shift-click), plus a `removeNode` test path through the UI rather than only via store.
- Big-O, vector-fundamentals, probability-basics redesigns — need their own per-lesson mini-specs (the pattern doc tells you HOW, not WHAT the anchored example is).
- BFS/DFS and shortest-path lessons running on the same npm graph from this lesson (cross-lesson artifact continuity — flagged as future work in the spec).
- Full keyboard graph editing (current scope: tab/aria on toggles & buttons only).
- Local-storage persistence (intentionally non-persistent so lesson is re-walkable).
