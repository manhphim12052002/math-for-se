import { useState } from 'react';
import { Mafs, Coordinates, Plot, Theme } from 'mafs';
import 'mafs/core.css';
import { VisualizationContainer } from '../controls/visualization-container';
import { ParameterSlider } from '../controls/parameter-slider';

// Predefined safe function builders — no eval/new Function used
const SAFE_FUNCTIONS: Record<string, (x: number, params: Record<string, number>) => number> = {
  'Math.sin(x)': (x) => Math.sin(x),
  'Math.cos(x)': (x) => Math.cos(x),
  'x * x': (x) => x * x,
  'Math.abs(x)': (x) => Math.abs(x),
  'Math.log(Math.abs(x) + 0.001)': (x) => Math.log(Math.abs(x) + 0.001),
  'a * x': (x, p) => (p['a'] ?? 1) * x,
  'a * Math.sin(b * x)': (x, p) => (p['a'] ?? 1) * Math.sin((p['b'] ?? 1) * x),
  'x * x * x': (x) => x * x * x,
  '1 / (1 + Math.exp(-x))': (x) => 1 / (1 + Math.exp(-x)),
  'Math.exp(-x * x / 2)': (x) => Math.exp(-x * x / 2),
  'Math.sqrt(Math.abs(x))': (x) => Math.sqrt(Math.abs(x)),
  'x * Math.log2(x + 1)': (x) => x > 0 ? x * Math.log2(x + 1) : 0,
  'Math.log2(x + 1)': (x) => Math.log2(Math.abs(x) + 1),
  '2 ** x': (x) => Math.pow(2, x),
  '1': (_x) => 1,
};

interface FunctionDef {
  /** Must be a key in SAFE_FUNCTIONS */
  expression: string;
  color?: string;
  label?: string;
}

interface Parameter {
  name: string;
  min: number;
  max: number;
  default: number;
  step?: number;
}

interface Props {
  functions: FunctionDef[];
  parameters?: Parameter[];
  xRange?: [number, number];
  yRange?: [number, number];
  title?: string;
  height?: number;
}

const COLORS = [Theme.blue, Theme.green, Theme.red, Theme.orange, Theme.violet];

export function FunctionPlotter({
  functions,
  parameters = [],
  xRange = [-5, 5],
  yRange = [-5, 5],
  title,
  height = 350,
}: Props) {
  const [params, setParams] = useState<Record<string, number>>(
    Object.fromEntries(parameters.map((p) => [p.name, p.default]))
  );

  const updateParam = (name: string, value: number) => {
    setParams((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <VisualizationContainer title={title} height={height + parameters.length * 40}>
      <Mafs viewBox={{ x: xRange, y: yRange }} height={height}>
        <Coordinates.Cartesian />
        {functions.map((fn, i) => {
          const evaluator = SAFE_FUNCTIONS[fn.expression];
          if (!evaluator) return null;
          return (
            <Plot.OfX
              key={i}
              y={(x) => evaluator(x, params)}
              color={fn.color ?? COLORS[i % COLORS.length]}
            />
          );
        })}
      </Mafs>
      {parameters.length > 0 && (
        <div className="mt-3 space-y-1">
          {parameters.map((p) => (
            <ParameterSlider
              key={p.name}
              label={p.name}
              min={p.min}
              max={p.max}
              step={p.step ?? 0.1}
              value={params[p.name] ?? p.default}
              onChange={(v) => updateParam(p.name, v)}
            />
          ))}
        </div>
      )}
    </VisualizationContainer>
  );
}
