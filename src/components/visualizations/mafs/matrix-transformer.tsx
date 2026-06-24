import { useState } from 'react';
import { Mafs, Coordinates, Polygon, Theme } from 'mafs';
import 'mafs/core.css';
import { VisualizationContainer } from '../controls/visualization-container';
import { ParameterSlider } from '../controls/parameter-slider';

interface Props {
  title?: string;
}

// Unit square vertices (origin-anchored)
const UNIT_SQUARE: [number, number][] = [
  [0, 0],
  [1, 0],
  [1, 1],
  [0, 1],
];

export function MatrixTransformer({ title = 'Matrix Transformation' }: Props) {
  const [a, setA] = useState(1);
  const [b, setB] = useState(0);
  const [c, setC] = useState(0);
  const [d, setD] = useState(1);

  // Apply 2x2 matrix [[a,b],[c,d]] to a point
  const applyMatrix = ([x, y]: [number, number]): [number, number] => [
    a * x + b * y,
    c * x + d * y,
  ];

  const transformedSquare = UNIT_SQUARE.map(applyMatrix) as [number, number][];
  const det = a * d - b * c;

  return (
    <VisualizationContainer title={title} height={520}>
      <Mafs viewBox={{ x: [-4, 4], y: [-4, 4] }} height={350}>
        <Coordinates.Cartesian />
        {/* Original unit square — blue, lightly filled */}
        <Polygon points={UNIT_SQUARE} color={Theme.blue} fillOpacity={0.1} />
        {/* Transformed square — red, more visible fill */}
        <Polygon points={transformedSquare} color={Theme.red} fillOpacity={0.2} />
      </Mafs>

      <div className="mt-3 grid grid-cols-2 gap-x-4">
        <div>
          <p className="text-xs text-muted-foreground mb-1 font-mono">Row 1: [a, b]</p>
          <ParameterSlider label="a" min={-3} max={3} step={0.1} value={a} onChange={setA} />
          <ParameterSlider label="b" min={-3} max={3} step={0.1} value={b} onChange={setB} />
        </div>
        <div>
          <p className="text-xs text-muted-foreground mb-1 font-mono">Row 2: [c, d]</p>
          <ParameterSlider label="c" min={-3} max={3} step={0.1} value={c} onChange={setC} />
          <ParameterSlider label="d" min={-3} max={3} step={0.1} value={d} onChange={setD} />
        </div>
      </div>
      <p className="mt-2 text-xs text-muted-foreground font-mono text-center">
        Matrix: [[{a.toFixed(1)}, {b.toFixed(1)}], [{c.toFixed(1)}, {d.toFixed(1)}]] | det ={' '}
        {det.toFixed(2)}
      </p>
    </VisualizationContainer>
  );
}
