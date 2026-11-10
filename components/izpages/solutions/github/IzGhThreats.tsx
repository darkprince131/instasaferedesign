"use client";

import type { Icon } from "@phosphor-icons/react";
import { Fragment } from "react";

import { IzGhStop, type GhStopProps } from "./IzGhStop";

/* ============================================================
   IzGhThreats — the threat ledger on the architecture brief.

   Eight scenarios, each answering the same six questions: what is
   exposed, how it is exploited, what it costs, where GitHub's own
   control stops, what InstaSafe changes, and what is left over.

   WHY NOT A TABLE. Eight rows of six paragraphs is unreadable at
   every width. Each scenario is a card instead, and the six
   questions are a description list inside it, so the labels still
   line up down the page and the reader can scan one question across
   all eight.

   WHY NOT AN ACCORDION. Every card ends on a residual risk. A
   residual risk behind a disclosure control is a residual risk
   nobody reads, which defeats the point of writing one.

   The T-numbers stay. docs/no-index-numbers-rule.md bans an index on
   a label that is not part of a sequence; these are cross-referenced
   by number elsewhere in the brief, so the number is doing work.
   ============================================================ */

export type GhThreat = {
  /** T1 … T8 — referenced by number elsewhere in the brief */
  id: string;
  title: string;
  /** The scenario's glyph, in a tinted badge before the id chip.

      A brief is a wall of prose and the eight cards are the same
      shape, so the only thing that distinguishes one card from the
      next at a glance is its heading. The glyph gives each scenario a
      silhouette to be found by on a second read — which is how a
      cross-reference to T3 is actually used. Decorative: the id and
      the title already name it. */
  Icon?: Icon;
  /** Where this scenario dies, and how far its residual still
      reaches, on the five-hop strip at the top of the card.

      This is the only field that differs GEOMETRICALLY between the
      eight cards, and it is the one a reader can compare without
      reading a word — which is what finally makes "see T3" usable as
      a cross-reference. Omitting `stopAt` is a real answer, not a
      gap: it says nothing in the path stops this one. See
      IzGhStop.tsx. */
  stop?: GhStopProps;
  exposure: string;
  path: string;
  impact: string;
  /** GitHub's own control, and where it stops */
  native: string;
  instasafe: string;
  residual: string;
};

const FIELDS = [
  ["exposure", "Exposure"],
  ["path", "Attack path"],
  ["impact", "Impact"],
  /* Short enough to hold one line in the 170px label column at the
     mono size. "GitHub's control, and its limit" wrapped to two and
     broke the row rhythm on every one of the eight cards. */
  ["native", "Where GitHub stops"],
  ["instasafe", "What InstaSafe changes"],
  ["residual", "Residual"],
] as const;

export function IzGhThreats({ threats }: { threats: GhThreat[] }) {
  return (
    <div className="izgh-threats">
      {threats.map((t) => (
        <article className="izgh-threat" key={t.id}>
          <h3 className="izgh-threat-h">
            {t.Icon && (
              <span className="izgh-threat-ico" aria-hidden="true">
                <t.Icon size={18} weight="duotone" />
              </span>
            )}
            <span className="izgh-threat-id">{t.id}</span>
            {/* The flex gap is layout, not text, so without this the
                accessible name came out as "T1A leaked bearer
                credential…" — one word to a screen reader. */}{" "}
            {t.title}
          </h3>
          {t.stop && <IzGhStop {...t.stop} />}
          <dl className="izgh-threat-g">
            {/* A Fragment, not a wrapper div: `dl` may only contain
                `dt`, `dd` and `div`, and the grid that lines the labels
                up is on the `dl` itself — a real element in between
                would become the only grid item and the two columns
                would collapse into one. */}
            {FIELDS.map(([k, label]) => (
              <Fragment key={k}>
                <dt data-tone={k === "residual" ? "residual" : undefined}>{label}</dt>
                <dd>{t[k]}</dd>
              </Fragment>
            ))}
          </dl>
        </article>
      ))}
    </div>
  );
}
