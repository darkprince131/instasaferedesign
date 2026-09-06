"use client";

import { IZ_USER_BY_ID, IzAvatar } from "@/components/home2/izUsers";
import type { MatrixRow } from "./solutions-types";

/* ============================================================
   IzAccessMatrix — WHO / DEVICE / BEST PATH / CONTROLS.

   The master writes this block as a table and it has to stay one.
   Four facts about the same person, read across, is the definition
   of tabular data: a card grid would break the row apart and force
   the reader to re-assemble "Sophia · personal iPad · agentless ·
   no download" from four separate boxes. So it is a real <table>
   with a real <thead>, and the WHO cell is the row header.

   ▸ THE CAST, NOT STOCK NAMES ◂ where the row names someone from
   the portal registry (components/home2/izUsers.tsx) the cell shows
   that person's avatar. The same six faces appear in the drawn use-
   case scenes further down the page, so the table is describing
   people the reader has already met rather than six placeholders.
   A row whose `who` is not a registry id renders as plain text —
   external auditors and OEM engineers have no portal account, and
   inventing a monogram for them would be a lie about the product.

   ▸ THE SCROLL IS THE TABLE'S, NEVER THE BODY'S ◂ four columns of
   sentences cannot fit 375px. The table sits in its own
   `overflow-x: auto` region with a min-width below 760px, so the
   phone scrolls the table sideways and the page does not. The
   region is focusable and labelled, because a keyboard user with no
   pointer still has to be able to reach the fourth column.
   ============================================================ */

const HEADS = ["Who", "Device", "Best path", "Controls"];

export function IzAccessMatrix({
  rows,
  label,
  className,
}: {
  rows: MatrixRow[];
  /** the section heading — becomes the scroll region's accessible name */
  label: string;
  className?: string;
}) {
  return (
    <div
      className={className ? `izso-matrix-scroll ${className}` : "izso-matrix-scroll"}
      role="region"
      aria-label={label}
      tabIndex={0}
    >
      <table className="izso-matrix">
        <thead>
          <tr>
            {HEADS.map((h) => (
              <th key={h} scope="col">
                {h}
                <i aria-hidden="true">_</i>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => {
            const user = IZ_USER_BY_ID[r.who];
            return (
              <tr key={`${r.who}|${r.whoLabel}`}>
                <th scope="row" className="izso-who">
                  {user && <IzAvatar user={user} size={30} />}
                  <span className="izso-who-txt">
                    <b>{r.whoLabel}</b>
                    {/* Non-registry rows carry their descriptor in `who`;
                        showing it under the label keeps the master's two
                        lines instead of dropping one on the floor. */}
                    {!user && r.who !== r.whoLabel && <i>{r.who}</i>}
                    {user && <i>{user.role}</i>}
                  </span>
                </th>
                <td data-l="Device">{r.device}</td>
                <td className="izso-path" data-l="Best path">{r.path}</td>
                <td data-l="Controls">{r.controls}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
