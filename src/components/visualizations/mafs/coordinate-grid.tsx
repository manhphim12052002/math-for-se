import { Mafs, Coordinates } from 'mafs';
import 'mafs/core.css';
import { type ReactNode } from 'react';

interface Props {
  xRange?: [number, number];
  yRange?: [number, number];
  height?: number;
  children?: ReactNode;
}

export function CoordinateGrid({
  xRange = [-5, 5],
  yRange = [-5, 5],
  height = 350,
  children,
}: Props) {
  return (
    <Mafs viewBox={{ x: xRange, y: yRange }} height={height}>
      <Coordinates.Cartesian />
      {children}
    </Mafs>
  );
}
