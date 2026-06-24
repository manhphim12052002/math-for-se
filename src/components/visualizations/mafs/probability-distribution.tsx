import { useState } from 'react';
import { Mafs, Coordinates, Plot, Theme } from 'mafs';
import 'mafs/core.css';
import { VisualizationContainer } from '../controls/visualization-container';
import { ParameterSlider } from '../controls/parameter-slider';

interface Props {
  title?: string;
  /** Currently only 'normal' is implemented; reserved for future distribution types */
  type?: 'normal' | 'exponential';
}

/** Normal PDF: f(x) = (1 / (σ√2π)) * exp(-(x-μ)² / (2σ²)) */
function normalPdf(x: number, mu: number, sigma: number): number {
  return (
    (1 / (sigma * Math.sqrt(2 * Math.PI))) *
    Math.exp(-0.5 * ((x - mu) / sigma) ** 2)
  );
}

export function ProbabilityDistribution({
  title = 'Normal Distribution',
  // Reserved for future: exponential, uniform, etc.
  type: _type = 'normal',
}: Props) {
  const [mu, setMu] = useState(0);
  const [sigma, setSigma] = useState(1);

  const peak = normalPdf(mu, mu, sigma);
  const maxY = peak * 1.2;

  return (
    <VisualizationContainer title={title} height={440}>
      <Mafs viewBox={{ x: [-5, 5], y: [-0.05, maxY] }} height={350}>
        <Coordinates.Cartesian />
        <Plot.OfX y={(x) => normalPdf(x, mu, sigma)} color={Theme.blue} />
      </Mafs>
      <div className="mt-3 space-y-1">
        <ParameterSlider
          label="μ (mean)"
          min={-3}
          max={3}
          step={0.1}
          value={mu}
          onChange={setMu}
        />
        <ParameterSlider
          label="σ (std dev)"
          min={0.2}
          max={3}
          step={0.1}
          value={sigma}
          onChange={setSigma}
        />
      </div>
      <p className="text-xs text-muted-foreground mt-2 text-center">
        μ = {mu.toFixed(1)}, σ = {sigma.toFixed(1)}, peak = {peak.toFixed(3)}
      </p>
    </VisualizationContainer>
  );
}
