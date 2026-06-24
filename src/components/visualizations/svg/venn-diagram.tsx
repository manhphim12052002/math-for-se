import { useState } from 'react';
import { VisualizationContainer } from '../controls/visualization-container';

type Region = 'A' | 'B' | 'intersection' | 'union' | 'difference-AB' | 'difference-BA' | 'none';

interface Props {
  title?: string;
  setA?: string;
  setB?: string;
  highlight?: Region;
  interactive?: boolean;
}

const CIRCLE_A = { cx: 160, cy: 150, r: 100 };
const CIRCLE_B = { cx: 260, cy: 150, r: 100 };
const VIEW_BOX = '0 0 420 300';

// Colors for each region
const REGION_COLORS: Record<Region, { a: string; b: string; intersection: string }> = {
  'A':            { a: 'rgba(99,102,241,0.45)',  b: 'transparent',              intersection: 'rgba(99,102,241,0.45)' },
  'B':            { a: 'transparent',             b: 'rgba(16,185,129,0.45)',    intersection: 'rgba(16,185,129,0.45)' },
  'intersection': { a: 'transparent',             b: 'transparent',              intersection: 'rgba(168,85,247,0.55)' },
  'union':        { a: 'rgba(99,102,241,0.30)',   b: 'rgba(16,185,129,0.30)',    intersection: 'rgba(168,85,247,0.35)' },
  'difference-AB':{ a: 'rgba(99,102,241,0.45)',   b: 'transparent',              intersection: 'transparent' },
  'difference-BA':{ a: 'transparent',             b: 'rgba(16,185,129,0.45)',    intersection: 'transparent' },
  'none':         { a: 'rgba(99,102,241,0.15)',   b: 'rgba(16,185,129,0.15)',    intersection: 'rgba(168,85,247,0.20)' },
};

const REGION_LABELS: Record<Region, string> = {
  'A': 'A only',
  'B': 'B only',
  'intersection': 'A ∩ B',
  'union': 'A ∪ B',
  'difference-AB': 'A \\ B',
  'difference-BA': 'B \\ A',
  'none': '—',
};

export function VennDiagram({
  title,
  setA = 'A',
  setB = 'B',
  highlight = 'none',
  interactive = true,
}: Props) {
  const [active, setActive] = useState<Region>(highlight);

  const colors = REGION_COLORS[active];

  const handleClick = (region: Region) => {
    if (!interactive) return;
    setActive((prev) => (prev === region ? 'none' : region));
  };

  return (
    <VisualizationContainer title={title} height={330}>
      <svg
        viewBox={VIEW_BOX}
        className="w-full h-full"
        aria-label={title ?? 'Venn Diagram'}
      >
        <defs>
          {/* Clip A-only: inside A, outside B */}
          <clipPath id="clip-a-only">
            <circle cx={CIRCLE_A.cx} cy={CIRCLE_A.cy} r={CIRCLE_A.r} />
          </clipPath>
          {/* Clip intersection via circle B mask */}
          <mask id="mask-b-outside">
            <rect width="420" height="300" fill="white" />
            <circle cx={CIRCLE_B.cx} cy={CIRCLE_B.cy} r={CIRCLE_B.r} fill="black" />
          </mask>
        </defs>

        {/* A-only region (inside A, masked outside B) */}
        <circle
          cx={CIRCLE_A.cx} cy={CIRCLE_A.cy} r={CIRCLE_A.r}
          fill={colors.a}
          mask="url(#mask-b-outside)"
          style={interactive ? { cursor: 'pointer' } : {}}
          onClick={() => handleClick('difference-AB')}
        />

        {/* B-only region (inside B, masked outside A) */}
        <circle
          cx={CIRCLE_B.cx} cy={CIRCLE_B.cy} r={CIRCLE_B.r}
          fill={colors.b}
          style={interactive ? { cursor: 'pointer' } : {}}
          onClick={() => handleClick('difference-BA')}
        />

        {/* Intersection region (inside A, clipped to B) */}
        <circle
          cx={CIRCLE_B.cx} cy={CIRCLE_B.cy} r={CIRCLE_B.r}
          fill={colors.intersection}
          clipPath="url(#clip-a-only)"
          style={interactive ? { cursor: 'pointer' } : {}}
          onClick={() => handleClick('intersection')}
        />

        {/* Circle outlines */}
        <circle cx={CIRCLE_A.cx} cy={CIRCLE_A.cy} r={CIRCLE_A.r} fill="none" stroke="#6366f1" strokeWidth="2" />
        <circle cx={CIRCLE_B.cx} cy={CIRCLE_B.cy} r={CIRCLE_B.r} fill="none" stroke="#10b981" strokeWidth="2" />

        {/* Set labels */}
        <text x="110" y="155" textAnchor="middle" fontSize="16" fontWeight="600" fill="#6366f1">{setA}</text>
        <text x="310" y="155" textAnchor="middle" fontSize="16" fontWeight="600" fill="#10b981">{setB}</text>
      </svg>

      {/* Legend */}
      {interactive && (
        <div className="mt-2 flex flex-wrap gap-2 justify-center text-xs text-muted-foreground">
          {(['difference-AB', 'intersection', 'difference-BA', 'union', 'none'] as Region[]).map((r) => (
            <button
              key={r}
              onClick={() => handleClick(r)}
              className={`px-2 py-0.5 rounded border transition-colors ${
                active === r ? 'border-primary text-primary font-medium' : 'border-border hover:border-primary/50'
              }`}
            >
              {REGION_LABELS[r]}
            </button>
          ))}
        </div>
      )}
    </VisualizationContainer>
  );
}
