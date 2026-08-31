"use client";

import { MechanismEmblem } from "@/components/dev/MechanismEmblem";

/* ============================================================
   IzMechanismBand — the engine, stated as an object.

   Sits DIRECTLY UNDER IzTrustEngine (user call, 2026-08-14). It used
   to be the pre-footer banner, fifteen sections below the row it is
   about, where the two read as unrelated banners that happen to share
   a subject. Against the decision layer they are one argument: that
   row shows the engine as a console making a call, this shows it as a
   single movement — same claim, two registers, one after the other.

   WHY IT STAYS QUIET
     - no primary button. One ghost link out to the deep-dive; the
       demand for the demo is made once, in IzFinalCta, not twice.
     - no numbers. Every figure on this page is already stated
       exactly once above (hub rule), and IzTrustEngine immediately
       above states 21/12/4; a banner that restates them reads as the
       page not trusting its own first pass.
     - hairline top and bottom, no panel, no fill. It is a seam.

   The emblem's own tokens follow `[data-theme]` on the page root
   (see mechanism-emblem.css), so nothing here sets a colour. Size
   is CSS, not the `size` prop — the prop only fixes the intrinsic
   ratio the SVG scales inside.
   ============================================================ */

/* INJECTABLE (2026-08-28, user call). The band was written for the
   platform hub, where its job is to compress the engine for a reader
   who will not click through, and its CTA points into the deep-dive.
   The client wants the same emblem section ON the deep-dive, where
   that CTA would be a self-link and the sub-line would restate the
   hero. So the heading, sub-line and link are props now; every value
   defaults to what the hub already shipped, so IzPlatformPage renders
   byte-identical without passing anything. `link={null}` drops the
   CTA entirely, which is what the deep-dive wants. */
export function IzMechanismBand({
  title = (
    <>
      One movement, <em>checked on every beat</em>.
    </>
  ),
  sub = "Identity, device, location, time and risk are not five products taking turns. They are one movement, evaluated together, on every request — and the whole of it runs from one console.",
  link = { label: "Inside the Trust Engine", href: "/platform/trust-engine" },
}: {
  title?: React.ReactNode;
  sub?: string;
  link?: { label: string; href: string } | null;
} = {}) {
  return (
    <section className="izmb" aria-labelledby="izmb-h">
      <div className="iz-wrap izmb-wrap">
        <div className="izmb-art" aria-hidden="true">
          <MechanismEmblem className="izmb-emblem" size={400} beat={1.2} />
        </div>

        <div className="izmb-body">
          <p className="izmb-ey">
            The engine
            <i aria-hidden="true">_</i>
          </p>
          <h2 className="izmb-h" id="izmb-h">
            {title}
          </h2>
          <p className="izmb-sub">{sub}</p>
          <p className="izmb-meta">
            <span>identity</span>
            <span>device</span>
            <span>location</span>
            <span>time</span>
            <span>risk</span>
          </p>
          {link ? (
            <a className="izmb-link" href={link.href}>
              {link.label}
              <i aria-hidden="true">→</i>
            </a>
          ) : null}
        </div>
      </div>
    </section>
  );
}
