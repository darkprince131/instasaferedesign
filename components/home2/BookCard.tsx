"use client";

import type { JSX, ReactNode } from "react";

/* ============================================================
   Resource "Book" card — built like Cofounder's books.
   The book look comes from: asymmetric radius (sharp spine /
   round pages), a 16px spine gutter strip, layered paper
   shadow + embossed text. A subtle frosted pocket lip hugs
   the foot; hover lifts the book up out of it.

   Swap `cover` with any image URL (or a /public path), or pass
   `coverArt` with an inline SVG instead — raster covers cannot
   follow the theme, drawn ones can, which is why the resource
   center and the newsroom both use `coverArt`.

   Two title shapes:
     · "chapter"  (default) — two short display lines, the
       original book face. Keep both lines SHORT.
     · "headline" — a mono kicker over a real headline set a
       size down, for cards whose title is written elsewhere
       (a press headline, a document's own filed title) and
       must not be paraphrased to fit.
   ============================================================ */

export interface BookCardProps {
  chapter: string; // line 1, e.g. "Chapter 1" — the kicker in "headline"
  title: string; // line 2, e.g. "How To Start"
  emphasis?: string; // optional word in `title` rendered in accent
  subLabel: string; // mono line under divider, e.g. "Chapter I"
  cover?: string; // image URL — ignored when `coverArt` is given
  coverArt?: ReactNode; // inline, theme-aware cover (wins over `cover`)
  alt?: string;
  author: string; // footer left, e.g. "by Cofounder"
  year: string; // footer right, e.g. "2026"
  ctaLabel: string; // caption, e.g. "Read this chapter (I)"
  href?: string;
  variant?: "chapter" | "headline";
  /** Set on external destinations. Adds target + rel. */
  external?: boolean;
  /**
   * Extra `data-*` attributes spread onto the card's anchor.
   *
   * FOR MEASUREMENT, not for styling. GTM reads the clicked element's
   * attributes, so a download card can declare what it IS
   * (`data-resource-topic`, `data-resource-id`) and the GA4 event carries
   * it without a lookup table of 27 filenames that goes stale the moment
   * someone adds a PDF. Keys are passed through untouched, so they must
   * already be valid attribute names.
   */
  dataAttrs?: Record<string, string>;
}

function titleWithEmphasis(title: string, word?: string): JSX.Element {
  if (!word) return <>{title}</>;
  const i = title.toLowerCase().indexOf(word.toLowerCase());
  if (i === -1) return <>{title}</>;
  return (
    <>
      {title.slice(0, i)}
      <em>{title.slice(i, i + word.length)}</em>
      {title.slice(i + word.length)}
    </>
  );
}

export function BookCard({
  chapter,
  title,
  emphasis,
  subLabel,
  cover,
  coverArt,
  alt,
  author,
  year,
  ctaLabel,
  href = "#",
  variant = "chapter",
  external = false,
  dataAttrs,
}: BookCardProps) {
  return (
    <figure className="bc-figure">
      <a
        className="bc-link"
        href={href}
        draggable={false}
        aria-label={`${chapter}: ${title}`}
        {...(external ? { target: "_blank", rel: "noopener" } : null)}
        {...dataAttrs}
      >
        <div className="bc-stage">
          <div className="bc-lift">
            <div className={`bc-book${variant === "headline" ? " bc-book--headline" : ""}`}>
              <span className="bc-spine" aria-hidden="true" />
              <div className="bc-content">
                <div className="bc-head">
                  <h2 className="bc-title">
                    <span>{chapter}</span>
                    <span>{titleWithEmphasis(title, emphasis)}</span>
                  </h2>
                </div>
                <div className="bc-divider" />
                <div className="bc-sub">{subLabel}</div>
                <div className="bc-cover">
                  {coverArt ?? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={cover} alt={alt ?? `${chapter} — ${title}`} loading="lazy" />
                  )}
                </div>
                <div className="bc-foot">
                  <span>{author}</span>
                  <span>{year}</span>
                </div>
              </div>
            </div>
          </div>
          <div className="bc-pocket" aria-hidden="true" />
        </div>
        <figcaption className="bc-caption">
          {ctaLabel}
          <span className="arrow" aria-hidden="true">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M6.4 2.27a.75.75 0 0 1 1.06 0l3.37 3.38a.75.75 0 0 1 0 1.06L7.46 9.73a.75.75 0 1 1-1.06-1.06l2.09-2.09H1.88a.75.75 0 0 1 0-1.5h6.6L6.4 3.33a.75.75 0 0 1 0-1.06Z"
                fill="currentColor"
              />
            </svg>
          </span>
        </figcaption>
      </a>
    </figure>
  );
}

/* ---- placeholder cover generator (swap for real images) ---- */
function placeholder(sky: string, ground: string, accent: string): string {
  const svg =
    `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 320 240'>` +
    `<rect width='320' height='240' fill='${sky}'/>` +
    `<g fill='${accent}' opacity='0.85'>` +
    `<rect x='44' y='150' width='34' height='34'/><rect x='78' y='150' width='34' height='34'/>` +
    `<rect x='150' y='120' width='34' height='34'/><rect x='184' y='120' width='34' height='34'/>` +
    `<rect x='240' y='150' width='34' height='34'/></g>` +
    `<rect x='0' y='184' width='320' height='56' fill='${ground}'/>` +
    `</svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

/* ---- demo data (matches the screenshot's chapters) ---- */
export const BOOK_DEMO: BookCardProps[] = [
  {
    chapter: "Chapter 1",
    title: "How To Start",
    subLabel: "Chapter I",
    cover: placeholder("#2E86E6", "#214E86", "#F2F4F8"),
    author: "by Cofounder",
    year: "2026",
    ctaLabel: "Read this chapter (I)",
  },
  {
    chapter: "Chapter 2",
    title: "How To Build",
    subLabel: "Chapter II",
    cover: placeholder("#7FB2E0", "#3A4A63", "#E8B23A"),
    author: "by Cofounder",
    year: "2026",
    ctaLabel: "Read this chapter (II)",
  },
  {
    chapter: "Chapter 3",
    title: "How To Scale",
    subLabel: "Chapter III",
    cover: placeholder("#173A2E", "#0E241C", "#46D38A"),
    author: "by Cofounder",
    year: "2026",
    ctaLabel: "Read this chapter (III)",
  },
];
