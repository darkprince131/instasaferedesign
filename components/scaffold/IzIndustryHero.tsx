"use client";

import { useEffect, useRef } from "react";
import { CityArt } from "./cityart/CityArt";
import type { IndustryHero } from "./industry-hero-data";
import "./industry-hero.css";

/* ============================================================
   IzIndustryHero — the full-bleed hero for industry pages that
   have a traced plate (see industry-hero-data.ts).

   ANATOMY (one flex column, the scene absolutely behind it):
     .izih            gradient field, min 100svh; the nav floats over it
       .izih-scene    absolute, inset 0, behind everything
         .izih-sheet  drafting grid + rulers (sheet variant only)
         .izih-bloom  horizon glow rising from the ground
         .izih-mv     the only thing that counter-parallaxes; anchored
                      to the bottom, --izih-scene tall
           .izih-ink  a gradient-painted layer MASKED by the plate SVG:
                      the ink is whatever the gradient says
       .izih-stage    flex:1; the copy centred in it, nav-height padded
         .izih-copy   eyebrow / h1 / sub / two pills
       .izih-plate    a spacer, --izih-band tall: decides where the
                      copy's centre lands

   WHY A MASK AND NOT AN <img>
   An <img> can only show the plate's baked colour (white). As a
   CSS mask the plate cuts the ink out of a gradient, so one file
   serves white ink on the colour field, tone-on-tone ink, and the
   dark theme's orange-into-white-hot — and the ink can fade to
   nothing in the copy zone. See industry-hero.css for the themes.

   VARIANTS. `variant` maps to data-v and only changes custom
   properties in the CSS: ember (default), mono, sheet. `ink`, `cta`
   and `paper` are the 2026-09-05 study knobs (dark ink treatment,
   primary CTA colour, paper field tone) — same mechanism, data-ink /
   data-cta / data-paper. The lab at /dev/industry-hero renders every
   combination side by side; the page uses the defaults.

   THE PROOF STRIP IS NOT HERE ANY MORE. It used to be a marquee rail
   pinned to the hero's bottom edge; the user read it as noise under the
   scene ("do not let it jargon the bottom"). IndustryPage renders the
   same items as a static `.izin-reg` strip directly under the hero.
   ============================================================ */

export type HeroVariant = "ember" | "mono" | "sheet";
export type HeroInk = "ember" | "white" | "spot";
export type HeroCta = "accent" | "white";
export type HeroPaper = "lift" | "deep";

/* PARKED 2026-09-04. The generated wireframe skylines (./cityart) are
   switched off at the user's request — "you are drawing them very bad" —
   and the traced SVG plates render instead. The code stays for a later
   pass; flip this to true to see the vector cities on every industry
   page. */
const CITYART = false;

const V = (o: Record<string, string | number>) => o as React.CSSProperties;

/* Parallax: the plate drifts under the copy. Range is asymmetric — up
   is free (the bloom and field are behind it), down is bounded by the
   plate's blank ground margin, so PLATE_BIAS keeps the resting position
   slightly up. Roughly +16px down → −36px up across the scroll range. */
const PLATE_TRAVEL = 52;
const PLATE_BIAS = -10;

/* THE PAN. Every plate is a long panorama and the hero only ever showed
   one crop of it, so the ink box is `--izih-span` wider than the section
   (see industry-hero.css) and this slides it sideways as the hero
   leaves. Must match the CSS: the handler needs the overflow in pixels
   and there is no way to read a custom property's used value cheaply.

   PACING IS THE POINT. The travel is spread across the hero's whole
   exit rather than a short burst, so it reads as the scene continuing
   rather than as a jump — slow enough to notice, and slow enough that
   scrolling back up is an obvious way to check what you just saw.

   At rest the box is CENTRED on its overflow, which keeps each plate's
   authored `--izih-focus` crop as the first thing on screen. Only
   scrolling moves off it. */
const PAN_SPAN = 0.32;

export function IzIndustryHero({
  data,
  variant = "ember",
  ink = "spot",
  /* Warm fields (maroon, wine, brown, rust) get the deep paper tone and
     a white primary: orange-on-warm has no hue contrast and the lifted
     ground reads pink. Cool fields keep the lift and the orange CTA. */
  cta = data.warm ? "white" : "accent",
  paper = data.warm ? "deep" : "lift",
}: {
  data: IndustryHero;
  variant?: HeroVariant;
  ink?: HeroInk;
  cta?: HeroCta;
  paper?: HeroPaper;
}) {
  const secRef = useRef<HTMLElement | null>(null);

  /* Scroll parallax. rAF-throttled, passive, transform-only, and skipped
     entirely under reduced-motion. */
  useEffect(() => {
    const sec = secRef.current;
    if (!sec) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const plate = sec.querySelector<HTMLElement>("[data-plate]");
    if (!plate) return;
    let ticking = false;

    const frame = () => {
      ticking = false;
      const vh = window.innerHeight;
      const r = sec.getBoundingClientRect();
      if (r.bottom < -240 || r.top > vh + 240) return;
      // −0.5 entering from below → +0.5 fully past.
      const prog = (vh - r.top) / (vh + r.height) - 0.5;
      const y = -prog * PLATE_TRAVEL + PLATE_BIAS;
      /* The hero sits at the top of its page, so `prog` can never go
         below 0 here: it starts centred and only travels as the hero
         leaves. Clamped rather than assumed, because the same component
         renders in the lab at /dev/industry-hero with content above it. */
      const p = Math.min(Math.max(prog, 0), 0.5);
      const x = -sec.offsetWidth * PAN_SPAN * (0.5 + p);
      plate.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(frame);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    frame();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section
      ref={secRef}
      className="izih"
      data-v={variant}
      data-ink={ink}
      data-cta={cta}
      data-paper={paper}
      style={V({
        "--izih-field": data.field,
        "--izih-plate": `url(/industries/hero/${data.plate}.svg)`,
        ...(data.band ? { "--izih-band": data.band } : {}),
        ...(data.focus != null ? { "--izih-focus": `${data.focus}%` } : {}),
      })}
    >
      <div className="izih-scene" aria-hidden="true">
        <div className="izih-sheet" />
        <div className="izih-bloom" />
        <div className="izih-mv" data-plate="">
          {CITYART && data.art ? <CityArt id={data.art} /> : <div className="izih-ink" />}
        </div>
      </div>

      <div className="izih-stage">
        <div className="izih-copy">
          <span className="izih-eyebrow">Industries · {data.eyebrow}</span>
          <h1 className="izih-h1">{data.h1}</h1>
          <p className="izih-sub">{data.sub}</p>
          <div className="izih-ctas">
            <a data-cta="industry_hero" className="izih-btn izih-btn--primary" href="/book-a-demo/">
              Book a demo
            </a>
            <a className="izih-btn izih-btn--ghost" href="/platform/">
              Explore the platform
            </a>
          </div>
        </div>
      </div>

      <div className="izih-plate" />
    </section>
  );
}
