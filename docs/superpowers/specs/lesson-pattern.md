# Lesson Pattern: Build/Manipulate/Derive/Simulate

**Status:** Project convention. Applies to all lessons in `src/content/`.
**Audience:** Humans and AI agents redesigning existing lessons or authoring new ones.
**Companion docs:** `2026-05-12-graph-basics-lesson-redesign-design.md` (Build & Inspect exhibit-A), `plans/lesson-redesign-audit.md` (per-lesson scoring).

---

## Why this exists

Most current lessons in this project follow the same broken shape: a "Why engineers care" hook → abstract definitions → static figure → bullet list of terms → bullet list of mistakes → trivial practice. The reader's only verb is *scroll*. Visualizations are cosmetic — they decorate text the reader already read.

The PDR's core thesis is **"visual, interactive explanations reduce cognitive load and accelerate understanding."** This doc operationalizes that thesis as a concrete pattern. If you're touching a lesson, you apply this pattern. If you don't, the lesson stays decorative.

---

## The Pattern (one page)

A good lesson at this project has six properties. Use this as the litmus test.

1. **Anchored example.** A concrete software-engineering artifact runs through the entire lesson. Not "A, B, C, D" — `your-app`, `react`, `lodash`, `scheduler`. Not "$x$" — `request_latency_ms`. The hook names it; every later section keeps using it.

2. **One manipulable artifact.** The lesson hands the learner *one* object — a graph, a vector, a function, a sample — and a way to act on it. Build it. Drag it. Slide its parameters. Run a simulation. The reader's verb cannot be just "scroll."

3. **Terms appear as labels on what the learner made.** Vocabulary (vertex, magnitude, axiom, sample space) is *not* a list. Each term is introduced at the moment a learner can point at it on their artifact: "that node you just hovered — degree 3."

4. **Trade-offs land as observations.** Cost/benefit tables (O(V+E) vs O(V²); precision vs recall; time vs space) come *after* the learner has watched the trade-off play out under their hand on a slider or toggle. The table is a summary of what they saw, not a fact to memorize.

5. **Mistakes appear inline as callouts.** "Confusing directed vs undirected" lives in the *directed-vs-undirected* section, not in a trailing checklist that the reader has already lost momentum for.

6. **Practice references the learner's artifact.** Closing questions use the graph/vector/function the learner built earlier, not an abstract new example. Answers compute from current state.

If a lesson has all six, ship it. If it's missing three or more, it needs a redesign.

---

## Decision checklist (run before touching a lesson)

Answer all six in writing before designing the redesign. Vague answers are red flags.

1. **What concrete SWE example anchors this lesson?** (Name it: npm deps, A/B test, request latency, CSS transform, gradient descent step.)
2. **What is the single manipulable artifact?** (Graph, vector, formula, distribution, table, expression tree, simulation.)
3. **What 3–7 terms does the lesson teach, and how does each become a label on the artifact?**
4. **What trade-off or comparison does the lesson contain, and how does the learner *see it happen*?** (Slider, toggle, side-by-side, run-many-trials.)
5. **What's the #1 mistake learners make with this concept, and where in the flow does it most naturally surface?**
6. **What artifact-referencing question does the practice section ask?** (Not "given graph X, …" — "in *your* graph, …")

---

## When the pattern applies — and when it doesn't

**Applies cleanly to:** any concept that can be embodied in a manipulable object. Graphs, vectors, matrices, sets, probability distributions, functions, formal expressions, automata, complexity curves, simulations. **~90% of current lessons.**

**Fits awkwardly:**
- Pure historical or motivational content. Keep it short, then move on.
- Lessons that *are* an algorithm procedure (BFS/DFS, Dijkstra, RSA). These follow a sub-pattern: the artifact is the input data; the manipulation is **stepping through the algorithm** on that data, not free-form editing. Treat the algorithm steps as a sequence of states the learner advances through.
- Topics where free manipulation reinforces wrong intuitions (e.g., probability paradoxes — Monty Hall, gambler's fallacy). Use **constrained simulations with running tallies** instead of "play with it."

**Does not apply:** raw reference material (formula sheets, syntax tables). These are lookups, not lessons.

---

## The four archetypes

Every lesson that fits the pattern fits one of four shapes. Pick the archetype first; the section structure, widget palette, and example all follow.

| Archetype | Verb | When to use | Example lesson |
|---|---|---|---|
| Build & Inspect | construct → name | Concept *is* a structure (graph, set, tree, table, expression) | `graph-theory/01-graphs-basics` |
| Manipulate & Observe | drag/slide → see relationship | Concept *is* a relationship between parameters (vector + magnitude, function + derivative, matrix + transform) | `linear-algebra/01-vector-fundamentals` |
| Derive & Verify | claim → test small → generalize | Concept *is* a formal claim that holds across cases (Big-O bound, theorem, identity) | `algorithm-complexity/big-o/01-big-o-notation` |
| Simulate & Measure | run many trials → watch converge | Concept *is* a stochastic phenomenon (probability, hashing, CLT, randomized algorithms) | `probability-statistics/01-probability-basics` |

---

## Archetype 1: Build & Inspect

**Verb:** the learner *constructs* an object, then *names* its parts.

**Section template:**

| # | Section | Role |
|---|---|---|
| 1 | Why your tools are this | Anchored hook |
| 2 | Build it | Seed object + extension instructions |
| 3 | Name what you made | Term-as-label section |
| 4 | Variants / flavors | Same object, different rules |
| 5 | Representations | Same object, different encodings (linked views) |
| 6 | Trade-offs / scale | Slider extends the object; observe consequences |
| 7 | Check yourself | Questions against the learner's object |

**Widget palette:**
- Editable canvas (build mode + inspect mode + display mode)
- Flavor / variant toggle
- Linked triple-view (object + representation A + representation B)
- Density / scale slider with metric readout
- Inline quiz that reads artifact state

**Worked example: `graph-theory/01-graphs-basics`**
See `2026-05-12-graph-basics-lesson-redesign-design.md`. Anchored in npm dependencies. Learner builds `your-app → react`, extends, names degree/path/cycle on their graph, toggles directed/weighted, sees the same graph encoded as list + matrix, slides density to feel O(V²), checks themselves on their own graph.

**Other lessons this archetype fits:**
- `discrete-math/set-theory/01-set-operations` — build sets of files / URL paths; name operations as Venn regions
- `discrete-math/logic/02-truth-tables` — build the table row-by-row from a parse tree
- `linear-algebra/04-matrix-basics` — construct a small transform matrix; name rows/cols/entries

---

## Archetype 2: Manipulate & Observe

**Verb:** the learner *drags or slides* a knob; a relationship reveals itself.

**Section template:**

| # | Section | Role |
|---|---|---|
| 1 | Why this object matters | Anchored hook |
| 2 | Meet the object | Pre-built, interactive on arrival |
| 3 | Manipulate axis 1 | Drag handle / slider → live readout |
| 4 | Manipulate axis 2 | Second degree of freedom |
| 5 | Invariants | What stays constant under manipulation — the deep idea |
| 6 | Edge cases | Push parameters to extremes |
| 7 | Predict before you check | Challenge: predict the readout, then drag to verify |

**Widget palette:**
- Draggable handle on the artifact itself (vector head, function endpoint)
- Parameter slider with live readout
- Side-by-side "before / after" or "with / without" split-view
- Invariant indicator (a quantity that visibly *doesn't* change)
- "Hide answer / reveal" predict-and-check widget

**Worked example: `linear-algebra/01-vector-fundamentals`**
Anchored in an ML feature vector (or a CSS transform). Vector arrives pre-rendered; user drags its head, watches `magnitude` and `direction` readouts update live. Second axis: scalar slider scales the vector — observe magnitude scales, direction stays (invariant!). Predict: "where will the head be if you scale by −2?" Drag to verify.

**Anti-shape:** showing static formulas for vector addition and asking the reader to imagine. If they could already imagine it, they wouldn't need the lesson.

**Other lessons this archetype fits:**
- `linear-algebra/02-dot-product-projections`
- `linear-algebra/05-matrix-multiplication`
- `calculus/02-derivatives-fundamentals` (drag x, watch slope)
- `calculus/03-chain-rule-backprop` (composed sliders)

---

## Archetype 3: Derive & Verify

**Verb:** the learner sees a *claim*, tests it on small cases, then watches it generalize.

**Section template:**

| # | Section | Role |
|---|---|---|
| 1 | Where this shows up | Anchored hook |
| 2 | The claim | State it plainly |
| 3 | Try it small | Concrete case: N=10. Compute by hand or with a button. |
| 4 | Pattern emerges | Try N=100, N=1000. Visualize. |
| 5 | Generalize | Formula / theorem appears as a *summary* of the pattern |
| 6 | Counter-cases | Where does the claim fail or need conditions? |
| 7 | Apply | Use the result on a real benchmark / proof |

**Widget palette:**
- Input form (N, function definition, parameters)
- Computed-output panel that updates on input change
- Growth-rate / curve plotter with adjustable constants
- Side-by-side small-case / large-case
- Benchmark comparison (algorithm A vs B at N=…)

**Worked example: `algorithm-complexity/big-o/01-big-o-notation`**
Anchored in a real code review comment ("that's O(n²), can't ship"). Claim: `f(n) = O(g(n))` means `g` eventually dominates. Try small: at N=5, n² is 25 and 100n is 500 — `g` doesn't dominate yet. Crank N: at N=200, n² overtakes 100n. Watch the crossover happen on a live plot. Generalize: the formal definition is just "this crossover always exists for some `n₀`." Counter: what about `n log n` vs `n²`? Drop into the plotter.

**Anti-shape:** formal definition first, intuition second. The reader has no foothold for the definition until they've seen the crossover.

**Other lessons this archetype fits:**
- `algorithm-complexity/big-o/02-common-complexities`
- `algorithm-complexity/time-complexity/01-loop-analysis`
- `number-theory-cryptography/03-eulers-theorem` (verify with small primes, then generalize)
- `discrete-math/logic/03-de-morgans-laws` (verify with truth tables, then state)
- `linear-algebra/07-eigenvalues-eigenvectors`

---

## Archetype 4: Simulate & Measure

**Verb:** the learner *runs trials* and watches a measurement converge.

**Section template:**

| # | Section | Role |
|---|---|---|
| 1 | Real phenomenon | Anchored hook (A/B test, hash collision, retry storm) |
| 2 | One trial | Single sample — intuition |
| 3 | Many trials | Run 100, 1000, 10000 — show running tally |
| 4 | What converges, what doesn't | Distinguish signal from noise |
| 5 | Compare predicted vs measured | Theory line overlaid on simulation |
| 6 | Edge cases | Rare events, high variance, small samples |
| 7 | When you'd use this | Concrete SWE scenario (A/B test design, capacity planning) |

**Widget palette:**
- "Run N trials" button with N slider
- Histogram / running-average plot that updates per trial
- Predicted-value overlay (the theory line)
- Per-trial detail toggle (see individual outcomes vs aggregate)
- "Shuffle seed" for reproducibility demonstration

**Worked example: `probability-statistics/01-probability-basics`**
Anchored in an A/B test result. Sample space = `{conversion, no-conversion}` for each visitor. One trial: assign one visitor, see outcome. Many trials: 1,000 visitors at a known true rate of 0.12 — watch the observed rate bounce around and slowly settle near 0.12. What converges: the rate. What doesn't: any individual outcome. Predict vs measured: type in your assumed rate, run, see the gap. Edge: at N=10, the observed rate is wildly off — that's why you need real sample sizes.

**Anti-shape:** stating axioms first, then a static pie chart. Probability is *experienced* through sampling, not seen on a chart.

**Other lessons this archetype fits:**
- `probability-statistics/02-conditional-probability`
- `probability-statistics/04-expected-value-variance`
- `probability-statistics/06-normal-and-clt` (run-the-CLT-yourself is the canonical CLT visualization)
- `number-theory-cryptography/06-hash-functions` (run many hashes, count collisions)

---

## Anti-patterns (do not do)

| Anti-pattern | Why it fails | What to do instead |
|---|---|---|
| **Cosmetic visualization** — a static or drag-only figure that decorates text rather than teaching | Reader could understand the section without the figure → the figure earned no learning lift | Make the widget the primary teaching surface; prose annotates the widget |
| **Term dump** — bullet list of 5+ definitions in a row | No anchor; reader holds 5 abstract names with nothing to point at | Introduce each term *next to* the artifact at the moment the reader can see it |
| **Trade-off table before the slider** — table claims O(V) vs O(V²) up front | Numbers without observed consequence are facts to memorize, not insights | Slider first; table appears after as a recap |
| **Abstract A/B/C/D throughout** | The "why engineers care" hook is broken paragraph by paragraph if you switch to abstract names | Pick one anchored example and keep it for every section |
| **Trailing list of common mistakes** | By the time the reader sees the list, they've already lost momentum | Inline callouts at the section where each mistake would actually happen |
| **Practice on a new example** | Reader's mental model of the artifact they just built isn't activated | Practice on the *learner's own* artifact |
| **Definition-first, intuition-second** | Reader has no foothold for the definition | Intuition / small case first, definition appears as a summary |
| **Multiple anchored examples** (git for one section, npm for another, social network for a third) | Reader context-switches; the "real-world" examples become noise | Pick one and stick with it for the whole lesson |

---

## How to use this doc

**Redesigning an existing lesson:**
1. Read the audit (`plans/lesson-redesign-audit.md`) for this lesson's current score.
2. Pick the archetype (or confirm the one already assigned).
3. Run the decision checklist; answer all six.
4. Use the archetype's section template as the redesign skeleton.
5. Pick widgets from the palette; build new only if the palette is missing what you need.
6. Write the new MDX. Pre-existing prose is a *reference for what concepts to cover*, not a starting structure.
7. Verify against the six pattern properties before opening the PR.

**Authoring a new lesson:**
Same flow, skipping step 1.

**Building a new widget:**
First ask: does an existing widget in `src/components/visualizations/` already cover this? If yes, use it. If no, design the widget against the archetype it serves; document its API in this doc's widget palette section once stable.

---

## Open questions / future work

- **Cross-lesson artifact continuity.** Could `your-app`'s npm dep graph from `graphs-basics` reappear in `bfs-dfs` and `shortest-path`? Possibly powerful, definitely complex. Defer.
- **Predict-before-check as a default.** Should every lesson include at least one "predict before manipulating" widget? Strong pedagogy literature support. Worth a project-wide style decision after a few redesigns land.
- **Accessibility floor.** Keyboard navigation of interactive widgets is currently inconsistent. Separate audit needed.
- **Mobile-first widget rules.** Most current widgets are desktop-first. Pattern-level guidance on touch interaction would prevent each redesign from re-deriving it.
