import React, { useEffect, useState, useCallback } from 'react';
import { buildBezierPath, type ActiveTrace, type Point2D } from '../utils/traceConnector';

interface TraceOverlayProps {
  traces: ActiveTrace[];
}

interface RenderedCurve {
  key: string;
  d: string;
  color: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

function getBorderAnchors(r1: DOMRect, r2: DOMRect): { start: Point2D; end: Point2D } {
  const cx1 = r1.left + r1.width / 2;
  const cy1 = r1.top + r1.height / 2;
  const cx2 = r2.left + r2.width / 2;
  const cy2 = r2.top + r2.height / 2;
  const dx = cx2 - cx1;
  const dy = cy2 - cy1;

  if (Math.abs(dy) > 16) {
    return {
      start: dy > 0 ? { x: cx1, y: r1.bottom + 1 } : { x: cx1, y: r1.top - 1 },
      end: dy > 0 ? { x: cx2, y: r2.top - 1 } : { x: cx2, y: r2.bottom + 1 },
    };
  }

  return {
    start: dx >= 0 ? { x: r1.right + 1, y: cy1 } : { x: r1.left - 1, y: cy1 },
    end: dx >= 0 ? { x: r2.left - 1, y: cy2 } : { x: r2.right + 1, y: cy2 },
  };
}

export const TraceOverlay: React.FC<TraceOverlayProps> = ({ traces }) => {
  const [curves, setCurves] = useState<RenderedCurve[]>([]);
  const [viewport, setViewport] = useState({ width: 0, height: 0 });

  const recompute = useCallback(() => {
    if (typeof window === 'undefined') return;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    setViewport({ width: vw, height: vh });

    if (traces.length === 0) {
      setCurves([]);
      return;
    }

    const nextCurves: RenderedCurve[] = [];
    const seenEdgeKeys = new Set<string>();
    const domPairMap = new WeakMap<HTMLElement, WeakSet<HTMLElement>>();

    const hasDomPair = (a: HTMLElement, b: HTMLElement) => domPairMap.get(a)?.has(b) ?? false;
    const markDomPair = (a: HTMLElement, b: HTMLElement) => {
      let set = domPairMap.get(a);
      if (!set) {
        set = new WeakSet<HTMLElement>();
        domPairMap.set(a, set);
      }
      set.add(b);
    };

    const pushCurve = (key: string, fromEl: HTMLElement, toEl: HTMLElement, color: string) => {
      if (fromEl === toEl || hasDomPair(fromEl, toEl)) return;
      const r1 = fromEl.getBoundingClientRect();
      const r2 = toEl.getBoundingClientRect();
      if (r1.width === 0 || r2.width === 0) return;

      // Skip curves whose endpoints are both clipped off the same vertical edge of the viewport
      if ((r1.bottom < 0 && r2.bottom < 0) || (r1.top > vh && r2.top > vh)) return;

      const { start, end } = getBorderAnchors(r1, r2);
      if (Math.hypot(end.x - start.x, end.y - start.y) < 3) return;

      markDomPair(fromEl, toEl);
      nextCurves.push({
        key,
        d: buildBezierPath(start, end),
        color,
        x1: start.x,
        y1: start.y,
        x2: end.x,
        y2: end.y,
      });
    };

    const pickPrimaryEl = (id: string, els: HTMLElement[]): HTMLElement =>
      els.find((el) => el.closest('[data-step-result-id]')?.getAttribute('data-step-result-id') === id) ?? els[0];

    for (const trace of traces) {
      for (const edge of trace.edges) {
        const pairKey = `${trace.sourceId}:${edge.from}->${edge.to}`;
        if (seenEdgeKeys.has(pairKey)) continue;
        seenEdgeKeys.add(pairKey);

        const fromEls = Array.from(
          document.querySelectorAll<HTMLElement>(`[data-trace-id="${CSS.escape(edge.from)}"]`)
        );
        const toEls = Array.from(
          document.querySelectorAll<HTMLElement>(`[data-trace-id="${CSS.escape(edge.to)}"]`)
        );
        if (fromEls.length === 0 || toEls.length === 0) continue;

        const sourceEl = pickPrimaryEl(edge.from, fromEls);
        const targetEl = pickPrimaryEl(edge.to, toEls);

        const stepCard = targetEl.closest<HTMLElement>('[data-step-result-id]');
        if (stepCard) {
          const localFromEls = fromEls.filter((el) => el.closest('[data-step-result-id]') === stepCard);
          if (localFromEls.length > 0) {
            // Link primary definition (e.g. Weight/Matrix cell/Previous Step) -> inline term in this step -> Step result badge
            if (sourceEl !== localFromEls[0]) {
              pushCurve(`${pairKey}-def`, sourceEl, localFromEls[0], trace.color);
            }
            pushCurve(`${pairKey}-local`, localFromEls[0], targetEl, trace.color);
          } else {
            // Term/Parameter not repeated inline in this step: connect primary source directly to the step result badge
            pushCurve(`${pairKey}-direct`, sourceEl, targetEl, trace.color);
          }
        } else {
          pushCurve(`${pairKey}-direct`, sourceEl, targetEl, trace.color);
        }
      }

      // Connect additional occurrences of the clicked token (e.g. Step Result Badge -> Conclusion, Term -> Explanation)
      // directly from its primary element without chaining unrelated inline appearances across steps
      const occKey = `${trace.sourceId}:same`;
      if (!seenEdgeKeys.has(occKey)) {
        seenEdgeKeys.add(occKey);
        const els = Array.from(
          document.querySelectorAll<HTMLElement>(`[data-trace-id="${CSS.escape(trace.sourceId)}"]`)
        );
        if (els.length > 1) {
          const primaryEl = pickPrimaryEl(trace.sourceId, els);
          for (let i = 0; i < els.length; i++) {
            if (els[i] !== primaryEl) {
              pushCurve(`${occKey}-${i}`, primaryEl, els[i], trace.color);
            }
          }
        }
      }
    }

    setCurves(nextCurves);
  }, [traces]);

  useEffect(() => {
    let rafId = 0;
    const schedule = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(recompute);
    };

    schedule();
    window.addEventListener('scroll', schedule, { passive: true, capture: true });
    window.addEventListener('resize', schedule, { passive: true });

    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', schedule, { capture: true });
      window.removeEventListener('resize', schedule);
      observer.disconnect();
    };
  }, [recompute]);

  if (traces.length === 0 || curves.length === 0) {
    return null;
  }

  return (
    <svg
      aria-hidden="true"
      data-testid="trace-overlay-svg"
      data-active-lines={curves.length}
      className="fixed inset-0 pointer-events-none z-30 trace-overlay-svg"
      width={viewport.width}
      height={viewport.height}
      viewBox={`0 0 ${viewport.width} ${viewport.height}`}
    >
      {curves.map((c) => (
        <g key={c.key}>
          <path
            d={c.d}
            fill="none"
            stroke={c.color}
            strokeWidth={1.75}
            strokeLinecap="round"
          />
          <circle cx={c.x1} cy={c.y1} r={2.25} fill={c.color} />
          <circle cx={c.x2} cy={c.y2} r={2.5} fill={c.color} />
        </g>
      ))}
    </svg>
  );
};
