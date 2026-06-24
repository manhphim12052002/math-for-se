import { useRef, type RefObject } from 'react';

/**
 * Returns a typed ref for SVG elements used with D3.
 * Centralizes the SVGSVGElement ref creation pattern across D3 components.
 */
export function useSvgRef(): RefObject<SVGSVGElement> {
  return useRef<SVGSVGElement>(null);
}

/**
 * Removes all child nodes from an SVG element.
 * Call at the start of each D3 useEffect to prevent stale DOM accumulation.
 */
export function cleanupD3(svg: SVGSVGElement): void {
  while (svg.firstChild) {
    svg.removeChild(svg.firstChild);
  }
}
