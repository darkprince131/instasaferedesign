"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { PLATES, PLATE_REV, type PlateSlug } from "./plates";
import "./lineart.css";

/* ============================================================
   LineArt — one traced blueprint plate, inlined so the theme can
   reach it.

   WHY FETCH-AND-INJECT. Every page renderer that hosts a plate
   (SolutionPage, IndustryPage, ScaffoldPage) is a client component,
   so the server-side fs inlining that Illustration.tsx does is not
   available here; and an <img> cannot take CSS custom properties, so
   it would always render the tracer's fallback colours. The plate is
   therefore fetched from public/lineart/<slug>.svg once it is within
   ~900px of the viewport and injected as markup. The file's colours
   are classes (la-ink, la-accent, la-label …) painted by lineart.css
   from iz-system.css tokens — that is the whole theme mechanism.

   The box is reserved from the registry's viewBox before the file
   arrives, so nothing shifts. The file is cached per session in a
   module map; two sections on one page that share a plate fetch it
   once.

   THE REVEAL. Two signals gate it: the markup has arrived AND the
   plate has actually been scrolled to (threshold 0.15). Only then
   does `.in` land, and lineart.css runs a top-to-bottom wipe with a
   hairline accent scan — the sheet prints. One shot; a visitor who
   arrives mid-page gets the finished frame. Phones and reduced
   motion are static (the same "static world" rule as the outcomes
   artifacts, docs/three-outcomes-rule.md §4).

   THE SHEET VIEW. A plate's labels are 12.8 units on a 1672-unit
   sheet: at the 519–724px the site shows them they are texture, not
   text. Clicking the plate opens it at sheet size in a scrollable
   overlay — the reader who wants the annotations gets them, and
   nothing on the page announces that this is possible (no cursor
   change, no icon, no hover state — the user's call, so the plates
   keep reading as drawings). The button is still a button for a
   keyboard and a screen reader: it is labelled, focusable and
   Escape closes what Enter opened. The overlay is portalled to
   <body> because `container-type` on the answer-strip slot makes it
   a containing block for fixed descendants, and it carries the host
   `.iz` root's classes and theme so the tokens the plate paints with
   still resolve.

   NOT FOR TAKING. Right-click, drag and selection are refused on the
   plate and the sheet view (see lineart.css and next.config's
   asset-guard rewrite). That stops the casual save; it does not stop
   a determined one, and nothing can.
   ============================================================ */

const cache = new Map<string, Promise<string>>();

function load(slug: PlateSlug): Promise<string> {
  let p = cache.get(slug);
  if (!p) {
    p = fetch(`/lineart/${slug}.svg?v=${PLATE_REV}`, { cache: "force-cache" }).then((r) => {
      if (!r.ok) throw new Error(`lineart: ${slug} → ${r.status}`);
      return r.text();
    });
    /* a failed fetch must not poison the cache for the next mount */
    p.catch(() => cache.delete(slug));
    cache.set(slug, p);
  }
  return p;
}

const refuse = (e: React.SyntheticEvent) => e.preventDefault();

export function LineArt({ slug, className }: { slug: PlateSlug; className?: string }) {
  const meta = PLATES[slug];
  const ref = useRef<HTMLButtonElement>(null);
  const [svg, setSvg] = useState<string | null>(null);
  const [seen, setSeen] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let cancelled = false;
    const take = () =>
      load(slug)
        .then((s) => {
          if (cancelled) return;
          setSvg(s);
          /* Already on screen when the markup lands? Reveal from the
             geometry rather than waiting on the observer — a plate that
             never gets `.in` is a blank box, which is the one failure
             this component must not have. Off-screen plates still wait
             for the observer below. */
          const r = el.getBoundingClientRect();
          if (r.bottom > 0 && r.top < window.innerHeight && r.height > 0) {
            /* a beat later than the markup, so the clip has a committed
               start state to transition from — same batch and the wipe
               would land already finished */
            setTimeout(() => {
              if (!cancelled) setSeen(true);
            }, 80);
          }
        })
        .catch(() => {});

    if (typeof IntersectionObserver === "undefined") {
      take();
      setSeen(true);
      return () => {
        cancelled = true;
      };
    }
    /* fetch early, reveal on arrival — two observers, two margins */
    const near = new IntersectionObserver(
      (es) => {
        if (es.some((e) => e.isIntersecting)) {
          near.disconnect();
          take();
        }
      },
      { rootMargin: "900px 0px" }
    );
    const io = new IntersectionObserver(
      (es) => {
        if (es.some((e) => e.isIntersecting)) {
          io.disconnect();
          setSeen(true);
        }
      },
      { threshold: 0.15 }
    );
    near.observe(el);
    io.observe(el);
    return () => {
      cancelled = true;
      near.disconnect();
      io.disconnect();
    };
  }, [slug]);

  const close = useCallback(() => setOpen(false), []);

  const cls = ["iz-plate", svg ? "is-loaded" : "", svg && seen ? "in" : "", className ?? ""]
    .filter(Boolean)
    .join(" ");

  /* Two boxes, not one. The OUTER box is what the observers watch and
     it is never clipped: Chrome's IntersectionObserver reports a
     clip-path'd element as intersecting nothing (ratio 0 while fully
     on screen — measured), so a clipped observed box never reveals.
     The INNER box carries the markup and the wipe. */
  return (
    <>
      <button
        ref={ref}
        type="button"
        className={cls}
        data-plate={slug}
        style={{ aspectRatio: `${meta.w} / ${meta.h}` }}
        aria-label={`${meta.alt}. Open at full size.`}
        aria-haspopup="dialog"
        onClick={() => svg && setOpen(true)}
        onContextMenu={refuse}
        onDragStart={refuse}
      >
        <span className="iz-plate-clip" aria-hidden="true" dangerouslySetInnerHTML={svg ? { __html: svg } : undefined} />
      </button>
      {open && svg && <Sheet slug={slug} svg={svg} host={ref.current} onClose={close} />}
    </>
  );
}

/* ---------- the sheet view ---------- */

function Sheet({
  slug,
  svg,
  host,
  onClose,
}: {
  slug: PlateSlug;
  svg: string;
  host: HTMLElement | null;
  onClose: () => void;
}) {
  const meta = PLATES[slug];
  const closeRef = useRef<HTMLButtonElement>(null);
  /* inherit the host page's design-system root: its classes carry the
     font variables, its data-theme carries the tokens */
  const root = host?.closest<HTMLElement>(".iz");
  const rootClass = root?.className ?? "iz";
  const theme = root?.getAttribute("data-theme") ?? "paper";

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      prev?.focus?.();
    };
  }, [onClose]);

  return createPortal(
    <div className={rootClass} data-theme={theme} data-system="orange">
      <div
        className="iz-plate-sheet"
        role="dialog"
        aria-modal="true"
        aria-label={meta.alt}
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
        onContextMenu={refuse}
        onDragStart={refuse}
      >
        <button ref={closeRef} type="button" className="iz-plate-sheet-close" onClick={onClose} aria-label="Close">
          <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">
            <path d="M5 5l10 10M15 5L5 15" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>
        <div className="iz-plate-sheet-scroll">
          <div
            className="iz-plate is-loaded in iz-plate--sheet"
            style={{ aspectRatio: `${meta.w} / ${meta.h}` }}
            aria-hidden="true"
          >
            <span className="iz-plate-clip" dangerouslySetInnerHTML={{ __html: svg }} />
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}

export default LineArt;
