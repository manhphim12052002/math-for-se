import { useRef, useEffect } from 'react';
import * as d3 from 'd3';
import { VisualizationContainer } from '../controls/visualization-container';

interface TreeNode {
  name: string;
  value?: string | number;
  children?: TreeNode[];
}

interface Props {
  data: TreeNode;
  width?: number;
  height?: number;
  title?: string;
  orientation?: 'horizontal' | 'vertical';
}

export function TreeLayout({
  data,
  width = 600,
  height = 400,
  title,
  orientation = 'vertical',
}: Props) {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();

    const margin = { top: 40, right: 40, bottom: 40, left: 40 };
    const innerW = width - margin.left - margin.right;
    const innerH = height - margin.top - margin.bottom;

    const g = svg
      .append('g')
      .attr('transform', `translate(${margin.left},${margin.top})`);

    const root = d3.hierarchy(data);
    const treeLayout = d3.tree<TreeNode>().size(
      orientation === 'vertical' ? [innerW, innerH] : [innerH, innerW]
    );

    treeLayout(root);

    // Draw links as cubic bezier curves
    g.append('g')
      .selectAll('path')
      .data(root.links())
      .join('path')
      .attr('d', (d) => {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const s = d.source as any;
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const t = d.target as any;
        const [sx, sy] = orientation === 'vertical' ? [s.x, s.y] : [s.y, s.x];
        const [tx, ty] = orientation === 'vertical' ? [t.x, t.y] : [t.y, t.x];
        return `M${sx},${sy}C${sx},${(sy + ty) / 2} ${tx},${(sy + ty) / 2} ${tx},${ty}`;
      })
      .attr('fill', 'none')
      .attr('stroke', '#374151')
      .attr('stroke-width', 1.5);

    // Draw node groups (circle + label)
    const nodeG = g
      .append('g')
      .selectAll('g')
      .data(root.descendants())
      .join('g')
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      .attr('transform', (d: any) =>
        orientation === 'vertical'
          ? `translate(${d.x},${d.y})`
          : `translate(${d.y},${d.x})`
      );

    nodeG
      .append('circle')
      .attr('r', 18)
      .attr('fill', (d) => (d.depth === 0 ? '#6366f1' : d.children ? '#374151' : '#1f2937'))
      .attr('stroke', '#6366f1')
      .attr('stroke-width', 1.5);

    nodeG
      .append('text')
      .attr('text-anchor', 'middle')
      .attr('dominant-baseline', 'central')
      .attr('fill', 'white')
      .attr('font-size', '11px')
      .attr('font-weight', '500')
      .text((d) => d.data.name);
  }, [data, width, height, orientation]);

  return (
    <VisualizationContainer title={title} height={height + 20}>
      <svg ref={svgRef} width={width} height={height} style={{ height }} className="max-w-full" />
    </VisualizationContainer>
  );
}
