"use client";

import { useEffect, useRef, useState } from "react";

/* ============================================================
   AboutImage — the photograph slot for /about-us.

   The photographs for this page are being generated separately and
   dropped into /public/about/. Until a file lands, the slot must not
   render a broken-image glyph and must not collapse the layout — so
   the DRAWN state is the ground state and the <img> paints over it:

     · the placeholder (dashed keyline, fine grid, mono label naming
       the shot) is always in the DOM, sized by aspect-ratio;
     · the <img> sits on top at opacity 0 and fades in on `load`;
     · on `error` it is taken out of the flow entirely and the
       drawing stays.

   That means a missing file needs ZERO code change to become a
   photograph — copy the file to the path in `src` and it appears.

   `label` is the shot list entry, printed in the drawing so whoever
   is generating the art can see which frame is still empty. It is
   decorative; `alt` carries the real accessible name (empty string
   for purely decorative scenes).

   RESPONSIVE SOURCES. The six scene photographs ship at two widths —
   `name.webp` (1536) and `name-768.webp`. `wide` opts a slot into the
   pair: it emits the srcset and the caller states `sizes`. Passing a
   width the file does not have would download the 1536 file for a
   108px thumbnail, so it is opt-in rather than assumed — the founder
   portraits, which are still drawings, do not have a second width.
   ============================================================ */

export type AboutImageProps = {
  /** e.g. "/about/hero-scene.webp" */
  src: string;
  /** accessible name; "" for decorative art */
  alt: string;
  /** mono shot-list label drawn in the placeholder, e.g. "HQ DESK SCENE" */
  label: string;
  /** CSS aspect-ratio, e.g. "4 / 3", "4 / 5", "16 / 9" */
  ratio?: string;
  className?: string;
  /** the hero frame is above the fold; everything else stays lazy */
  eager?: boolean;
  /** PORTRAIT VARIANT. Given initials, the drawing becomes a person
      rather than a scene: the monogram on --surface, the same dashed
      keyline, and "PHOTO TO FOLLOW" instead of the shot-list tag. Used
      by the founder cards, whose portraits are commissioned. */
  initials?: string;
  /** emit the `-768` companion as a srcset; requires `sizes` */
  wide?: boolean;
  /** `sizes` for the responsive pair, e.g. "(max-width: 900px) 100vw, 46vw" */
  sizes?: string;
  /** object-position, for slots whose ratio does not match the file's */
  focal?: string;
};

export function AboutImage({
  src,
  alt,
  label,
  ratio = "4 / 3",
  className,
  eager = false,
  initials,
  wide = false,
  sizes,
  focal,
}: AboutImageProps) {
  const [state, setState] = useState<"pending" | "ok" | "missing">("pending");
  const imgRef = useRef<HTMLImageElement>(null);
  const srcSet = wide ? `${src.replace(/\.webp$/, "-768.webp")} 768w, ${src} 1536w` : undefined;

  /* THE EAGER SLOT DECODES BEFORE HYDRATION. An `eager`/high-priority
     image is often complete by the time React attaches onLoad, so the
     event never fires and the slot sits at opacity 0 over a finished
     photograph — which is exactly what the hero did. Settle the state
     from the element itself on mount instead of trusting the event. */
  useEffect(() => {
    const el = imgRef.current;
    if (!el || !el.complete) return;
    setState(el.naturalWidth > 0 ? "ok" : "missing");
  }, []);

  return (
    <figure
      className={`ab-slot${className ? ` ${className}` : ""}`}
      data-state={state}
      style={{ ["--ab-ratio" as string]: ratio }}
    >
      {/* The drawing. aria-hidden because the <figure> already carries
          the alt text when a real photograph is present, and when it
          is not there is nothing for a screen reader to gain from a
          production note. */}
      <span className={`ab-slot-art${initials ? " is-portrait" : " iz-gridfield"}`} aria-hidden="true">
        <span className="iz-cross iz-cross--tl" />
        <span className="iz-cross iz-cross--tr" />
        <span className="iz-cross iz-cross--bl" />
        <span className="iz-cross iz-cross--br" />
        {initials ? <span className="ab-slot-initials">{initials}</span> : null}
        <span className="ab-slot-tag">{initials ? "PHOTO TO FOLLOW" : `IMG · ${label}`}</span>
      </span>

      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        className="ab-slot-img"
        ref={imgRef}
        src={src}
        srcSet={srcSet}
        sizes={srcSet ? sizes : undefined}
        alt={alt}
        style={focal ? { objectPosition: focal } : undefined}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={eager ? "high" : "low"}
        onLoad={() => setState("ok")}
        onError={() => setState("missing")}
      />
    </figure>
  );
}
