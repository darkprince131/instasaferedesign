"use client";

import { useEffect, useRef } from "react";
import { ArrowRight } from "@phosphor-icons/react";

/* ============================================================
   CondAccessHero — the threshold.

   A laptop on a plinth in front of a lit arch. The arch is the access
   decision and the warm light is the only colour in the frame, which
   is the whole argument of the page in one picture: the machine is
   what stands at the door, and something inside decides.

   ------------------------------------------------------------
   ONE PLATE, FOUR LAYERS, NO VIDEO.

   The still is generated art. Everything that moves is drawn over it
   in the browser, registered to coordinates measured off the plate
   itself rather than guessed:

     glow   a radial at the arch mouth that breathes
     dust   particles rising through the light cone
     scan   a bar crossing the machine, once in a while
     push   the whole plate eased toward the reader on scroll

   THE LAYERS LIVE INSIDE THE PLATE WRAPPER, not beside it. One
   transform scales the picture and its overlays together, so the glow
   stays in the arch and the scan stays on the machine at every scroll
   position and every viewport. Registering them separately means
   maintaining the same transform in four places and watching them
   drift apart the first time the aspect ratio changes.

   ------------------------------------------------------------
   MEASURED, NOT EYEBALLED. The plate is 1774x887. A luminance pass
   over it puts the arch glow's centroid at 0.741/0.484 with its peak
   at 0.902/0.458, the machine's dark mass between 0.62 and 0.78 across
   and 0.50 and 0.85 down, and confirms the left 42% is empty — which
   is where the copy goes, and why the prompt that made the picture
   reserved it. Those numbers are CSS custom properties, so they can be
   retuned against a new plate without touching this file.

   ------------------------------------------------------------
   THE BAND IS DARK ON BOTH THEMES. The picture is a night scene and
   there is no paper version of it. Rather than pretend, the hero is a
   deliberately inverted band and the page returns to paper underneath
   it. That means re-declaring `color` and the orange aliases here:
   `.ca` sets `color` on itself and home2.css aliases `--orange` on
   `.iz`, so a child inside an inverted band inherits the computed
   paper ink and paints its accent at about 2.3:1.
   ============================================================ */

const DEMO = "/book-a-demo/";

/* ── the plate, and the screen inside it ─────────────────────
   Natural size of threshold.webp, and the four corners of the laptop
   lid as fractions of it. The corners were read off a percentage grid
   rendered over the plate and then checked by filling the quad and
   looking at it, which is the only way to be sure: a rotated
   quadrilateral in perspective has no bounding box that means
   anything, and every value here would otherwise be a guess. */
const PLATE_W = 1774;
const PLATE_H = 887;
const SCREEN = {
  tl: [0.759, 0.515],
  tr: [0.906, 0.463],
  br: [0.872, 0.776],
  bl: [0.712, 0.778],
} as const;

/* the plane's own coordinate space, mapped onto that quad */
const PLANE = 100;

/* ── a homography, so the overlay is IN the screen ───────────
   The lid is rotated and in perspective. Anything drawn on it with a
   plain translate travels down the VIEWPORT, which reads as a bar
   passing in front of the machine rather than a scan running across
   its surface. Mapping a unit square onto the measured quad puts the
   overlay in the screen's own plane, so its travel follows the lid's
   axis and its edges stay parallel to the lid's edges at every size.

   Standard 2D projective solve: build the basis for the source square
   and the destination quad, then compose one with the adjugate of the
   other. */
function adj(m: number[]) {
  return [
    m[4] * m[8] - m[5] * m[7], m[2] * m[7] - m[1] * m[8], m[1] * m[5] - m[2] * m[4],
    m[5] * m[6] - m[3] * m[8], m[0] * m[8] - m[2] * m[6], m[2] * m[3] - m[0] * m[5],
    m[3] * m[7] - m[4] * m[6], m[1] * m[6] - m[0] * m[7], m[0] * m[4] - m[1] * m[3],
  ];
}
function mulmm(a: number[], b: number[]) {
  const c = new Array(9).fill(0);
  for (let i = 0; i < 3; i++)
    for (let j = 0; j < 3; j++) {
      let s = 0;
      for (let k = 0; k < 3; k++) s += a[3 * i + k] * b[3 * k + j];
      c[3 * i + j] = s;
    }
  return c;
}
function mulmv(m: number[], v: number[]) {
  return [
    m[0] * v[0] + m[1] * v[1] + m[2] * v[2],
    m[3] * v[0] + m[4] * v[1] + m[5] * v[2],
    m[6] * v[0] + m[7] * v[1] + m[8] * v[2],
  ];
}
function basis(p: number[][]) {
  const m = [p[0][0], p[1][0], p[2][0], p[0][1], p[1][1], p[2][1], 1, 1, 1];
  const v = mulmv(adj(m), [p[3][0], p[3][1], 1]);
  return mulmm(m, [v[0], 0, 0, 0, v[1], 0, 0, 0, v[2]]);
}
function toMatrix3d(dst: number[][]) {
  const src = [
    [0, 0],
    [PLANE, 0],
    [PLANE, PLANE],
    [0, PLANE],
  ];
  const h = mulmm(basis(dst), adj(basis(src)));
  const t = h.map((v) => v / h[8]);
  /* CSS matrix3d is column-major, and the 3x3 projective matrix drops
     into it with the z row and column left as identity */
  return `matrix3d(${t[0]},${t[3]},0,${t[6]},${t[1]},${t[4]},0,${t[7]},0,0,1,0,${t[2]},${t[5]},0,${t[8]})`;
}

export function CondAccessHero() {
  const root = useRef<HTMLElement | null>(null);
  const dust = useRef<HTMLCanvasElement | null>(null);
  const plate = useRef<HTMLDivElement | null>(null);
  const screen = useRef<HTMLDivElement | null>(null);

  /* ── scroll: one number, written to CSS ──────────────────────
     The plate eases toward the reader and the copy lifts a little
     faster, which is the only parallax here. Everything else is on its
     own slow clock, because a hero that only moves when you scroll
     looks broken while you read it. */
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    let lastP = -1;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      const r = el.getBoundingClientRect();
      const run = r.height || 1;
      const p = Math.max(0, Math.min(1, -r.top / run));
      if (Math.abs(p - lastP) < 0.0008) return;
      lastP = p;
      el.style.setProperty("--p", p.toFixed(4));
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  /* ── put the screen plane where the screen is ────────────────
     `object-fit: cover` means the plate is cropped, and by how much
     depends on the viewport, so the quad's pixel position has to be
     recomputed whenever the box changes. Everything here is read in
     LAYOUT space — offset/client sizes, not bounding rects — because
     the parent carries a scroll scale and the plane must be positioned
     before that transform, not after it. The scale then applies to the
     picture and the plane together, which is the whole reason the
     overlays live inside the plate wrapper. */
  useEffect(() => {
    const host = plate.current;
    const el = screen.current;
    if (!host || !el) return;

    const place = () => {
      const cw = host.clientWidth;
      const ch = host.clientHeight;
      if (cw < 2 || ch < 2) return;

      /* object-position is a breakpoint decision in the stylesheet, so
         read it back rather than hardcoding it twice */
      const op = getComputedStyle(host.querySelector("img") as Element).objectPosition;
      const [opx, opy] = op.split(" ").map((v) => (parseFloat(v) || 0) / 100);

      const scale = Math.max(cw / PLATE_W, ch / PLATE_H);
      const w = PLATE_W * scale;
      const h = PLATE_H * scale;
      const ox = (cw - w) * (Number.isFinite(opx) ? opx : 0.5);
      const oy = (ch - h) * (Number.isFinite(opy) ? opy : 0.5);

      const pt = (q: readonly [number, number]) => [q[0] * w + ox, q[1] * h + oy];
      el.style.transform = toMatrix3d([pt(SCREEN.tl), pt(SCREEN.tr), pt(SCREEN.br), pt(SCREEN.bl)]);
      el.dataset.ready = "yes";
    };

    place();
    const ro = new ResizeObserver(place);
    ro.observe(host);
    return () => ro.disconnect();
  }, []);

  /* ── dust in the light cone ──────────────────────────────────
     Particles are seeded in plate-relative coordinates and drawn in
     canvas pixels, so they sit in the beam at any size. They rise,
     because warm air does, and fade at both ends of their life so
     nothing pops in or out.

     The cone is narrow and sits left of the arch peak: in the plate
     the light spills toward the machine, not symmetrically. */
  useEffect(() => {
    const cv = dust.current;
    const el = root.current;
    if (!cv || !el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = cv.getContext("2d");
    if (!ctx) return;

    type Mote = { x: number; y: number; vy: number; vx: number; r: number; life: number; max: number };
    let motes: Mote[] = [];
    let w = 0;
    let h = 0;
    let dpr = 1;

    const seed = (m: Mote, fresh: boolean) => {
      /* the cone: x 0.60-0.92 of the plate, rising from low in frame */
      m.x = 0.6 + Math.random() * 0.32;
      m.y = fresh ? 0.45 + Math.random() * 0.5 : 0.92 + Math.random() * 0.1;
      m.vy = -(0.012 + Math.random() * 0.022);
      m.vx = (Math.random() - 0.5) * 0.01;
      m.r = 0.7 + Math.random() * 2.1;
      m.max = 3 + Math.random() * 4;
      m.life = fresh ? Math.random() * m.max : 0;
    };

    const size = () => {
      const r = cv.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = Math.max(1, Math.round(r.width));
      h = Math.max(1, Math.round(r.height));
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      /* density follows area, so a wide monitor is not emptier than a
         laptop and a phone is not a snowstorm. The first pass was too
         sparse to read at all once the plate was behind it: measured
         against the picture, the beam needs roughly twice this many
         motes before it looks lit rather than dusty. */
      const want = Math.round(Math.max(44, Math.min(190, (w * h) / 8200)));
      if (motes.length !== want) {
        motes = Array.from({ length: want }, () => {
          const m = { x: 0, y: 0, vy: 0, vx: 0, r: 1, life: 0, max: 1 };
          seed(m, true);
          return m;
        });
      }
    };

    size();
    const ro = new ResizeObserver(size);
    ro.observe(cv);

    let raf = 0;
    let last = performance.now();
    let onScreen = true;
    const io = new IntersectionObserver((es) => {
      onScreen = es[0]?.isIntersecting ?? true;
    });
    io.observe(cv);

    const tick = () => {
      raf = requestAnimationFrame(tick);
      const now = performance.now();
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      /* the observer is the fast path, the rect is the safety net: a
         missed delivery would otherwise strand this for good */
      if (!onScreen) {
        const r = cv.getBoundingClientRect();
        if (r.bottom > 0 && r.top < window.innerHeight) onScreen = true;
        else return;
      }
      if (w < 2 || h < 2) return;

      ctx.clearRect(0, 0, w, h);
      for (const m of motes) {
        m.life += dt;
        if (m.life > m.max) seed(m, false);
        m.x += m.vx * dt;
        m.y += m.vy * dt;

        /* in and out, so nothing appears or vanishes on a hard edge */
        const t = m.life / m.max;
        const fade = Math.min(1, t * 5) * Math.min(1, (1 - t) * 3.2);
        if (fade <= 0.01) continue;

        ctx.globalAlpha = fade * 0.9;
        ctx.fillStyle = "#ffc49b";
        ctx.beginPath();
        ctx.arc(m.x * w, m.y * h, m.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  return (
    <section className="cah" ref={root}>
      {/* THE PLATE AND ITS OVERLAYS SHARE ONE TRANSFORM */}
      <div className="cah-plate" aria-hidden="true" ref={plate}>
        <img
          className="cah-img"
          src="/condaccess/threshold.webp"
          alt=""
          width={1774}
          height={887}
          fetchPriority="high"
          decoding="async"
        />
        <div className="cah-glow" />
        <canvas className="cah-dust" ref={dust} />

        {/* THE SCREEN'S OWN PLANE. A 100x100 space mapped onto the lid,
            so anything inside it travels along the lid's axis and keeps
            its edges parallel to the lid's edges. */}
        <div className="cah-screen" ref={screen}>
          <div className="cah-scan" />
          <div className="cah-sheen" />
        </div>
        {/* the copy side is already dark in the plate; this only deepens
            it enough to hold body text at AA without flattening the arch */}
        <div className="cah-scrim" />
      </div>

      <div className="cah-in">
        <div className="cah-copy">
          <span className="cah-ey">Conditional access</span>
          {/* VENDOR-NEUTRAL, like the rest of the page. This was a
              Microsoft licence-tier headline, which named one case of a
              general thing in the one place everybody reads.

              No hard break: a forced line plus wrapping orphaned the
              last word, and balance keeps the accent clause whole at
              every width. */}
          <h1 className="cah-h1">
            The credential is right. <em>Is the device?</em>
          </h1>
          <p className="cah-lead">
            Conditional access asks the second question. Before an application opens, the device has
            to answer for itself, and the answer is yes or no.
          </p>
          <div className="cah-cta">
            <a href={DEMO} className="iz-btn iz-btn-pri" data-cta="conditional_access_hero">
              Book a demo
              <ArrowRight size={15} weight="bold" aria-hidden="true" />
            </a>
            <a href="#what" className="iz-btn cah-ghost">
              See how it works
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
