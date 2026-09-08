"use client";

import { useCallback, useEffect, useId, useRef } from "react";

import "./zero-calligram.css";
import {
  CALLIGRAM_CELL,
  CALLIGRAM_PIXELS,
  CALLIGRAM_SLOTS,
  CALLIGRAM_VB,
} from "./zero-calligram-data";

/* The hero artwork for /what-is-zero-trust: the wordmark built as an
   object rather than set as type.

   A ZERO whose only substance is the vocabulary of the model, resting
   on a pedestal that spells TRUST in big pixels and standing on the
   hero's bottom edge. Read together it is the term itself, drawn as
   what the term describes: nothing is assumed, and the whole thing is
   held up by something you can point at.

   ▸ THE ZERO IS A CALLIGRAM ◂ nothing is drawn. Forty-eight words are
   set into the scan lines of a bold ring (geometry solved in
   zero-calligram-data.ts) and each is stretched to the exact width of
   its row, so the mass reads as a letterform rather than as a paragraph
   poured into a stencil. The page asks what Zero Trust is and the
   answer is the language, so the language is the shape.

   ▸ THE HOVER IS THE SECOND SENTENCE ◂ resting, the ring spells the
   model: identity, posture, least privilege, deny. Hovered, the same
   ring spells who enforces it: InstaSafe, Bengaluru, the G2 badges, the
   capability counts. Same shape, different claim.

   ▸ WHY IT SPREADS RATHER THAN SWITCHES ◂ a crossfade reads as a state
   change and is forgotten. This starts where the pointer crossed the
   edge and travels outward through the ring at a fixed rate, so the
   reader watches it arrive. Nothing moves position: every word is
   pinned to its slot and only its CHARACTERS churn, which is what keeps
   a forty-eight-word ring from turning into confetti. The run is about
   1.6 seconds, slow enough to be watched on purpose.

   ▸ WHY textLength SURVIVES THE SCRAMBLE ◂ each word is drawn into a
   fixed box, so a nine-character scramble and a four-character word
   occupy the same width and the ring never breathes or reflows while
   the characters are changing. That is what lets the effect run this
   long without becoming annoying.

   ▸ WHY MONOSPACE ◂ Geist Mono is the site's own technical cut, and
   every glyph is one advance wide. Under `textLength` a proportional
   face has to be squeezed by a different amount in every slot; a
   monospaced one lands near its target everywhere, so the ring's colour
   is even and the churn does not change the texture as letters swap. It
   is also what a security console is set in.

   ▸ ONE ORANGE, AND IT IS THE STRUCTURE ◂ the line and the pedestal
   carry the accent; the ring is theme-neutral. The alternative, an
   orange ring over a neutral pedestal, was rejected on three counts:
   forty-eight words of saturated text is a large vibrating mass, it
   would bury any highlight inside itself, and it inverts the reading —
   the zero is the subject and the orange is what holds it up. One
   focal per artifact is the illustration rule this site already keeps.

   ▸ NOT `.iz-art` ◂ deliberately its own class namespace.
   illustrations.css hides `.iz-art text` by default and answers.css
   restores it; this file would have to be in both lists to render at
   all, and that cascade has bitten the illustration family five times.

   ▸ NO POINTER, NO LOSS ◂ on touch the object simply stays in its
   resting state, which is a finished illustration. The hover is a
   reward, never the content, and it is reachable by keyboard. */

const POOL = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/#*<>+=";

/* Milliseconds. SPREAD is how long the change takes to cross the whole
   ring from the seed; SCRAMBLE is how long one word churns before it
   starts resolving; RESOLVE is the left-to-right settle. A slot's life
   is SCRAMBLE + RESOLVE, and the run is SPREAD + that. */
const SPREAD = 620;
const SCRAMBLE = 560;
const RESOLVE = 420;
const RUN = SPREAD + SCRAMBLE + RESOLVE;

/* The glyph churn is re-rolled every third frame (~50ms). Every frame is
   a blur that reads as grey; slower and it reads as a slideshow. */
const CHURN_FRAMES = 3;

const CENTRE = { x: CALLIGRAM_VB.w / 2, y: CALLIGRAM_VB.h / 2 };

/** What one slot reads at `lt` milliseconds into its own life, where
    `lt <= 0` means the change has not arrived yet.

    Exported and pure because it is the only part of this file with
    arithmetic worth getting wrong, and requestAnimationFrame does not
    run in a background tab — so the timing cannot be checked in a
    browser that is not on screen. See zero-calligram.test.mjs. */
export function slotText(
  from: string,
  to: string,
  lt: number,
  churn: number,
  salt: number
) {
  if (lt <= 0) return from;
  if (lt >= SCRAMBLE + RESOLVE) return to;

  /* Nothing resolves until the churn has had its full run; `cut` then
     walks left to right across the word. */
  const cut =
    lt < SCRAMBLE ? 0 : Math.floor(((lt - SCRAMBLE) / RESOLVE) * to.length);

  let out = "";
  for (let j = 0; j < to.length; j += 1) {
    if (j < cut) {
      out += to[j];
    } else {
      /* Deterministic churn: the index advances with the frame counter,
         so each position cycles the pool at its own offset instead of
         every glyph flickering in step. */
      out += POOL[(churn + salt * 7 + j * 13) % POOL.length];
    }
  }
  return out;
}

/* Distance from the seed, normalised across the whole set, is the slot's
   share of SPREAD. Computed per run because the seed moves. */
function delaysFrom(sx: number, sy: number) {
  const d = CALLIGRAM_SLOTS.map((s) => Math.hypot(s.x - sx, s.y - sy));
  const max = Math.max(...d) || 1;
  return d.map((v) => (v / max) * SPREAD);
}

export function ZeroCalligram() {
  /* The <title> is referenced by id, and this component could be
     rendered more than once on a review page. */
  const uid = useId().replace(/:/g, "");

  const svgRef = useRef<SVGSVGElement>(null);
  const refs = useRef<(SVGTextElement | null)[]>([]);
  const raf = useRef<number | null>(null);
  /* The state the ring is resting in or heading towards. Read inside the
     loop, so a ref rather than React state: nothing in the animation is
     allowed to trigger a re-render. */
  const target = useRef<"a" | "b">("a");

  const stop = useCallback(() => {
    if (raf.current !== null) cancelAnimationFrame(raf.current);
    raf.current = null;
  }, []);

  /* Paint one state with no animation: the initial render, and the whole
     behaviour under prefers-reduced-motion. */
  const paint = useCallback((to: "a" | "b") => {
    CALLIGRAM_SLOTS.forEach((s, i) => {
      const el = refs.current[i];
      if (el) el.textContent = to === "a" ? s.a : s.b;
    });
  }, []);

  const run = useCallback(
    (to: "a" | "b", seedX: number, seedY: number) => {
      /* Already there, or already on the way. Enter and leave are bound
         for BOTH pointer and mouse events, because not every environment
         driving this page emits pointer events and a real browser emits
         both — without this guard the second of the pair would restart
         the run from zero and the spread would visibly stutter. */
      if (target.current === to) return;
      target.current = to;

      if (
        typeof matchMedia !== "undefined" &&
        matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        stop();
        paint(to);
        return;
      }

      const from = to === "a" ? "b" : "a";
      const delays = delaysFrom(seedX, seedY);
      const t0 = performance.now();
      let frame = 0;

      stop();
      const tick = (now: number) => {
        /* A run started while another was in flight wins outright: the
           loop reads `target` every frame and bails the moment it no
           longer owns it. */
        if (target.current !== to) return;

        const t = now - t0;
        frame += 1;
        const churn = Math.floor(frame / CHURN_FRAMES);

        for (let i = 0; i < CALLIGRAM_SLOTS.length; i += 1) {
          const el = refs.current[i];
          if (!el) continue;
          const s = CALLIGRAM_SLOTS[i];
          const next = slotText(
            from === "a" ? s.a : s.b,
            to === "a" ? s.a : s.b,
            t - delays[i],
            churn,
            i
          );
          if (el.textContent !== next) el.textContent = next;
        }

        if (t < RUN) {
          raf.current = requestAnimationFrame(tick);
        } else {
          raf.current = null;
          paint(to);
        }
      };
      raf.current = requestAnimationFrame(tick);
    },
    [paint, stop]
  );

  /* First paint and cleanup. The words are not in the JSX at all — the
     loop owns textContent — so this is what puts the resting state on
     screen. */
  useEffect(() => {
    paint("a");
    return stop;
  }, [paint, stop]);

  /* Where the pointer crossed into the figure, in viewBox units, so the
     spread starts under the cursor. */
  const seedFrom = useCallback((clientX: number, clientY: number) => {
    const el = svgRef.current;
    if (!el) return CENTRE;
    const r = el.getBoundingClientRect();
    if (!r.width || !r.height) return CENTRE;
    return {
      x: ((clientX - r.left) / r.width) * CALLIGRAM_VB.w,
      y: ((clientY - r.top) / r.height) * CALLIGRAM_VB.h,
    };
  }, []);

  const enter = (e: { clientX: number; clientY: number }) => {
    const p = seedFrom(e.clientX, e.clientY);
    run("b", p.x, p.y);
  };
  const leave = (e: { clientX: number; clientY: number }) => {
    const p = seedFrom(e.clientX, e.clientY);
    run("a", p.x, p.y);
  };

  return (
    <figure
      className="zcal"
      tabIndex={0}
      onPointerEnter={enter}
      onPointerLeave={leave}
      onMouseEnter={enter}
      onMouseLeave={leave}
      onFocus={() => run("b", CENTRE.x, CENTRE.y)}
      onBlur={() => run("a", CENTRE.x, CENTRE.y)}
    >
      <svg
        ref={svgRef}
        className="zcal-svg"
        viewBox={`0 0 ${CALLIGRAM_VB.w} ${CALLIGRAM_VB.h}`}
        role="img"
        aria-labelledby={`zcal-t-${uid}`}
      >
        <title id={`zcal-t-${uid}`}>
          The words Zero Trust drawn as an object: a zero built entirely out of
          the model&apos;s vocabulary, resting on a pedestal that spells TRUST
          in pixels.
        </title>

        {/* ---- the zero ---- */}
        {CALLIGRAM_SLOTS.map((s, i) => (
          <text
            key={`${s.x}-${s.y}`}
            ref={(el) => {
              refs.current[i] = el;
            }}
            className="zcal-w"
            x={s.x}
            /* the slot's y is the row centre; SVG's y is the baseline */
            y={s.y + s.f * 0.34}
            fontSize={s.f}
            textAnchor="middle"
            textLength={s.w}
            lengthAdjust="spacingAndGlyphs"
          />
        ))}

        {/* ---- TRUST, the pedestal it stands on ---- */}
        <g className="zcal-ped">
          {CALLIGRAM_PIXELS.map((p) => (
            <rect
              key={`${p.x}-${p.y}`}
              x={p.x}
              y={p.y}
              width={CALLIGRAM_CELL}
              height={CALLIGRAM_CELL}
            />
          ))}
        </g>
      </svg>
    </figure>
  );
}
