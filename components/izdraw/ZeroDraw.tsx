"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef } from "react";
import { useSimTelemetry } from "@/lib/analytics";

import "./zerodraw.css";

/* The land under the weather. Loaded on the client only and out of the
   main bundle: it pulls three in with it, and nothing above the fold
   may wait on that. Until it arrives the section is exactly what it was
   before — weather, smoke, ink — so there is no hole to fill. */
const HandRelief = dynamic(
  () => import("./HandRelief").then((m) => m.HandRelief),
  { ssr: false }
);

/* Draw a zero to begin — the whole /craft-a-zero-trust-strategy hero.

   The page is about starting a Zero Trust programme, and the first
   instruction it gives you is to draw the zero yourself.

   ▸ IT IS A ROOM, NOT A CONTROL ◂ four layers, back to front, and each
   one is alive before you touch anything:

     .zdr-fog     CSS only. A standing haze on the floor and three
                  blurred blobs drifting on long mismatched loops. This
                  is the weather, and it runs with no JavaScript at all.
     .zdr-scene   canvas. The mist itself: a standing sheet plus smoke
                  rising off the floor. THE POINTER TAKES MIST AWAY
                  rather than adding it — every move punches a soft hole
                  in the sheet, and the holes close again over a couple
                  of seconds so the weather never stays wiped.
     .zdr-relief  WebGL. THE CURSOR IS A HAND: a contour-lined pointing
                  hand carried by the pointer with its FINGERTIP on the
                  hotspot, so the finger is what wipes the mist and what
                  draws the zero. It parks low and sunk in the fog until
                  a pointer arrives. See HandRelief.tsx.
     .zdr-guide   the dashed ghost of a zero and the live progress arc.
     .zdr-canvas  canvas. The ink you draw.

   Two canvases rather than one because the ink layer wipes a little of
   itself every frame to make the trail dissolve, and that wipe would
   eat the smoke with it.

   THE PAD IS THE WHOLE SECTION, edge to edge, not the band under the
   copy: it is rendered as a sibling of `.iz-wrap` and pinned to the
   hero (see solutions.css). Smoke rises from the floor and is free to
   drift up past the headline, and a stroke can be drawn anywhere on
   the screen — the copy above passes pointers through and only its own
   buttons take them back. The ring and its label stay low, where the
   smoke is thickest.

   ▸ THE SCROLL IS HELD ◂ at the user's instruction the page does not
   move on until the zero is drawn or Skip is taken. That is a real trap
   if it is done carelessly, so:

     · Skip is always on screen, always clickable, and is a real
       anchor — a crawler follows it and a keyboard tabs straight to it.
     · Escape releases the hold. Always.
     · The hold is JavaScript. Nothing is held before hydration, and
       nothing is held for a reader with JavaScript off.
     · It arms whenever this section is still at the top of the
       reader's view, judged from the section's own box rather than
       from `scrollY` or the URL hash. A deep link falls out of that
       for free. Once released it stays released for that page view;
       scrolling back up does not re-trap anyone.
     · It is a CEILING, not a freeze: scrolling is clamped to this
       section's own bottom. On a desktop the section is one screen so
       that is a full stop; on a phone the section runs past the screen
       and you can travel down into the drawing room, but no further.

   ▸ THE DETECTION IS ANGULAR SWEEP, NOT SHAPE MATCHING ◂ each sample
   contributes the angle it turned through around the stroke's centroid.
   A loop of any size, either direction, starting anywhere, drawn as a
   circle or a lumpy potato accumulates a full turn; a straight swipe
   accumulates almost nothing. The threshold sits at 300 degrees because
   nobody closes a freehand circle exactly.

     · The sweep is RECOMPUTED from the settled centroid on every move.
       Accumulating deltas as they arrive measures each angle against
       wherever the centroid was at the time, and early in a stroke that
       is still ON the line rather than inside the loop — measured that
       way a clean full circle came out as 265 degrees.
     · A ROUNDNESS floor rejects a straight swipe, whose centroid lies
       on the line, so passing through it flips the angle by pi and
       scored a false half turn.

   ▸ THE INK ◂ a quadratic through the midpoints of the last three
   samples, tapered by speed, drawn three times: a blurred halo, a
   tighter halo, and a hot core. The halo is BLURRED rather than merely
   widened, because stacking wide translucent strokes additively piles
   energy up at every join and the line comes out quilted. */

/** Degrees of turn that count as a zero. */
const SWEEP_TARGET = 300;

/** Minimum mean distance from the stroke's centre, in px. */
const MIN_RADIUS = 26;

/** How round the stroke has to be: nearest point over mean distance.
    A line is ~0, a circle ~1, a 3:1 oval ~0.4. */
const ROUNDNESS = 0.3;

/** Nominal brush width in CSS px, before the speed taper. */
const BRUSH = 13;

/** How much width a fast stroke gives up. */
const THIN = 0.55;

/** Speed, in px per sample, at which the taper is fully applied. */
const FAST = 26;

/** Per-frame alpha wiped off the ink. Slow while a stroke is live so a
    whole loop survives being drawn, fast once released. */
const DECAY_LIVE = 0.012;
const DECAY_REST = 0.055;

/** Ceiling on live smoke. Past this the oldest puff goes, rather than
    the frame budget. */
const SMOKE_MAX = 110;

/** Milliseconds between puffs off the floor when nobody is touching. */
const AMBIENT_EVERY = 190;

/** The standing mist sheet, top of the pad to the floor. It is what the
    pointer wipes: without it a hole opens over empty smoke and nothing
    reads as being cleared. */
const MIST_TOP = 0;
const MIST_MID = 0.22;
const MIST_LOW = 0.46;

/** A wipe: how wide the pointer clears, in CSS px, how long a hole
    takes to close, and how much wider it is while a stroke is down —
    drawing the zero should feel like sweeping an arm across a window. */
const WIPE_R = 74;
const WIPE_LIFE = 2100;
const WIPE_DRAW = 1.45;

/** Distance the pointer travels between wipes. Small enough that a fast
    sweep still clears a continuous band, large enough that resting on
    the pad does not stack a hundred holes in one spot. */
const WIPE_EVERY = 9;

/** Ceiling on live holes, oldest first. */
const WIPE_MAX = 90;

/** How long the weather takes to lift once the zero lands. */
const LIFT_MS = 620;

/** Keys that move a page. Refused while the hold is on, so the hold is
    a hold rather than a pointer inconvenience. */
const SCROLL_KEYS = new Set([
  " ",
  "Spacebar",
  "PageDown",
  "PageUp",
  "End",
  "Home",
  "ArrowDown",
  "ArrowUp",
]);

type Pt = { x: number; y: number };

type Puff = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  grow: number;
  age: number;
  life: number;
  peak: number;
};

type Hole = { x: number; y: number; r: number; age: number; life: number };

export function ZeroDraw({ href = "#why" }: { href?: string }) {
  const padRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<HTMLCanvasElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const arcRef = useRef<SVGCircleElement>(null);
  const puckRef = useRef<HTMLSpanElement>(null);

  /* Stroke state is all refs: nothing here may cause a React render
     while a finger is down. */
  const pts = useRef<Pt[]>([]);
  const drawing = useRef(false);
  const sweep = useRef(0);
  const moved = useRef(0);
  const done = useRef(false);

  /* MEASUREMENT. Closing the zero is a deliberate, physical act — nobody
     does it by accident and nobody does it while skimming. It is the
     clearest intent signal on this page. See lib/analytics.ts. */
  const { ref: simRef, complete: simComplete } = useSimTelemetry<HTMLDivElement>("draw_a_zero");
  const decay = useRef(DECAY_REST);

  const puffs = useRef<Puff[]>([]);
  const holes = useRef<Hole[]>([]);
  const lift = useRef(0);
  const liftTo = useRef(0);
  const raf = useRef<number | null>(null);
  const last = useRef(0);
  const since = useRef(0);
  const held = useRef(false);

  const ink2d = useCallback(() => canvasRef.current?.getContext("2d") ?? null, []);
  const scene2d = useCallback(() => sceneRef.current?.getContext("2d") ?? null, []);

  /* Both canvases are backed at device resolution and drawn in CSS
     pixels, so the context carries the scale. */
  const size = useCallback(() => {
    const pad = padRef.current;
    if (!pad) return;
    const r = pad.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    for (const c of [sceneRef.current, canvasRef.current]) {
      if (!c) continue;
      c.width = Math.round(r.width * dpr);
      c.height = Math.round(r.height * dpr);
      c.style.width = `${r.width}px`;
      c.style.height = `${r.height}px`;
      c.getContext("2d")?.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
  }, []);

  const setProgress = useCallback((v: number) => {
    const arc = arcRef.current;
    if (!arc) return;
    const len = arc.getTotalLength();
    arc.style.strokeDasharray = `${len}`;
    arc.style.strokeDashoffset = `${len * (1 - Math.min(1, v))}`;
  }, []);

  /* ---------------- the hold ---------------- */

  const release = useCallback(() => {
    if (!held.current) return;
    held.current = false;
    padRef.current?.removeAttribute("data-held");
  }, []);

  /* ---------------- smoke ---------------- */

  const emit = useCallback((x: number, y: number, n: number, force: number) => {
    const list = puffs.current;
    for (let i = 0; i < n; i += 1) {
      list.push({
        x: x + (Math.random() - 0.5) * 22,
        y: y + (Math.random() - 0.5) * 14,
        /* Up and outward. The horizontal component is signed noise so a
           plume never marches off in one direction. */
        vx: (Math.random() - 0.5) * 0.5 * force,
        vy: -(0.16 + Math.random() * 0.34) * force,
        r: 14 + Math.random() * 20,
        grow: 0.14 + Math.random() * 0.2,
        age: 0,
        life: 2200 + Math.random() * 2600,
        peak: 0.1 + Math.random() * 0.12,
      });
    }
    if (list.length > SMOKE_MAX) list.splice(0, list.length - SMOKE_MAX);
  }, []);

  /** Clear a patch of weather. Wider while a stroke is down, because
      drawing the zero is the moment the section is meant to open up. */
  const wipe = useCallback((x: number, y: number, force: number) => {
    const list = holes.current;
    list.push({
      x,
      y,
      r: WIPE_R * force * (0.86 + Math.random() * 0.28),
      age: 0,
      life: WIPE_LIFE * (0.8 + Math.random() * 0.4),
    });
    if (list.length > WIPE_MAX) list.splice(0, list.length - WIPE_MAX);
  }, []);

  const frame = useCallback(
    (t: number) => {
      raf.current = requestAnimationFrame(frame);
      const dt = last.current ? Math.min(48, t - last.current) : 16;
      last.current = t;

      /* ---- the ink dissolves ---- */
      const gi = ink2d();
      const ci = canvasRef.current;
      if (gi && ci) {
        gi.globalCompositeOperation = "destination-out";
        gi.fillStyle = `rgba(0,0,0,${decay.current})`;
        gi.fillRect(0, 0, ci.width, ci.height);
        gi.globalCompositeOperation = "source-over";
      }

      /* ---- the room breathes ---- */
      const g = scene2d();
      const c = sceneRef.current;
      const pad = padRef.current;
      if (!g || !c || !pad) return;

      /* THE WEATHER LIFTS WHEN THE ZERO LANDS. The pad publishes the
         value so the WebGL layer can raise its own mist line off the
         same number — two layers, one weather. */
      const wasLift = lift.current;
      lift.current += (liftTo.current - lift.current) * Math.min(1, dt / LIFT_MS) * 2.2;
      if (Math.abs(lift.current - wasLift) > 0.004 || lift.current === liftTo.current) {
        pad.dataset.lift = lift.current.toFixed(3);
      }

      since.current += dt;
      if (since.current > AMBIENT_EVERY) {
        since.current = 0;
        emit(Math.random() * pad.clientWidth, pad.clientHeight + 12, 1, 0.7);
      }

      const cs = getComputedStyle(c);
      const smoke = cs.getPropertyValue("--zdr-smoke").trim() || "255,106,44";
      const blend = (cs.getPropertyValue("--zdr-blend").trim() ||
        "source-over") as GlobalCompositeOperation;

      g.clearRect(0, 0, c.width, c.height);

      /* ---- the standing mist ---- thin at the headline, thick on the
         floor, and thinning altogether once the zero has landed. */
      const w = pad.clientWidth;
      const h = pad.clientHeight;
      const veil = 1 - lift.current;
      if (veil > 0.001) {
        /* The sheet has its OWN colour, not the smoke's. The puffs are a
           warm grey that reads as smoke against paper; a full-height
           wash of the same thing stained the whole hero brown. */
        const haze = cs.getPropertyValue("--zdr-veil").trim() || smoke;
        const sheet = g.createLinearGradient(0, 0, 0, h);
        sheet.addColorStop(0, `rgba(${haze},${(MIST_TOP * veil).toFixed(3)})`);
        sheet.addColorStop(0.5, `rgba(${haze},${(MIST_MID * veil).toFixed(3)})`);
        sheet.addColorStop(1, `rgba(${haze},${(MIST_LOW * veil).toFixed(3)})`);
        g.fillStyle = sheet;
        g.fillRect(0, 0, w, h);
      }

      g.globalCompositeOperation = blend;

      const list = puffs.current;
      for (let i = list.length - 1; i >= 0; i -= 1) {
        const p = list[i];
        p.age += dt;
        if (p.age >= p.life) {
          list.splice(i, 1);
          continue;
        }
        const k = p.age / p.life;
        p.x += p.vx * (dt / 16);
        p.y += p.vy * (dt / 16);
        p.r += p.grow * (dt / 16);

        /* In fast, out slow: a puff blooms, then lingers. */
        const a = p.peak * (k < 0.18 ? k / 0.18 : 1 - (k - 0.18) / 0.82);
        if (a <= 0) continue;

        const rg = g.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
        rg.addColorStop(0, `rgba(${smoke},${a.toFixed(3)})`);
        rg.addColorStop(0.55, `rgba(${smoke},${(a * 0.42).toFixed(3)})`);
        rg.addColorStop(1, `rgba(${smoke},0)`);
        g.fillStyle = rg;
        g.beginPath();
        g.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        g.fill();
      }

      /* ---- and the pointer takes it away ----

         `destination-out` on the mist canvas alone, which is the whole
         reason the ink lives on a second canvas: a wipe here must eat
         weather, never the line being drawn.

         A hole opens fast, holds, then closes — so a stroke leaves a
         cleared corridor behind it that the mist creeps back into
         instead of a permanent scratch. */
      g.globalCompositeOperation = "destination-out";
      const wipes = holes.current;
      for (let i = wipes.length - 1; i >= 0; i -= 1) {
        const o = wipes[i];
        o.age += dt;
        if (o.age >= o.life) {
          wipes.splice(i, 1);
          continue;
        }
        const k = o.age / o.life;
        /* open in the first sixth, close over the rest */
        const a = k < 0.16 ? k / 0.16 : 1 - (k - 0.16) / 0.84;
        const r = o.r * (0.75 + k * 0.45);
        const rg = g.createRadialGradient(o.x, o.y, 0, o.x, o.y, r);
        rg.addColorStop(0, `rgba(0,0,0,${(a * 0.95).toFixed(3)})`);
        rg.addColorStop(0.5, `rgba(0,0,0,${(a * 0.55).toFixed(3)})`);
        rg.addColorStop(1, "rgba(0,0,0,0)");
        g.fillStyle = rg;
        g.beginPath();
        g.arc(o.x, o.y, r, 0, Math.PI * 2);
        g.fill();
      }

      g.globalCompositeOperation = "source-over";
    },
    [emit, ink2d, scene2d]
  );

  const start = useCallback(() => {
    if (raf.current === null) {
      last.current = 0;
      raf.current = requestAnimationFrame(frame);
    }
  }, [frame]);

  const stop = useCallback(() => {
    if (raf.current !== null) cancelAnimationFrame(raf.current);
    raf.current = null;
  }, []);

  /* ---------------- ink ---------------- */

  const stroke = useCallback(() => {
    const g = ink2d();
    const c = canvasRef.current;
    if (!g || !c) return;
    const q = pts.current;
    if (q.length < 3) return;

    const cs = getComputedStyle(c);
    const ink = cs.getPropertyValue("--zdr-ink").trim() || "#ff6a2c";
    const core = cs.getPropertyValue("--zdr-core").trim() || "#fff";
    const blend = (cs.getPropertyValue("--zdr-blend").trim() ||
      "source-over") as GlobalCompositeOperation;

    const a = q[q.length - 3];
    const b = q[q.length - 2];
    const d = q[q.length - 1];
    const m1 = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
    const m2 = { x: (b.x + d.x) / 2, y: (b.y + d.y) / 2 };

    const sp = Math.min(1, Math.hypot(d.x - b.x, d.y - b.y) / FAST);
    const w = BRUSH * (1 - THIN * sp);

    g.globalCompositeOperation = blend;
    g.lineCap = "round";
    g.lineJoin = "round";

    const pass = (mult: number, alpha: number, colour: string, blur: number) => {
      g.filter = blur ? `blur(${blur}px)` : "none";
      g.lineWidth = w * mult;
      g.strokeStyle = colour;
      g.globalAlpha = alpha;
      g.beginPath();
      g.moveTo(m1.x, m1.y);
      g.quadraticCurveTo(b.x, b.y, m2.x, m2.y);
      g.stroke();
    };

    pass(2.8, 0.16, ink, 9);
    pass(1.5, 0.26, ink, 3);
    pass(1.0, 0.88, core, 0);

    g.filter = "none";
    g.globalAlpha = 1;
    g.globalCompositeOperation = "source-over";
  }, [ink2d]);

  const reset = useCallback(() => {
    liftTo.current = 0;
    holes.current = [];
    pts.current = [];
    sweep.current = 0;
    moved.current = 0;
    const g = ink2d();
    const c = canvasRef.current;
    if (g && c) g.clearRect(0, 0, c.width, c.height);
    setProgress(0);
  }, [ink2d, setProgress]);

  /* Both exits land here. The hash is NOT used to navigate: an anchor
     to `#why` does nothing when the URL is already `#why`, which is
     exactly why Skip stopped working the second time it was pressed.
     Scrolling explicitly always works, and leaving the URL alone means
     a reload or a return visit is a clean first visit again rather than
     a deep link that skips the hold. */
  const leave = useCallback(() => {
    const target = document.querySelector(href);
    if (!target) return;
    const reduced =
      typeof matchMedia !== "undefined" &&
      matchMedia("(prefers-reduced-motion: reduce)").matches;

    const from = window.scrollY;
    const to = window.scrollY + target.getBoundingClientRect().top;
    target.scrollIntoView({
      behavior: reduced ? "auto" : "smooth",
      block: "start",
    });

    /* A smooth scroll is a request, not a guarantee: it can be
       interrupted, and it does nothing at all if something upstream
       swallows it. This is the way OUT of a section that refuses to
       scroll, so it does not get to fail quietly — if nothing has
       moved shortly afterwards, jump. */
    if (reduced) return;
    window.setTimeout(() => {
      if (Math.abs(window.scrollY - from) < 8) window.scrollTo(0, to);
    }, 500);
  }, [href]);

  const succeed = useCallback(() => {
    if (done.current) return;
    done.current = true;
    simComplete("zero_closed");
    padRef.current?.setAttribute("data-done", "");
    liftTo.current = 1;
    setProgress(1);
    release();

    const reduced =
      typeof matchMedia !== "undefined" &&
      matchMedia("(prefers-reduced-motion: reduce)").matches;

    /* Let the ring finish closing before the page moves, or the reward
       for drawing it is a screen that has already left. */
    window.setTimeout(
      () => {
        leave();
        window.setTimeout(() => {
          done.current = false;
          padRef.current?.removeAttribute("data-done");
          reset();
        }, 900);
      },
      reduced ? 0 : 460
    );
  }, [leave, release, reset, setProgress, simComplete]);

  /* ---------------- wiring ---------------- */

  useEffect(() => {
    size();
    setProgress(0);
    start();
    const ro = new ResizeObserver(size);
    if (padRef.current) ro.observe(padRef.current);
    return () => {
      ro.disconnect();
      stop();
    };
  }, [setProgress, size, start, stop]);

  useEffect(() => {
    /* ARM FROM WHAT IS ACTUALLY ON SCREEN.

       This used to test `scrollY` and `location.hash`, and both were
       wrong. The hash sticks: one Skip put `#why` in the URL and from
       then on every reload and every return to the page looked like a
       deep link, so the hold silently never armed again. And `scrollY`
       says nothing about where THIS section is once the page has been
       navigated back to with a restored position.

       The section's own top answers the real question — is the reader
       at the start of this hero, or already past it? A deep link falls
       out of that for free, because arriving at a section scrolls this
       one off the top. */
    const sec = padRef.current?.closest("section");
    if (!sec || sec.getBoundingClientRect().top < -4) return;

    held.current = true;
    padRef.current?.setAttribute("data-held", "");

    /* THE HOLD IS A CEILING, NOT A FREEZE.

       Freezing the page outright was wrong on a phone: the section is
       taller than the screen there so there is drawing room below the
       copy, and a frozen page cannot reach it. Instead the scroll is
       clamped to the SECTION'S OWN BOTTOM. On a desktop the section is
       exactly one screen, so the ceiling is zero and it behaves like a
       full stop; on a phone you can travel down into the drawing room
       and no further.

       Clamping in a scroll listener catches every input at once —
       wheel, touch, keyboard, scrollbar, find-in-page — instead of
       playing whack-a-mole with one gesture at a time. */
    const section = () => padRef.current?.closest("section") ?? null;
    const ceiling = () => {
      const s = section();
      if (!s) return 0;
      return Math.max(0, s.offsetTop + s.offsetHeight - window.innerHeight);
    };

    const clamp = () => {
      if (!held.current) return;
      const max = ceiling();
      if (window.scrollY > max) window.scrollTo(0, max);
    };

    /* Refusing the gesture AT the ceiling as well stops the rubber-band
       fight where the browser scrolls and the clamp yanks it back. */
    const eat = (e: WheelEvent) => {
      if (held.current && e.deltaY > 0 && window.scrollY >= ceiling() - 1) {
        e.preventDefault();
      }
    };

    /* Tab to reach Skip, Enter to take it, Escape to give up: all
       untouched. Only the keys that would jump past the ceiling are
       refused, and never while someone is typing. */
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        release();
        return;
      }
      if (!held.current) return;
      const el = e.target as HTMLElement | null;
      const typing =
        el &&
        (el.isContentEditable ||
          el.tagName === "INPUT" ||
          el.tagName === "TEXTAREA" ||
          el.tagName === "SELECT");
      if (typing) return;
      if (SCROLL_KEYS.has(e.key) && window.scrollY >= ceiling() - 1) {
        e.preventDefault();
      }
    };

    window.addEventListener("scroll", clamp, { passive: true });
    window.addEventListener("wheel", eat, { passive: false });
    window.addEventListener("keydown", key, { passive: false });
    window.addEventListener("resize", clamp, { passive: true });
    return () => {
      window.removeEventListener("scroll", clamp);
      window.removeEventListener("wheel", eat);
      window.removeEventListener("keydown", key);
      window.removeEventListener("resize", clamp);
    };
  }, [release]);

  useEffect(() => {
    const pad = padRef.current;
    if (!pad) return;

    const local = (e: PointerEvent): Pt => {
      const r = pad.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };

    const movePuck = (p: Pt) => {
      const k = puckRef.current;
      if (k) k.style.transform = `translate3d(${p.x}px, ${p.y}px, 0)`;
    };

    const onEnter = (e: PointerEvent) => {
      pad.setAttribute("data-live", "");
      movePuck(local(e));
    };
    const onLeave = () => {
      if (!drawing.current) pad.removeAttribute("data-live");
    };

    const onDown = (e: PointerEvent) => {
      if (done.current) return;

      /* HANDS OFF THE CONTROLS. A press that lands on Skip must stay
         Skip's. Starting a stroke here calls `setPointerCapture` on the
         pad, and capture RETARGETS everything that follows — the
         pointerup and the click both arrive at the pad instead of the
         link, so the link's own handler never runs and Skip does
         nothing at all. The event log read:
             skip:pointerdown, pad:pointerdown, pad:pointerup, pad:click
         Hit-testing was never the problem, which is why checking
         `elementFromPoint` said everything was fine. */
      const target = e.target as HTMLElement | null;
      if (target?.closest("a, button, [role='button']")) return;

      drawing.current = true;
      pad.setAttribute("data-drawing", "");
      try {
        pad.setPointerCapture(e.pointerId);
      } catch {}
      const p = local(e);
      reset();
      decay.current = DECAY_LIVE;
      pts.current.push(p);
      movePuck(p);
      wipe(p.x, p.y, WIPE_DRAW);
    };

    /* Where the pointer last cleared, so wipes are spaced along the
       path rather than fired per event: a trackpad delivers a hundred
       moves across the same inch and a mouse delivers eight. */
    let wipedAt: Pt | null = null;

    const onMove = (e: PointerEvent) => {
      const p = local(e);
      movePuck(p);

      /* THE POINTER CLEARS, IT DOES NOT POUR. Moving over the pad wipes
         mist off the land underneath; a stroke wipes a wider corridor.
         The smoke keeps rising off the floor on its own either way, so
         the room is still weather rather than a scratch card. */
      const gap = wipedAt ? Math.hypot(p.x - wipedAt.x, p.y - wipedAt.y) : 1e9;
      if (gap > WIPE_EVERY) {
        wipedAt = p;
        wipe(p.x, p.y, drawing.current ? WIPE_DRAW : 1);
      }
      if (!drawing.current) return;

      const prev = pts.current[pts.current.length - 1];
      if (prev) {
        const d = Math.hypot(p.x - prev.x, p.y - prev.y);
        if (d < 2) return;
        moved.current += d;
      }
      pts.current.push(p);
      if (pts.current.length > 600) pts.current.shift();

      const q = pts.current;
      let cx = 0;
      let cy = 0;
      for (const s of q) {
        cx += s.x;
        cy += s.y;
      }
      cx /= q.length;
      cy /= q.length;

      let total = 0;
      let prevA = Math.atan2(q[0].y - cy, q[0].x - cx);
      let rad = Math.hypot(q[0].x - cx, q[0].y - cy);
      let minRad = rad;
      for (let i = 1; i < q.length; i += 1) {
        const a = Math.atan2(q[i].y - cy, q[i].x - cx);
        let d = a - prevA;
        while (d > Math.PI) d -= Math.PI * 2;
        while (d < -Math.PI) d += Math.PI * 2;
        total += d;
        prevA = a;
        const hyp = Math.hypot(q[i].x - cx, q[i].y - cy);
        rad += hyp;
        if (hyp < minRad) minRad = hyp;
      }
      sweep.current = total;
      rad /= q.length;

      stroke();
      const turned = (Math.abs(sweep.current) * 180) / Math.PI;
      const round = rad >= MIN_RADIUS && minRad >= rad * ROUNDNESS;
      setProgress(round ? turned / SWEEP_TARGET : 0);
      if (round && turned >= SWEEP_TARGET) {
        drawing.current = false;
        pad.removeAttribute("data-drawing");
        emit(p.x, p.y, 16, 2.4);
        succeed();
      }
    };

    const onUp = (e: PointerEvent) => {
      if (!drawing.current) return;
      drawing.current = false;
      pad.removeAttribute("data-drawing");
      try {
        pad.releasePointerCapture(e.pointerId);
      } catch {}
      /* Let the trail breathe out rather than wiping it; the points go
         at once so a released stroke cannot keep accumulating sweep. */
      decay.current = DECAY_REST;
      pts.current = [];
      sweep.current = 0;
      moved.current = 0;
      setProgress(0);
    };

    pad.addEventListener("pointerenter", onEnter);
    pad.addEventListener("pointerleave", onLeave);
    pad.addEventListener("pointerdown", onDown);
    pad.addEventListener("pointermove", onMove);
    pad.addEventListener("pointerup", onUp);
    pad.addEventListener("pointercancel", onUp);
    return () => {
      pad.removeEventListener("pointerenter", onEnter);
      pad.removeEventListener("pointerleave", onLeave);
      pad.removeEventListener("pointerdown", onDown);
      pad.removeEventListener("pointermove", onMove);
      pad.removeEventListener("pointerup", onUp);
      pad.removeEventListener("pointercancel", onUp);
    };
  }, [reset, setProgress, stroke, succeed, wipe]);

  return (
    <div
      className="zdr"
      ref={(el) => {
        padRef.current = el;
        simRef(el);
      }}
    >
      {/* The weather. CSS only, so the room is alive before a single
          frame of JavaScript has run. */}
      <span className="zdr-fog" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>

      <canvas className="zdr-scene" ref={sceneRef} aria-hidden="true" />

      {/* AFTER the mist, because the hand is the cursor: it is in the
          room with the reader, not buried in the weather behind it. */}
      <HandRelief />
      <canvas className="zdr-canvas" ref={canvasRef} aria-hidden="true" />

      {/* The dashed ghost says a zero belongs here without drawing one
          for you; the arc over it is the live read-out of the turn. */}
      <svg className="zdr-guide" viewBox="0 0 240 240" aria-hidden="true">
        <circle className="zdr-ghost" cx="120" cy="120" r="82" />
        <circle className="zdr-arc" ref={arcRef} cx="120" cy="120" r="82" />
      </svg>

      {/* The one place a touch is a stroke rather than a scroll. */}
      <span className="zdr-zone" aria-hidden="true" />

      <span className="zdr-puck" ref={puckRef} aria-hidden="true" />

      <div className="zdr-cue">
        <span className="zdr-cue-k">Draw a zero</span>
        {/* A real anchor for a crawler, a keyboard and a no-JS reader.
            With JavaScript it handles its own navigation so that it
            works on the second press as well as the first, and so the
            URL never picks up a hash that would suppress the hold on
            the way back. */}
        <a
          className="zdr-skip"
          href={href}
          onClick={(e) => {
            e.preventDefault();
            release();
            leave();
          }}
        >
          Skip
        </a>
      </div>
    </div>
  );
}
