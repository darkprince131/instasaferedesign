"use client";

import { ArrowUpRight } from "@phosphor-icons/react";
import type { KeyedRow } from "./solutions-types";

/* ============================================================
   IzKeyedList — the content master's `KEY  one sentence` pattern,
   which turns up on every solution page under a different name:
   SCOPE / DELIVER / CONSTRAIN, the three migration stages, the five
   BYOD controls, the six framework mappings, the engine ledger.

   ONE COMPONENT, THREE LAYOUTS, because those are three different
   claims and drawing them the same way would flatten all fourteen
   pages into one list:

     rail  — an ORDER. Steps hang off a single accent spine that runs
             top to bottom, so "first this, then that" is visible
             before a word is read.
     grid  — a SET. Equal cells, no spine, no numbers: five controls
             that all apply at once are not five stages.
     tiers — a MATURITY LEDGER. One band per support tier, the tier
             named once as a mono chip instead of repeated on every
             row, because the reader's question is "which bucket is
             my engine in", not "what does GA mean" six times.

   ▸ NO INDEX NUMBERS ◂ the rail draws nodes, not "01 / 02 / 03" —
   see docs/no-index-numbers-rule.md. The node IS the ordinal.

   ▸ WRAPLESS ON PURPOSE ◂ this renders a bare element. SolutionPage
   owns the section, the heading and the gutter for every kind, so a
   page's blocks cannot drift apart in their spacing.
   ============================================================ */

type Props = {
  layout: "rail" | "grid" | "tiers";
  rows: KeyedRow[];
  footNote?: string;
  className?: string;
};

/* The tier bands, in the only order that makes sense to a reader
   choosing a database engine: what is finished, what is nearly
   finished, what is not. A row with no tier tone lands in a leading
   untitled band rather than being promoted into GA. */
const TIERS = [
  { tone: "ga", label: "Generally available" },
  { tone: "beta", label: "Beta" },
  { tone: "alpha", label: "Alpha" },
] as const;

function Key({ row }: { row: KeyedRow }) {
  const RowIcon = row.Icon;
  return (
    <span className={`izso-k${row.tone === "retire" ? " izso-k--retire" : ""}`}>
      {RowIcon && <RowIcon size={15} weight="regular" aria-hidden="true" />}
      <span>{row.k}</span>
    </span>
  );
}

function Value({ row }: { row: KeyedRow }) {
  return (
    <span className="izso-v">
      {row.text}
      {row.href && (
        /* The row's own key is the only honest label for its link, and
           repeating it in full would read twice. "More" carries the
           visible affordance; the accessible name carries the subject,
           so a link list read out of context is still unambiguous. */
        <a className="izso-xref" href={row.href} aria-label={`More on ${row.k}`}>
          More
          <ArrowUpRight weight="bold" aria-hidden="true" />
        </a>
      )}
    </span>
  );
}

export function IzKeyedList({ layout, rows, footNote, className }: Props) {
  const root = className ? `izso-keyed izso-keyed--${layout} ${className}` : `izso-keyed izso-keyed--${layout}`;

  /* ---------------- tiers ---------------- */
  if (layout === "tiers") {
    const loose = rows.filter((r) => !TIERS.some((t) => t.tone === r.tone));
    const bands = TIERS.map((t) => ({ ...t, rows: rows.filter((r) => r.tone === t.tone) })).filter(
      (b) => b.rows.length > 0
    );

    return (
      <div className={root}>
        {loose.length > 0 && (
          <div className="izso-tier">
            <ul className="izso-tier-rows">
              {loose.map((r) => (
                <li key={r.k} className="izso-tier-row">
                  <Key row={r} />
                  <Value row={r} />
                </li>
              ))}
            </ul>
          </div>
        )}

        {bands.map((b) => (
          <div key={b.tone} className={`izso-tier izso-tier--${b.tone}`}>
            <span className="izso-tierlab">{b.label}</span>
            <ul className="izso-tier-rows">
              {b.rows.map((r) => (
                <li key={r.k} className="izso-tier-row">
                  <Key row={r} />
                  <Value row={r} />
                </li>
              ))}
            </ul>
          </div>
        ))}

        {footNote && <p className="izso-foot">{footNote}</p>}
      </div>
    );
  }

  /* ---------------- grid ---------------- */
  if (layout === "grid") {
    return (
      <div className={root}>
        <ul className="izso-cells">
          {rows.map((r) => (
            <li key={r.k} className="izso-cell">
              <Key row={r} />
              <Value row={r} />
            </li>
          ))}
        </ul>
        {footNote && <p className="izso-foot">{footNote}</p>}
      </div>
    );
  }

  /* ---------------- rail ----------------
     An ordered list in the DOM as well as on screen: the order is the
     content, so a screen reader has to hear it too. */
  return (
    <div className={root}>
      {/* The spine is `.izso-rail::before`, not an element: an <ol> may
          only contain <li>, and a stray <span> in there is a parse error
          the browser silently repairs by hoisting it out of the list. */}
      <ol className="izso-rail">
        {rows.map((r) => (
          <li key={r.k} className="izso-rail-row">
            <span className="izso-node" aria-hidden="true" />
            <Key row={r} />
            <Value row={r} />
          </li>
        ))}
      </ol>
      {footNote && <p className="izso-foot">{footNote}</p>}
    </div>
  );
}
