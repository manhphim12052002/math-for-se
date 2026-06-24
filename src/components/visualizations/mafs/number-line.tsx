import { Mafs, Coordinates, Point, Theme } from 'mafs';
import 'mafs/core.css';
import { VisualizationContainer } from '../controls/visualization-container';

interface MarkedPoint {
  value: number;
  label?: string;
  color?: string;
}

interface Props {
  range?: [number, number];
  points?: MarkedPoint[];
  title?: string;
}

/** Map color name strings to Theme color values */
const COLOR_MAP: Record<string, string> = {
  blue: Theme.blue,
  red: Theme.red,
  green: Theme.green,
  orange: Theme.orange,
  violet: Theme.violet,
};

export function NumberLine({ range = [-10, 10], points = [], title }: Props) {
  return (
    <VisualizationContainer title={title} height={180}>
      <Mafs viewBox={{ x: range, y: [-1, 1] }} height={150}>
        {/* Show only the x-axis; suppress y-axis for number line display */}
        <Coordinates.Cartesian yAxis={false} />
        {points.map((p, i) => (
          <Point
            key={i}
            x={p.value}
            y={0}
            color={COLOR_MAP[p.color ?? 'blue'] ?? Theme.blue}
          />
        ))}
      </Mafs>
    </VisualizationContainer>
  );
}
