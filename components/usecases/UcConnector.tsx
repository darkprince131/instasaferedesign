"use client";

import { useEffect, useState, type RefObject } from "react";

/* ============================================================
   UcConnector — the line that says "this reaches that".

   It measures two DOM anchors and draws between them in a single SVG
   layered over the whole stage, because the two ends live in different
   stacking contexts (one is inside a transformed screen, the other is
   in a panel) and no single parent can hold a line between them.

   THE STATES ARE THE ARGUMENT, not decoration:
     active   the reach that exists now — the one orange thing on screen
     ghost    a reach that is available but not being used
     blocked  a reach that stops short, ending in a stop cap. It never
              touches the target, because the target was never reached.

   The path is an elbow, not a bezier: the site's dashed-rail language
   is orthogonal, and a curve here would read as a different system.
   Draw-on is suppressed under prefers-reduced-motion — the end state
   renders immediately, which is also what the static export shows.
   ============================================================ */

export type ConnectorState = "active" | "ghost" | "blocked";

export type ConnectorSpec = {
  from: string;
  to: string;
  state: ConnectorState;
};

type Props = {
  /** the element both anchor lookups and coordinates are relative to */
  scopeRef: RefObject<HTMLElement | null>;
  links: ConnectorSpec[];
  /** re-measure when this changes (layout-affecting state) */
  deps?: unknown[];
};

type Line = ConnectorSpec & { d: string; capD?: string };

export function UcConnector({ scopeRef, links, deps = [] }: Props) {
  const [lines, setLines] = useState<Line[]>([]);
  const [box, setBox] = useState({ w: 0, h: 0 });

  useEffect(() => {
    const scope = scopeRef.current;
    if (!scope) return;

    const measure = () => {
      const root = scope.getBoundingClientRect();
      setBox({ w: root.width, h: root.height });

      const at = (name: string) => {
        const el = scope.querySelector<HTMLElement>(`[data-uc-anchor="${name}"]`);
        if (!el) return null;
        const r = el.getBoundingClientRect();
        return { x: r.left - root.left, y: r.top - root.top, w: r.width, h: r.height };
      };

      setLines(
        links.flatMap((link) => {
          const a = at(link.from);
          const b = at(link.to);
          if (!a || !b) return [];

          /* leave the source from whichever side faces the target, and
             enter the target on its facing side */
          const goingRight = b.x > a.x;
          const sx = goingRight ? a.x + a.w : a.x;
          const sy = a.y + a.h / 2;
          const ex = goingRight ? b.x : b.x + b.w;
          const ey = b.y + b.h / 2;

          const mid = sx + (ex - sx) * 0.55;
          if (link.state === "blocked") {
            /* stops at the elbow and never turns toward the target */
            const stop = sx + (ex - sx) * 0.42;
            return [{
              ...link,
              d: `M ${sx} ${sy} H ${stop}`,
              capD: `M ${stop} ${sy - 7} V ${sy + 7}`,
            }];
          }
          return [{ ...link, d: `M ${sx} ${sy} H ${mid} V ${ey} H ${ex}` }];
        }),
      );
    };

    measure();
    /* The screen anchors do not exist on the first pass: the stage has
       to measure the photograph before it can register them, which is a
       frame later. Watch the subtree rather than guessing at a delay. */
    const mo = new MutationObserver(measure);
    mo.observe(scope, { childList: true, subtree: true, attributes: true, attributeFilter: ["style", "data-state"] });
    const ro = new ResizeObserver(measure);
    ro.observe(scope);
    return () => { mo.disconnect(); ro.disconnect(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scopeRef, links, ...deps]);

  if (!box.w) return null;

  return (
    <svg className="uc-wires" viewBox={`0 0 ${box.w} ${box.h}`} aria-hidden="true" focusable="false">
      {lines.map((l, i) => (
        <g key={`${l.from}-${l.to}-${i}`} className="uc-wire" data-state={l.state}>
          <path className="uc-wire-line" d={l.d} />
          {l.capD ? <path className="uc-wire-cap" d={l.capD} /> : null}
        </g>
      ))}
    </svg>
  );
}
