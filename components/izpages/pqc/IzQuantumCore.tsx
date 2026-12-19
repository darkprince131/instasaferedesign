"use client";

import { useEffect, useRef } from "react";

/* ============================================================
   IzQuantumCore — the hero ornament for /harvest-now-decrypt-later-protection.

   THE CLASSIC ATOM, TURNING. A lit nucleus, three crossing orbit
   rings drawn as tubes, and one electron riding each ring. That is the
   sign everybody reads as "quantum" in the half second before anyone
   reads the h1, which is the whole job of a hero ornament. The brief
   named the stock-illustration version of it; this is that object in
   the site's own materials — orange, lit from the top left, over the
   dashed lattice the rest of the page is drawn on.

   THE LATTICE PLATE IS THE PART THAT IS LITERALLY TRUE. Nothing about
   post-quantum cryptography is atomic: ML-KEM and ML-DSA are lattice
   problems. The atom is the sign, the lattice is the subject, and the
   reading order is atom first.

   "FAKE 3D", HOUSE DEFINITION. Same contract as IzGhMascot and
   ExplodedUsb: no WebGL, no renderer, no model. One preserve-3d rig
   carrying

     rotateX(--qc-tilt) rotateY(spin)

   and each ring is a FLAT PLANE inside it at its own
   rotateZ(roll) rotateY(--qc-lay): turned away from the camera so it
   projects as an ellipse, then rolled to its share of the three. The
   foreshortening is real perspective, so an edge-on ring collapses to
   a line the way an orbit should, and the rings genuinely cross rather
   than being drawn crossing. Transform ORDER is load-bearing and
   quantumcore.css explains why.

   WHY THE ELECTRONS ARE ALLOWED TO BE ELLIPSES. Each one is an SVG
   circle living inside its ring's plane, so the plane's own turn
   squashes it along one axis. Un-squashing it needs the rig's live
   rotation, which a child cannot read, and the fix costs two nested
   counter-rotating groups per electron. At this size the squash reads
   as a bead travelling on a wire, which is what it is.

   ▸ DECORATIVE ◂ `aria-hidden`. The h1 beside it already says
   post-quantum; a second announcement of the same idea is noise.

   ▸ NOT A CONTROL ◂ nothing here is clickable, and
   `pointer-events: none` keeps it from eating a click meant for the
   hero's buttons. docs/feedback_interaction_placement keeps heavy
   INTERACTIVES out of a hero; an ornament that answers to nothing is
   not one.

   ▸ MOTION IS GATED ◂ `data-live` is set when the figure is on screen
   and cleared when it leaves, and quantumcore.css DECLARES the
   animations inside that state rather than pausing them outside it.
   House contract (lab 00an / 00ba): a paused animation freezes the
   object wherever it happened to be, a removed one returns it to the
   authored resting pose — the same pose the reduced-motion and no-JS
   paths render, which is why each electron carries a starting angle.
   ============================================================ */

/* The three orbits. `roll` is the ring's share of the even split about
   the view axis; `start` is where its electron sits at rest, spread so
   the still figure shows three beads rather than one cluster.

   The periods are deliberately not multiples of one another. Three
   electrons on a common period meet at the same point every cycle, and
   the figure starts to pulse. */
const RINGS = [
  { roll: 0, dur: "7.6s", start: 0 },
  { roll: 60, dur: "9.1s", start: 120 },
  { roll: 120, dur: "11.3s", start: 240 },
] as const;

/** Ring radius in the SVG's own 200-unit box. */
const R = 86;

function useLiveWhenSeen<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    /* Reduced motion never arms. There is nothing to start: the
       resting pose is the whole figure. */
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) el.setAttribute("data-live", "1");
        else el.removeAttribute("data-live");
      },
      { rootMargin: "120px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return ref;
}

export function IzQuantumCore({ className }: { className?: string }) {
  const ref = useLiveWhenSeen<HTMLDivElement>();

  return (
    <div ref={ref} className={className ? `izqc ${className}` : "izqc"} aria-hidden="true">
      {/* THE LATTICE PLATE. Dashed, hairline, on the same grammar as
          izgrid.css — this site's rails are dashed everywhere else, so
          a lattice drawn any other way would read as imported art. It
          does not move: it is the problem the atom turns in front of,
          not part of the mechanism. */}
      <svg className="izqc-lattice" viewBox="0 0 200 200" fill="none" focusable="false">
        <g className="izqc-lattice-g">
          {[0, 1, 2, 3, 4, 5, 6].map((i) => {
            const p = 10 + i * 30;
            return (
              <g key={i}>
                <line x1={p} y1="4" x2={p} y2="196" />
                <line x1="4" y1={p} x2="196" y2={p} />
              </g>
            );
          })}
        </g>
        {/* the nodes, brightest near the centre where the nucleus sits,
            so the plate has a focus instead of an even field */}
        {[0, 1, 2, 3, 4, 5, 6].map((r) =>
          [0, 1, 2, 3, 4, 5, 6].map((c) => {
            const x = 10 + c * 30;
            const y = 10 + r * 30;
            const d = Math.hypot(x - 100, y - 100) / 128;
            return (
              <circle
                key={`${r}-${c}`}
                cx={x}
                cy={y}
                r={1.2}
                className="izqc-node"
                style={{ opacity: Math.max(0.06, 0.7 - d) }}
              />
            );
          }),
        )}
      </svg>

      <div className="izqc-stage">
        <div className="izqc-rig">
          {RINGS.map(({ roll, dur, start }) => (
            <div key={roll} className="izqc-ring" style={{ ["--qc-roll" as string]: `${roll}deg` }}>
              <svg viewBox="0 0 200 200" fill="none" focusable="false">
                {/* THE TUBE IS THREE STROKES ON ONE CIRCLE, not a drawn
                    pipe: a wide soft one for the glow, the body, and a
                    thin bright core on top. Stacked that way the ring
                    has a lit centre and falls off at both edges, which
                    is the whole of what a tube looks like. */}
                <circle className="izqc-glowring" cx="100" cy="100" r={R} />
                <circle className="izqc-tube" cx="100" cy="100" r={R} />
                <circle className="izqc-sheen" cx="100" cy="100" r={R} />

                {/* the electron, carried round by a group rotating
                    about the ring's own centre */}
                <g
                  className="izqc-orbiter"
                  style={{ animationDuration: dur, ["--qc-start" as string]: `${start}deg` }}
                >
                  <circle className="izqc-e-glow" cx="100" cy={100 - R} r="13" />
                  <circle className="izqc-e" cx="100" cy={100 - R} r="7" />
                </g>
              </svg>
            </div>
          ))}
        </div>

        {/* THE NUCLEUS. Outside the rig on purpose: it stays a stable
            lit sphere while the orbits move around it, which is both
            what a nucleus does and what spares us billboarding a child
            against its parent's animated transform.

            Three layers: the halo that breathes, the lit sphere, and a
            specular cap at the top left — because every plate shadow on
            this site falls down-right, and a core lit from the other
            side reads as a sticker dropped onto the page. */}
        <div className="izqc-core">
          <span className="izqc-halo" />
          <span className="izqc-ball" />
          <span className="izqc-spec" />
        </div>
      </div>
    </div>
  );
}
