"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { buildCalligram, type Calligram } from "./condaccess-calligram";
/* ============================================================
   CondAccessBelt — WHAT THE MACHINE IS, AND WHAT THE GATEWAY SEES.

   A belt of outlined laptops drifts leftward past a glowing scanner
   line standing at the middle of the screen. Right of the line each
   one is a machine somebody is sitting at. At the line it dissolves
   into a cloud of orange pixels. Left of the line the same area is
   the only thing the gateway ever actually receives: packet lines and
   posture flags in small grey mono.

   That is the whole argument of the page in one picture. The person
   sees a laptop. The policy sees eighteen facts about it.

   ------------------------------------------------------------
   THE LAPTOP IS THE ONE WE ALREADY HAVE.

   `.wl-front` and its deck, hinge, lid, keys and trackpad come from
   components/izpages/mfa/windowslogin.css, the outlined machine built
   for the Windows-login page. Nothing here redraws it.

   It is normally folded by a scroll variable; setting `--wl-p: 1`
   puts it in its open state without dragging in `.wl-stage`, which
   carries a 210vh scroll run that would wreck a belt. The only new
   markup is what goes on the glass.

   ------------------------------------------------------------
   TWO KINDS OF ITEM, because the argument needs both: a bare machine,
   and a machine with its posture hanging off it as a stack of pills on
   leader lines. The dissolve does not care which — it eats whatever
   is to the right of the line, pills included.

   ------------------------------------------------------------
   THE DISSOLVE IS REAL, drawn on a 2D canvas every frame in card-local
   coordinates so the dots travel WITH the machine instead of sitting
   in a fixed cloud the machine slides through. Lit by a hash rather
   than stored particles: nothing is allocated per frame.
   ============================================================ */

type Item = {
  id: string;
  who: string;
  role: string;
  photo: string;
  /** the wallpaper behind the sign-in, so the machines read apart */
  wall: string;
  /** how many of the 25 checks this machine answers */
  signals: number;
  verdict: string;
  bad?: boolean;
  /** the directory account, under the name on the lock screen */
  domain: string;
  /** the status line along the foot of the screen */
  foot: string;
  /** the answer the scanner prints where the machine was */
  word: string;
  /** the vocabulary it is built out of */
  pool: string[];
};

const BIN = (s: string) =>
  s
    .split("")
    .map((c) => c.charCodeAt(0).toString(2).padStart(8, "0"))
    .join(" ");

/* THE VERDICT IS A CALLIGRAM. The scanner eats a machine and prints
   the answer in its place, and the answer's only substance is the
   vocabulary of what it just read. Solver in condaccess-calligram.ts;
   the technique is the one the zero on /what-is-zero-trust uses.

   Every token is padded to seven characters with a middot, because a
   short word stretched across a span turns into a smear. */
const pad = (w: string) => (w.length >= 7 ? w : w + "·".repeat(7 - w.length));

const ITEMS: readonly Item[] = [
  {
    id: "priya",
    who: "Priya S",
    domain: "CORP\priya.s",
    foot: "WINDOWS SIGN-IN · INSTASAFE AGENT CONNECTED",
    role: "Finance",
    photo: "/people/priya-s-256.webp",
    wall: "linear-gradient(140deg, #2b1a4d 0%, #4a2a6b 48%, #1d1330 100%)",
    signals: 25,
    verdict: "managed",
    word: "OK",
    pool: ["AGENT·ON", "BITLOCKER", "DOMAIN·JOINED", "PATCH·CURRENT", "FIREWALL·ON", "DEVICE·BOUND", "WS-FIN-014", "25/25·PASS", "SECURE·BOOT", "DEFS·2·DAYS", "SCREEN·LOCK", "TRUSTED"],
  },
  {
    id: "alen",
    who: "Alen Joseph",
    domain: "CORP\alen.joseph",
    foot: "WINDOWS SIGN-IN · INSTASAFE AGENT CONNECTED",
    role: "Infrastructure",
    photo: "/people/alen-joseph-256.webp",
    wall: "linear-gradient(140deg, #0f2a33 0%, #1c4b53 50%, #0a1a20 100%)",
    signals: 25,
    verdict: "managed",
    word: "OK",
    pool: ["AGENT·ON", "BITLOCKER", "DOMAIN·JOINED", "PATCH·CURRENT", "FIREWALL·ON", "DEVICE·BOUND", "WS-INF-087", "25/25·PASS", "SECURE·BOOT", "DEFS·1·DAY", "SCREEN·LOCK", "TRUSTED"],
  },
  {
    id: "neha",
    who: "Neha V",
    domain: "CORP\neha.v",
    foot: "ANDROID · WORK CONTAINER · AGENT CONNECTED",
    role: "Regional sales",
    photo: "/people/neha-v-256.webp",
    wall: "linear-gradient(140deg, #3a1f12 0%, #6b3a1c 52%, #22120a 100%)",
    signals: 21,
    verdict: "mobile",
    word: "OK",
    pool: ["CONTAINER", "ENROLLED", "ANDROID·15", "NOT·ROOTED", "SCREEN·LOCK", "DEVICE·BOUND", "21/25·PASS", "NO·DOMAIN", "FILE·CRYPTO", "REDUCED", "MOBILE", "WORK·ONLY"],
  },
  {
    id: "sophia",
    who: "Sophia S",
    domain: "CORP\sophia.s",
    foot: "WINDOWS SIGN-IN · NO FACTOR REGISTERED",
    role: "New starter",
    photo: "/people/sophia-s-256.webp",
    wall: "linear-gradient(140deg, #1b2a46 0%, #2f4a7a 50%, #111a2c 100%)",
    signals: 24,
    verdict: "managed",
    word: "2FA",
    pool: ["NO·FACTOR", "AGENT·ON", "BITLOCKER", "DOMAIN·JOINED", "24/25·PASS", "WS-FIN-031", "STEP·UP", "ENROL·NOW", "MACHINE·OK", "PATCH·CURRENT", "FIREWALL·ON", "ONE·MORE"],
  },
  {
    id: "arjun",
    who: "Arjun M",
    domain: "WORKGROUP\arjun",
    foot: "WINDOWS SIGN-IN · NO AGENT DETECTED",
    role: "Partner engineer",
    photo: "/people/arjun-m-256.webp",
    wall: "linear-gradient(140deg, #3d1620 0%, #6d2232 52%, #240b11 100%)",
    signals: 9,
    verdict: "unenrolled",
    bad: true,
    word: "403",
    pool: ["NO·AGENT", "NOT·JOINED", "UNENCRYPTED", "2·PATCHES·OLD", "DEFS·19·DAYS", "NOT·BOUND", "9/25·PASS", "DESKTOP-4KQ2N1", "REFUSED", "HARD·FAIL", "PARTNER", "OWN·LAPTOP"],
  },
  {
    id: "ext",
    who: "Contract auditor",
    domain: "(not joined)",
    foot: "WINDOWS SIGN-IN · NO AGENT DETECTED",
    role: "External",
    photo: "/people/ext-auditor-256.webp",
    wall: "linear-gradient(140deg, #22202c 0%, #3d3950 50%, #15131c 100%)",
    signals: 11,
    verdict: "unknown",
    bad: true,
    word: "404",
    pool: ["NO·DEVICE·ID", "UNREPORTABLE", "NOT·JOINED", "NOT·BOUND", "NO·AGENT", "11/25·PASS", "UNKNOWN", "REFUSED", "NOTHING", "NO·POSTURE", "EXTERNAL", "HARD·FAIL"],
  },
];

const PALETTE = ["#FF4A12", "#FF5A1F", "#FF6B2C", "#FF8A3D", "#FFB06A", "#FFD9B5", "#FFF3E6"];

/** 32-bit integer hash: the dots are lit by arithmetic, not stored. */
function hash(a: number, b: number, c: number) {
  let h = (a * 374761393 + b * 668265263 + c * 2147483647) | 0;
  h = ((h ^ (h >>> 13)) * 1274126177) | 0;
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

const mod = (n: number, m: number) => ((n % m) + m) % m;

/* One verdict, solved once the font is ready. Solving it before then
   measures a fallback face and the letterform comes out wrong.

   THE WORDS SCRAMBLE, a few at a time, the way the zero on
   /what-is-zero-trust does on hover. Here there is nothing to hover,
   so it runs by itself: the verdict is a live readout of a machine
   being read, and a readout that never moves is a photograph of one.

   The scramble writes textContent on the nodes directly rather than
   going through state. Fifty-odd slots re-rendering five times a
   second would be the most expensive thing on the page, and React has
   no opinion worth having about a character that is about to change
   again in 70ms. */
const SCRAMBLE = "ABCDEFGHJKLMNPQRSTUVWXYZ0123456789/·-";

function Verdict({ word, pool }: { word: string; pool: string[] }) {
  const [cal, setCal] = useState<Calligram | null>(null);
  const padded = useMemo(() => pool.map(pad), [pool]);
  const refs = useRef<Array<SVGTextElement | null>>([]);

  useEffect(() => {
    let dead = false;
    const build = () => {
      if (dead) return;
      setCal(buildCalligram(word, padded, { perGlyph: 262, rows: 17 }));
    };
    if (document.fonts?.ready) document.fonts.ready.then(build).catch(build);
    else build();
    return () => {
      dead = true;
    };
  }, [word, padded]);

  useEffect(() => {
    if (!cal) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    /* which slots are mid-scramble, and how far through */
    const live = new Map<number, number>();
    const id = window.setInterval(() => {
      /* keep a handful going at once: enough that the field is never
         still, few enough that it never reads as noise */
      while (live.size < 5) {
        const k = Math.floor(Math.random() * cal.slots.length);
        if (!live.has(k)) live.set(k, 0);
        else break;
      }

      for (const [k, step] of [...live]) {
        const el = refs.current[k];
        const real = cal.slots[k].t;
        if (!el) {
          live.delete(k);
          continue;
        }
        /* settle left to right, two characters a tick */
        const done = Math.floor(step * 2);
        if (done >= real.length) {
          el.textContent = real;
          live.delete(k);
          continue;
        }
        let out = real.slice(0, done);
        for (let c = done; c < real.length; c++) {
          /* a middot stays a middot: scrambling the separators makes
             the whole field flicker rather than the words */
          out += real[c] === "·" ? "·" : SCRAMBLE[Math.floor(Math.random() * SCRAMBLE.length)];
        }
        el.textContent = out;
        live.set(k, step + 1);
      }
    }, 70);

    return () => window.clearInterval(id);
  }, [cal]);

  if (!cal) return null;
  return (
    <svg className="cab-verdict" viewBox={`0 0 ${cal.w} ${cal.h}`} aria-hidden="true">
      {cal.slots.map((s, i) => (
        <text
          key={i}
          ref={(el) => {
            refs.current[i] = el;
          }}
          className={s.tick ? "cab-tick" : undefined}
          x={s.x}
          /* the slot's y is the row centre; SVG's y is the baseline */
          y={s.y + s.f * 0.34}
          fontSize={s.f}
          textAnchor="middle"
          textLength={s.w}
          lengthAdjust="spacingAndGlyphs"
        >
          {s.t}
        </text>
      ))}
    </svg>
  );
}

export function CondAccessBelt() {
  const belt = useRef<HTMLDivElement | null>(null);
  const cards = useRef<Array<HTMLDivElement | null>>([]);
  const codes = useRef<Array<HTMLDivElement | null>>([]);
  const canvas = useRef<HTMLCanvasElement | null>(null);
  const num = useRef<HTMLSpanElement | null>(null);
  const pct = useRef<HTMLSpanElement | null>(null);

  const setCard = useCallback((i: number) => (n: HTMLDivElement | null) => {
    cards.current[i] = n;
  }, []);
  const setCode = useCallback((i: number) => (n: HTMLDivElement | null) => {
    codes.current[i] = n;
  }, []);

  useEffect(() => {
    const beltEl = belt.current;
    const cv = canvas.current;
    if (!beltEl || !cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    /* ── geometry, measured on load and on resize ───────────── */
    let cw = 0;
    let ch = 0;
    let gap = 0;
    let span = 0;
    let period = 0;
    let Lx = 0;
    let dpr = 1;
    /* THE SOLID PARTS OF EACH CARD, in card-local pixels.

       The dissolve used to walk the whole card rectangle, so it threw
       pixels across the empty space above, below and between the
       machine and its pills: the line looked like it was grinding air.
       Only these boxes are ever lit, so the cloud has the shape of the
       thing being eaten.

       THE LID AND THE DECK, not the machine wrapper. The wrapper is a
       rectangle noticeably taller than the laptop inside it, so once
       most of a machine had passed the only thing left was a hard
       orange BOX hanging in the air. Measuring the two parts that are
       actually drawn keeps the cloud the shape of a laptop to the
       last column. Re-measured whenever the belt resizes. */
    const solids: Array<Array<{ x: number; y: number; w: number; h: number }>> = [];

    const measureSolids = () => {
      for (let i = 0; i < ITEMS.length; i++) {
        const card = cards.current[i];
        if (!card) continue;
        const cr = card.getBoundingClientRect();
        const boxes: Array<{ x: number; y: number; w: number; h: number }> = [];
        card
          .querySelectorAll<HTMLElement>(".wl-lid, .wl-deckwrap")
          .forEach((el) => {
            const r = el.getBoundingClientRect();
            if (r.width < 2 || r.height < 2) return;
            boxes.push({ x: r.left - cr.left, y: r.top - cr.top, w: r.width, h: r.height });
          });
        solids[i] = boxes;
      }
    };

    const measure = () => {
      const c0 = cards.current[0];
      if (!c0) return;
      const r = c0.getBoundingClientRect();
      cw = r.width;
      ch = r.height;
      gap = parseFloat(getComputedStyle(beltEl).getPropertyValue("--gap")) || 0;
      span = cw + gap;
      period = span * ITEMS.length;
      Lx = window.innerWidth / 2;
      dpr = Math.min(devicePixelRatio || 1, 2);
      const br = beltEl.getBoundingClientRect();
      cv.width = Math.max(1, Math.round(br.width * dpr));
      cv.height = Math.max(1, Math.round(br.height * dpr));
      cv.style.width = `${br.width}px`;
      cv.style.height = `${br.height}px`;
      measureSolids();
    };
    measure();
    /* the belt starts with the first machine already biting the line */
    let off = window.innerWidth / 2 - cw * 0.62;

    const ro = new ResizeObserver(() => measure());
    ro.observe(beltEl);

    /* ── speed, hover, drag ─────────────────────────────────── */
    /* 30% quicker than the reference's drift: at the old rate a
       machine took the better part of ten seconds to cross. */
    const auto = () => (reduced ? 0 : -0.0975 * window.innerWidth);
    let vel = auto();
    let hover = 0;
    let hoverWant = 0;
    let dragging = false;
    let lastX = 0;
    let lastT = 0;

    const onEnter = () => (hoverWant = 1);
    const onLeave = () => (hoverWant = 0);
    const onDown = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      lastT = performance.now();
      beltEl.setPointerCapture(e.pointerId);
      beltEl.classList.add("is-drag");
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      const now = performance.now();
      const dx = e.clientX - lastX;
      const dt = Math.max(8, now - lastT);
      off += dx;
      vel = (dx / dt) * 1000 * 0.8 + vel * 0.2;
      lastX = e.clientX;
      lastT = now;
    };
    const onUp = (e: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      try {
        beltEl.releasePointerCapture(e.pointerId);
      } catch {}
      beltEl.classList.remove("is-drag");
    };
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) vel += -e.deltaX * 6;
    };

    beltEl.addEventListener("pointerenter", onEnter);
    beltEl.addEventListener("pointerleave", onLeave);
    beltEl.addEventListener("pointerdown", onDown);
    beltEl.addEventListener("pointermove", onMove);
    beltEl.addEventListener("pointerup", onUp);
    beltEl.addEventListener("pointercancel", onUp);
    beltEl.addEventListener("wheel", onWheel, { passive: true });

    /* ── free sparks ────────────────────────────────────────── */
    type Spark = { x: number; y: number; vx: number; vy: number; s: number; c: string; life: number };
    const sparks: Spark[] = [];

    /* ── the counter ────────────────────────────────────────── */
    let shownNum = 0;
    let lastCrossing = -1;

    let raf = 0;
    let prev = performance.now();
    let t = 0;
    let onScreen = true;
    const io = new IntersectionObserver((es) => {
      onScreen = es[0]?.isIntersecting ?? true;
    });
    io.observe(beltEl);

    const frame = () => {
      raf = requestAnimationFrame(frame);
      const now = performance.now();
      const dt = Math.min(0.05, (now - prev) / 1000);
      prev = now;
      if (!onScreen || cw < 1) return;
      t += dt;

      hover += (hoverWant - hover) * (1 - Math.exp(-dt * 4));
      if (!dragging) {
        const want = auto() * (1 - 0.65 * hover);
        vel += (want - vel) * (1 - Math.exp(-dt * 2.2));
        off += vel * dt;
      }

      const br = beltEl.getBoundingClientRect();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, br.width, br.height);

      let crossing = -1;
      let progress = 0;

      for (let i = 0; i < ITEMS.length; i++) {
        const x = mod(off + i * span + span, period) - span;
        const cut = Math.max(0, Math.min(cw, Lx - x));
        const card = cards.current[i];
        const code = codes.current[i];
        if (!card || !code) continue;

        card.style.transform = `translate3d(${x}px,0,0)`;
        code.style.transform = `translate3d(${x}px,0,0)`;

        if (cut > 0) {
          /* a hard straight edge exactly at the line, and the last
             26px of the machine softened into the particles */
          card.style.clipPath = `inset(0 0 0 ${cut}px round 0 14px 14px 0)`;
          card.style.maskImage = `linear-gradient(90deg, transparent ${cut}px, rgba(0,0,0,.35) ${cut + 22}px, #000 ${cut + 64}px)`;
        } else {
          card.style.clipPath = "";
          card.style.maskImage = "";
        }
        code.style.clipPath = `inset(0 ${Math.max(0, cw - cut)}px 0 0)`;
        code.style.visibility = cut > 0 ? "visible" : "hidden";

        if (cut > 0 && cut < cw) {
          crossing = i;
          progress = cut / cw;
        }

        /* ── the dissolve ───────────────────────────────────── */
        const right = x + cw;
        if (cut > 0 && right > Lx) {
          const top = card.offsetTop;

          /* 1. haze, over the solid parts only, for the same reason */
          const hazeW = Math.min(150, right - Lx);
          if (hazeW > 0) {
            const g = ctx.createLinearGradient(Lx, 0, Lx + 150, 0);
            g.addColorStop(0, "rgba(255,96,40,.42)");
            g.addColorStop(1, "rgba(255,96,40,0)");
            ctx.fillStyle = g;
            for (const b of solids[i] || []) {
              const bx = Math.max(Lx, x + b.x);
              const bw = Math.min(x + b.x + b.w, Lx + 150) - bx;
              if (bw > 0) ctx.fillRect(bx, top + b.y, bw, b.h);
            }
          }

          /* 2. THE DISSOLVE, fixed to the machine's own surface so the
                dots travel WITH it rather than sitting in a cloud it
                slides through.

                Smooth, not dithered. The first version lit each cell
                by a hash threshold and drew it fully opaque, so the
                cloud was binary noise with visible holes and a hard
                outer edge. Now the threshold only decides WHETHER a
                cell exists and the probability is carried into its
                ALPHA as well, so density and opacity fall off
                together and the machine melts instead of pixelating.
                A finer grid and a wider field do the rest. */
          const G = 2;
          /* A BAND AT THE LINE, NOT A FIELD OVER THE MACHINE. At 42%
             of a card the cloud covered most of the laptop and read as
             a textured rectangle laid over it rather than as an edge
             eating it. A tight band with a steeper falloff is what
             makes it look like the line is doing the work. */
          const R = Math.min(0.17 * cw, 118);
          const boxes = solids[i] || [];
          if (!boxes.length) continue;
          const gx0 = Math.floor(cut / G);
          const gx1 = Math.ceil(Math.min(cw, cut + R) / G);
          for (let gx = gx0; gx < gx1; gx++) {
            const sx = x + gx * G;
            const d = sx - Lx;
            if (d < 0 || d > R) continue;
            const lx = gx * G; /* card-local x */
            const cols = boxes.filter((b) => lx >= b.x - 2 && lx <= b.x + b.w + 2);
            if (!cols.length) continue;
            /* a gentler curve than the old 1.7: the cloud reaches
               further and thins without a shoulder */
            const p = Math.pow(1 - d / R, 1.75);
            const rowMin = Math.floor(Math.min(...cols.map((b) => b.y)) / G) - 4;
            const rowMax = Math.ceil(Math.max(...cols.map((b) => b.y + b.h)) / G) + 4;
            for (let row = rowMin; row < rowMax; row++) {
              const ly = row * G;
              /* How solid this point is, vertically. Density fell off
                 horizontally but stopped dead at the solid's upper and
                 lower edges, which is exactly what drew the
                 straight-sided box hanging in the air at the end of a
                 pass. Inside, it tapers over the last 14px; outside,
                 it carries 8px of spill. Either way the cloud ends in
                 air rather than on a rule. */
              let solidity = 0;
              for (const b of cols) {
                if (ly >= b.y && ly <= b.y + b.h) {
                  const dEdge = Math.min(ly - b.y, b.y + b.h - ly);
                  solidity = Math.max(solidity, Math.min(1, dEdge / 14));
                } else {
                  const dOut = ly < b.y ? b.y - ly : ly - (b.y + b.h);
                  if (dOut <= 8) solidity = Math.max(solidity, (1 - dOut / 8) * 0.22);
                }
              }
              if (solidity <= 0.001) continue;

              const base = p * solidity;
              const hv = hash(gx, row, i);
              /* THE CAP IS WHAT KEEPS IT GRANULAR. Allowed to reach
                 0.95 the field filled in solid at the line and read as
                 an orange rectangle, not a dissolve. Holding the
                 densest point near two thirds leaves gaps all the way
                 in, so it stays made of pixels. */
              if (hv >= Math.min(0.68, base * 0.9)) continue;

              /* and how strongly, so density and opacity fall off
                 together and the outer edge fades rather than stops */
              let a = Math.min(0.92, base * 0.9 + 0.06);
              if (!reduced) {
                /* a slow shimmer, a tenth of the cells, four times a
                   second: alive without strobing */
                const tw = hash(gx, row, Math.floor(t * 4) + 97);
                if (tw < 0.1) a *= 0.35;
              }

              const h2 = hash(row, gx, i + 31);
              const ci = d < 12 ? 4 + Math.floor(h2 * 3) : Math.floor(h2 * h2 * PALETTE.length);
              ctx.globalAlpha = a;
              ctx.fillStyle = PALETTE[Math.min(PALETTE.length - 1, ci)];
              /* under the 2px grid, so neighbours never close up */
              const size = 0.85 + h2 * 1.0;
              const jx = reduced ? 0 : (hash(gx, row, i + 7) - 0.5) * 1.1;
              const jy = reduced ? 0 : (hash(row, gx, i + 11) - 0.5) * 1.1;
              ctx.fillRect(sx + jx, top + ly + jy, size, size);
            }
          }
          ctx.globalAlpha = 1;

          /* 3. a few free embers drifting over the code side */
          if (!reduced) {
            const bs = solids[i] || [];
            for (let k = 0; k < 3; k++) {
              if (Math.random() > 0.7 || !bs.length) continue;
              /* pick a solid that the line is actually inside */
              const live = bs.filter((b) => x + b.x < Lx && x + b.x + b.w > Lx);
              if (!live.length) continue;
              const b = live[Math.floor(Math.random() * live.length)];
              sparks.push({
                x: Lx + Math.random() * 30,
                y: top + b.y - 6 + Math.random() * (b.h + 12),
                vx: -30 + Math.random() * 70 + vel * 0.6,
                vy: (Math.random() - 0.5) * 50,
                s: 0.8 + Math.random() * 1.8,
                c: PALETTE[Math.floor(Math.random() * PALETTE.length)],
                life: 0.3 + Math.random() * 0.8,
              });
            }
          }
        }
      }

      /* sparks */
      for (let k = sparks.length - 1; k >= 0; k--) {
        const s = sparks[k];
        s.life -= dt;
        if (s.life <= 0) {
          sparks.splice(k, 1);
          continue;
        }
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        ctx.globalAlpha = Math.min(1, s.life * 2.2);
        ctx.fillStyle = s.c;
        ctx.fillRect(s.x, s.y, s.s, s.s);
      }
      ctx.globalAlpha = 1;

      /* ── the counter follows whichever machine is crossing ── */
      if (crossing >= 0) {
        const item = ITEMS[crossing];
        if (crossing !== lastCrossing) {
          lastCrossing = crossing;
          shownNum = 0;
          if (pct.current) {
            pct.current.textContent = item.verdict;
            pct.current.dataset.bad = item.bad ? "yes" : "";
          }
        }
        const target = Math.round(item.signals * progress);
        shownNum += (target - shownNum) * Math.min(1, dt * 14);
        if (num.current) num.current.textContent = `${Math.round(shownNum)} / 25`;
      }
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      beltEl.removeEventListener("pointerenter", onEnter);
      beltEl.removeEventListener("pointerleave", onLeave);
      beltEl.removeEventListener("pointerdown", onDown);
      beltEl.removeEventListener("pointermove", onMove);
      beltEl.removeEventListener("pointerup", onUp);
      beltEl.removeEventListener("pointercancel", onUp);
      beltEl.removeEventListener("wheel", onWheel);
    };
  }, []);

  return (
    <section className="ca-sec ca-sec-belt" id="seen">
      <div className="ca-wrap">
        <div className="ca-head ca-head-wide">
          <span className="iz-ey">What the gateway receives</span>
          <h2 className="ca-h2">
            A person sees a laptop. <em>Policy sees the facts about it.</em>
          </h2>
          <p className="ca-sub">
            Drag the belt, or let it run. Everything to the right of the line is a machine somebody
            is sitting at. Everything to the left is what actually arrives.
          </p>
        </div>
      </div>

      <div className="cab-belt" ref={belt}>
        {/* the verdict side, masked so the oldest dissolves into the page */}
        <div className="cab-codes" aria-hidden="true">
          {ITEMS.map((it, i) => (
            <div className="cab-code" key={it.id} ref={setCode(i)}>
              <Verdict word={it.word} pool={it.pool} />
            </div>
          ))}
        </div>

        {/* the machines */}
        <div className="cab-cards">
          {ITEMS.map((it, i) => (
            <div className="cab-card" key={it.id} ref={setCard(i)}>
              <div className="cab-lap">
                {/* THE OUTLINED LAPTOP FROM windowslogin.css. `--wl-p: 1`
                    is its open state; `.wl-stage` is deliberately not
                    used, because it carries a 210vh scroll run. */}
                <div
                  className="wl-machine cab-machine"
                  style={{ "--wl-p": 1 } as React.CSSProperties}
                >
                  <div className="wl-front xl-root">
                    <div className="wl-deckwrap" aria-hidden="true">
                      <div className="wl-deck">
                        <span className="wl-keys" />
                        <span className="wl-trackpad" />
                        <span className="wl-lip" />
                      </div>
                    </div>
                    <div className="wl-hinge" aria-hidden="true" />
                    <div className="wl-fold">
                      <div className="wl-lid">
                        <span className="wl-cam" aria-hidden="true" />
                        <div className="wl-glass">
                          <div className="cab-boot" style={{ background: it.wall }}>
                            <span className="cab-arc" aria-hidden="true" />
                            <span className="cab-clock">
                              <b>10:39</b>
                              <i>Sunday, 19 July</i>
                            </span>
                            <span className="cab-who">
                              <img src={it.photo} alt="" width={96} height={96} />
                              <b>{it.who}</b>
                              <i>{it.domain}</i>
                              <span className="cab-field">
                                <u>Password</u>
                                <em />
                              </span>
                            </span>
                            <span className="cab-foot">{it.foot}</span>
                          </div>
                        </div>
                      </div>
                      <span className="wl-shell" aria-hidden="true" />
                    </div>
                  </div>
                </div>
              </div>

            </div>
          ))}
        </div>

        <canvas className="cab-fx" ref={canvas} aria-hidden="true" />

        {/* INSIDE THE BELT, not the section. Positioned against the
            section they were measured from its padded top edge, so the
            line ran up through the heading and the counter landed on
            top of the headline. */}
        <div className="cab-scan" aria-hidden="true">
          <i />
          <b />
        </div>
        <div className="cab-badge" aria-hidden="true">
        <span className="cab-badge-label">Device signals read</span>
        <span className="cab-badge-pill">
          <span className="cab-num" ref={num}>
            0 / 25
          </span>
          <span className="cab-pct" ref={pct}>
            managed
          </span>
        </span>
        </div>
      </div>
    </section>
  );
}
