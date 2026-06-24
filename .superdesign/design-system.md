# Math for SE — Design System: "Playful Rigor"

## Product Context
An interactive learning platform teaching mathematics to software engineers.
Topics: Linear Algebra, Calculus, Probability & Statistics, Number Theory &
Cryptography, Discrete Math, Algorithm Complexity. Each lesson mixes prose,
LaTeX math (KaTeX), runnable code, interactive visualizations, and quizzes.
The lesson reading page is the core experience (90% of time spent here).

## Design Direction
**Modern & playful — "Brilliant.org energy."** Bold, friendly, colorful, and
motivating. The opposite of a dry textbook. Learning should feel like a game
worth coming back to. Confident color, generous rounding, soft depth, lively
micro-interactions, and clear gamified progress — while keeping long-form
reading comfortable and math/code perfectly legible.

## Color
Vivid, energetic, accessible (WCAG AA for text). Each math topic owns an accent
color used for spines, rings, chips, and highlights.

### Light mode
- Background: `#FBFAFF` (soft off-white with a hint of violet)
- Surface / card: `#FFFFFF`
- Elevated surface: `#F4F2FE`
- Text primary: `#1A1633`
- Text muted: `#6B6790`
- Border / hairline: `#E9E6F5`

### Dark mode
- Background: `#13111F`
- Surface / card: `#1C1930`
- Elevated surface: `#252041`
- Text primary: `#F2F0FA`
- Text muted: `#A7A2C4`
- Border / hairline: `#2E2A47`

### Brand + topic accents (use on both themes)
- Primary (brand / Linear Algebra): Indigo `#6C5CE7`
- Calculus: Coral `#FF6B6B`
- Probability & Statistics: Teal `#12B8A6`
- Number Theory & Crypto: Amber `#F7A823`
- Discrete Math: Violet-Pink `#E056A8`
- Algorithm Complexity: Sky `#3DA5F4`
- Success / correct: Emerald `#22C55E`
- Warning / intermediate: Amber `#F59E0B`
- Error / advanced: Rose `#F43F5E`

### Gradients (playful flourishes — heroes, progress fills, badges)
- Brand gradient: `linear-gradient(135deg, #6C5CE7 0%, #A66BFF 100%)`
- Per-topic gradient: 135deg from the topic accent to a +12% lighter tint.

## Typography
- Display / headings: **"Space Grotesk"** (techy-playful geometric with friendly
  quirks, weights 500–700). Modern and engineer-credible; slightly tight
  tracking on large sizes.
- Body / reading: **"Inter"** (400/500/600). Reading column 17–18px, line-height
  ~1.75 for comfort.
- Mono / code & inline variables: **"JetBrains Mono"**.
- Math: KaTeX default; block equations centered in a tinted "math card"
  (elevated surface, rounded, subtle topic-tinted left edge). Keep KaTeX legible
  and high-contrast in both themes.
- Scale: H1 36–40 / H2 26–28 / H3 20 / body 17. Generous heading top-margins.

## Shape, Depth & Spacing
- Radius: cards/playgrounds **20px**, buttons/inputs **12px**, chips/pills
  **full (999px)**. Rounded and soft everywhere.
- Shadows: soft, low-opacity, slightly colored — e.g.
  `0 8px 24px -8px rgba(108,92,231,0.18)`. No harsh black shadows.
- Spacing scale: 4 / 8 / 12 / 16 / 24 / 32 / 48 / 64. Roomy padding inside cards
  (24–28px). Whitespace is part of the brand.
- Borders: 1px hairlines; topic-colored accents are 3–4px (spines, active rails).

## Iconography
**Lucide line icons only — no emojis anywhere.** Consistent 1.5–2px stroke,
rounded line caps. In code these are the `lucide-react` package; in static
mockups use inline SVG in the Lucide style.
- Topics carry a distinct accent-colored line icon:
  - Linear Algebra → `grid-3x3` (indigo)
  - Calculus → `sigma` / `function-square` (coral)
  - Probability & Statistics → `dices` (teal)
  - Number Theory & Crypto → `lock` (amber)
  - Discrete Math → `network` / `share-2` (violet-pink)
  - Algorithm Complexity → `gauge` (sky)
- UI chrome icons: `search`, `bar-chart-3` (progress), `check` / `check-circle`
  (completion), `chevron-right` (breadcrumbs/nav), `arrow-left` / `arrow-right`
  (prev/next), `clock` (time), `moon` / `sun` (theme), `copy` (code), `flame`
  (streak), `lightbulb` (tip callout), `triangle-alert` (warning callout).
- Icons inherit the topic/accent color where meaningful; otherwise muted text
  color. Never mix emojis with the line-icon set.

## Component Style
- **Buttons**: pill or 12px-rounded, solid brand/topic fill with white text for
  primary; soft tinted background for secondary. Springy hover (lift + slight
  scale). Clear focus ring in accent color.
- **Chips / badges**: full-rounded pills. Difficulty = colored soft-fill pill
  (beginner=emerald, intermediate=amber, advanced=rose). Tags = muted soft pills.
- **Cards**: white/surface, 20px radius, soft colored shadow, generous padding.
- **Sidebar nav**: rounded item rows; active lesson uses a filled topic-color
  pill; topic groups show a topic line icon + a small progress ring or "x/y"
  badge. Completed lessons show a `check` line icon.
- **Progress (gamified)**: circular progress rings and gradient-filled bars in
  topic colors. Celebrate completion (check burst / subtle confetti vibe).
- **Math cards**: block equations sit in an elevated, rounded, topic-tinted
  panel so they feel like first-class objects, not raw text.
- **Code blocks**: dark rounded panel (even in light mode), JetBrains Mono, a
  small language tag chip, copy affordance.
- **Callouts**: rounded tinted panels with a Lucide line-icon lead (`lightbulb`
  for "Why engineers care"/tips, `triangle-alert` for warnings).
- **Quizzes**: friendly card with big tappable options, instant color feedback
  (emerald correct / rose incorrect), encouraging microcopy.

## Motion
- Springy, quick (150–250ms), ease-out. Hover lifts on cards/buttons.
- Reading progress bar animates as you scroll. Progress rings animate on fill.
- Subtle entrance fades for content blocks. Never distracting during reading.

## Tone
Encouraging, concrete, a little fun. Microcopy like "Done with this concept?",
"Nice — you nailed it." Engineer-credible (real code, real applications) but
never intimidating.

## Hard Constraints
Use ONLY the fonts (Space Grotesk, Inter, JetBrains Mono), the colors, the
spacing scale, the radii, the shadow style, and the Lucide line-icon set defined
above — no emojis anywhere. Maintain WCAG AA contrast for all text. Keep
long-form reading comfortable and math/code legible in both light and dark mode.
