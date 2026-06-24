import { useRef, useEffect } from 'react';
import * as d3 from 'd3';
import { VisualizationContainer } from '../controls/visualization-container';

interface GraphNode {
  id: string;
  label: string;
  group?: number;
}

interface GraphEdge {
  source: string;
  target: string;
  weight?: number;
  label?: string;
}

interface Props {
  nodes: GraphNode[];
  edges: GraphEdge[];
  directed?: boolean;
  weighted?: boolean;
  interactive?: boolean;
  highlightPath?: string[];
  width?: number;
  height?: number;
  title?: string;
}

const GROUP_COLORS = ['#6366f1', '#f59e0b', '#10b981', '#ef4444', '#8b5cf6'];

export function ForceDirectedGraph({
  nodes,
  edges,
  directed = false,
  weighted = false,
  interactive = true,
  highlightPath = [],
  width = 600,
  height = 400,
  title,
}: Props) {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current || nodes.length === 0) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();

    // Arrow marker for directed graphs
    if (directed) {
      svg
        .append('defs')
        .append('marker')
        .attr('id', 'fdg-arrow')
        .attr('viewBox', '0 -5 10 10')
        .attr('refX', 20)
        .attr('refY', 0)
        .attr('markerWidth', 6)
        .attr('markerHeight', 6)
        .attr('orient', 'auto')
        .append('path')
        .attr('d', 'M0,-5L10,0L0,5')
        .attr('fill', '#6b7280');
    }

    // Clone nodes/edges so D3 can mutate without affecting props
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const simNodes: any[] = nodes.map((n) => ({ ...n, x: width / 2, y: height / 2 }));
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const simEdges: any[] = edges.map((e) => ({ ...e }));

    const simulation = d3
      .forceSimulation(simNodes)
      .force(
        'link',
        d3
          .forceLink(simEdges)
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          .id((d: any) => d.id)
          .distance(80)
      )
      .force('charge', d3.forceManyBody().strength(-200))
      .force('center', d3.forceCenter(width / 2, height / 2))
      .force('collision', d3.forceCollide(30));

    // Draw edges
    const link = svg
      .append('g')
      .selectAll('line')
      .data(simEdges)
      .join('line')
      .attr('stroke', '#374151')
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      .attr('stroke-width', (d: any) => (weighted && d.weight ? Math.sqrt(d.weight) : 1.5))
      .attr('marker-end', directed ? 'url(#fdg-arrow)' : null);

    // Edge weight labels (only rendered when weighted=true)
    const edgeLabel = weighted
      ? svg
          .append('g')
          .selectAll('text')
          .data(simEdges)
          .join('text')
          .attr('text-anchor', 'middle')
          .attr('fill', '#9ca3af')
          .attr('font-size', '10px')
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          .text((d: any) => d.weight ?? '')
      : null;

    // Draw nodes
    const node = svg
      .append('g')
      .selectAll('circle')
      .data(simNodes)
      .join('circle')
      .attr('r', 16)
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      .attr('fill', (d: any) => {
        if (highlightPath.includes(d.id)) return '#f59e0b';
        return GROUP_COLORS[(d.group ?? 0) % GROUP_COLORS.length];
      })
      .attr('stroke', '#1f2937')
      .attr('stroke-width', 2)
      .style('cursor', interactive ? 'grab' : 'default');

    // Node labels
    const label = svg
      .append('g')
      .selectAll('text')
      .data(simNodes)
      .join('text')
      .attr('text-anchor', 'middle')
      .attr('dominant-baseline', 'central')
      .attr('fill', 'white')
      .attr('font-size', '12px')
      .attr('font-weight', '600')
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      .text((d: any) => d.label);

    // Drag behavior for interactive mode
    if (interactive) {
      const drag = d3
        .drag<SVGCircleElement, any>() // eslint-disable-line @typescript-eslint/no-explicit-any
        .on('start', (event, d) => {
          if (!event.active) simulation.alphaTarget(0.3).restart();
          d.fx = d.x;
          d.fy = d.y;
        })
        .on('drag', (event, d) => {
          d.fx = event.x;
          d.fy = event.y;
        })
        .on('end', (event, d) => {
          if (!event.active) simulation.alphaTarget(0);
          d.fx = null;
          d.fy = null;
        });
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (node as any).call(drag);
    }

    // Update positions on each simulation tick
    simulation.on('tick', () => {
      link
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        .attr('x1', (d: any) => d.source.x)
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        .attr('y1', (d: any) => d.source.y)
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        .attr('x2', (d: any) => d.target.x)
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        .attr('y2', (d: any) => d.target.y);

      if (edgeLabel) {
        edgeLabel
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          .attr('x', (d: any) => (d.source.x + d.target.x) / 2)
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          .attr('y', (d: any) => (d.source.y + d.target.y) / 2);
      }

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      node.attr('cx', (d: any) => d.x).attr('cy', (d: any) => d.y);
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      label.attr('x', (d: any) => d.x).attr('y', (d: any) => d.y);
    });

    return () => { simulation.stop(); };
  }, [nodes, edges, directed, weighted, interactive, highlightPath, width, height]);

  return (
    <VisualizationContainer title={title} height={height + 20}>
      <svg ref={svgRef} width={width} height={height} style={{ height }} className="max-w-full" />
    </VisualizationContainer>
  );
}
