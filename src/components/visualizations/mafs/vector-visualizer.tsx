import { Mafs, Coordinates, Vector, Theme } from 'mafs';
import 'mafs/core.css';
import { VisualizationContainer } from '../controls/visualization-container';

interface VectorDef {
  tip: [number, number];
  tail?: [number, number];
  color?: string;
  label?: string;
}

interface Props {
  vectors: VectorDef[];
  showAddition?: boolean;
  title?: string;
  range?: number;
}

const COLORS = [Theme.blue, Theme.green, Theme.red, Theme.orange, Theme.violet];

export function VectorVisualizer({ vectors, showAddition = false, title, range = 5 }: Props) {
  const sumX = vectors.reduce((s, v) => s + v.tip[0], 0);
  const sumY = vectors.reduce((s, v) => s + v.tip[1], 0);

  return (
    <VisualizationContainer title={title} height={380}>
      <Mafs viewBox={{ x: [-range, range], y: [-range, range] }} height={350}>
        <Coordinates.Cartesian />
        {vectors.map((v, i) => (
          <Vector
            key={i}
            tail={v.tail ?? [0, 0]}
            tip={v.tip}
            color={v.color ?? COLORS[i % COLORS.length]}
          />
        ))}
        {showAddition && (
          <Vector tail={[0, 0]} tip={[sumX, sumY]} color={Theme.pink} />
        )}
      </Mafs>
    </VisualizationContainer>
  );
}
