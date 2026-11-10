"use client";

import type { ReactNode } from "react";

/* ============================================================
   IzGhTable — a wide headed table that scrolls itself.

   Two blocks on the architecture brief are genuinely tabular: the
   exposure inventory (one surface, six facts) and the approach
   comparison (one design, four facts). Breaking either into cards
   would scatter a row the reader is meant to read across.

   So: a real <table> with a real <thead>, the first cell as the row
   header, and the horizontal scroll owned by the table's own region
   rather than the page. The region is focusable and labelled —
   IzAccessMatrix's contract, for the same reason: a keyboard user
   with no pointer has to be able to reach the last column.

   `mark` turns a cell into a verdict (allow / deny ink, mono, caps),
   which is what lets the inventory answer "bound to a device or a
   network?" in one glance down a column instead of six sentences.
   ============================================================ */

export type GhCell = string | { text: string; mark: "yes" | "no" } | { code: string };

export type GhRow = {
  /** the row header — the surface, or the design being described */
  head: string;
  cells: GhCell[];
};

function Cell({ cell }: { cell: GhCell }): ReactNode {
  if (typeof cell === "string") return cell;
  if ("code" in cell) return <code>{cell.code}</code>;
  return cell.text;
}

function mark(cell: GhCell): "yes" | "no" | undefined {
  return typeof cell === "object" && "mark" in cell ? cell.mark : undefined;
}

export function IzGhTable({
  heads,
  rows,
  label,
  note,
  wide,
}: {
  /** column headings, including the row-header column */
  heads: string[];
  rows: GhRow[];
  /** the scroll region's accessible name — usually the section heading */
  label: string;
  note?: string;
  /** a six-column table needs more room before it stops wrapping ugly */
  wide?: boolean;
}) {
  return (
    <>
      <div
        className={wide ? "izgh-tbl-scroll izgh-tbl--wide" : "izgh-tbl-scroll"}
        role="region"
        aria-label={label}
        tabIndex={0}
      >
        <table className="izgh-tbl">
          <thead>
            <tr>
              {heads.map((h) => (
                <th key={h} scope="col">
                  {h}
                  <i aria-hidden="true">_</i>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.head}>
                <th scope="row">{r.head}</th>
                {r.cells.map((c, i) => (
                  <td key={`${r.head}|${i}`} data-mark={mark(c)} data-l={heads[i + 1]}>
                    <Cell cell={c} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {note && <p className="izgh-tbl-note">{note}</p>}
    </>
  );
}
