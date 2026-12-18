"use client";

import { useId, useState } from "react";

/* ============================================================
   ShelfLife — the page's one signature interactive, at fold 2.

   Michele Mosca's inequality, made draggable. If

     how long the data must stay secret
       + how long the migration takes
       > how long until a machine can break today's key exchange

   then the data is already exposed, because the attacker does not have
   to wait for your migration — they only have to keep the recording.

   WHY THIS AND NOT A READINESS QUIZ. A quiz asks the reader questions
   we already know the answer to and hands back a grade. This asks the
   two things only they know, and the answer changes shape as they
   drag: the bar either clears the marker or it does not. Nobody has to
   be told what the result means.

   ▸ NOT A GATE ◂ no email, no score, no "see your full result".
   docs/feedback_interaction_placement.

   ▸ STATIC FIRST ◂ the defaults below are rendered on the server and
   the figure is complete and readable before any JavaScript runs.
   Dragging changes the numbers; it does not create the figure.

   ▸ THE ARRIVAL DATE IS A RANGE, NOT A PREDICTION ◂ three stances
   rather than a slider, because a slider implies we know the year to
   within one. Nobody does, which is exactly why the inequality is
   written with the unknown on the right-hand side.
   ============================================================ */

type Stance = "near" | "central" | "far";

const STANCES: { id: Stance; label: string; years: number; note: string }[] = [
  { id: "near", label: "Cautious", years: 8, note: "What a regulator with critical infrastructure in scope tends to plan against." },
  { id: "central", label: "Middle", years: 13, note: "Where most published national roadmaps put their disallowment dates." },
  { id: "far", label: "Relaxed", years: 20, note: "Assumes the engineering stays as hard as it has been for the last decade." },
];

/** The axis. Long enough to hold a thirty-year record plus a migration
 *  without the bar running off the plate. */
const SPAN = 40;
const pct = (y: number) => `${Math.min(100, (y / SPAN) * 100)}%`;

export function ShelfLife() {
  const [shelf, setShelf] = useState(12);
  const [migration, setMigration] = useState(4);
  const [stance, setStance] = useState<Stance>("central");

  const uid = useId();
  const arrival = STANCES.find((s) => s.id === stance)!.years;
  const total = shelf + migration;
  const over = total - arrival;
  const atRisk = over > 0;

  return (
    <div className="izpq-shelf">
      <div className="izpq-shelf-grid">
        {/* ---------------- the controls ---------------- */}
        <div className="izpq-shelf-controls">
          <div className="izpq-field">
            <label htmlFor={`${uid}-shelf`}>
              <span className="izpq-field-k">How long must this data stay secret?</span>
              <output className="izpq-field-v" htmlFor={`${uid}-shelf`}>
                {shelf} {shelf === 1 ? "year" : "years"}
              </output>
            </label>
            <input
              id={`${uid}-shelf`}
              type="range"
              min={1}
              max={30}
              step={1}
              value={shelf}
              onChange={(e) => setShelf(Number(e.target.value))}
            />
            <p className="izpq-field-h">
              Contracts, case files, source code, payroll and anything under a retention rule sit at the long end.
            </p>
          </div>

          <div className="izpq-field">
            <label htmlFor={`${uid}-mig`}>
              <span className="izpq-field-k">How long will the migration take?</span>
              <output className="izpq-field-v" htmlFor={`${uid}-mig`}>
                {migration} {migration === 1 ? "year" : "years"}
              </output>
            </label>
            <input
              id={`${uid}-mig`}
              type="range"
              min={1}
              max={12}
              step={1}
              value={migration}
              onChange={(e) => setMigration(Number(e.target.value))}
            />
            <p className="izpq-field-h">
              Count the inventory, not just the cutover. Past cryptographic migrations have taken a decade or more.
            </p>
          </div>

          <fieldset className="izpq-field izpq-stance">
            <legend className="izpq-field-k">When does a machine arrive that can break today&apos;s key exchange?</legend>
            <div className="izpq-stance-row" role="radiogroup" aria-label="Arrival assumption">
              {STANCES.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  role="radio"
                  aria-checked={stance === s.id}
                  className="izpq-stance-btn"
                  data-on={stance === s.id || undefined}
                  onClick={() => setStance(s.id)}
                >
                  <span className="izpq-stance-l">{s.label}</span>
                  <span className="izpq-stance-y">{s.years} yrs</span>
                </button>
              ))}
            </div>
            <p className="izpq-field-h">{STANCES.find((s) => s.id === stance)!.note}</p>
          </fieldset>
        </div>

        {/* ---------------- the figure ---------------- */}
        <div className="izpq-shelf-fig">
          <div className="izpq-plot" data-risk={atRisk || undefined}>
            {/* the marker first, so the bar is read against it */}
            <div className="izpq-marker" style={{ ["--qc-at" as string]: pct(arrival) }}>
              <span className="izpq-marker-l">a capable machine</span>
            </div>

            <div className="izpq-bar">
              <span className="izpq-seg izpq-seg--shelf" style={{ width: pct(shelf) }}>
                <span className="izpq-seg-l">secrecy needed</span>
              </span>
              <span className="izpq-seg izpq-seg--mig" style={{ width: pct(migration) }}>
                <span className="izpq-seg-l">migration</span>
              </span>
            </div>

            {/* the overshoot, drawn only when there is one */}
            {atRisk && (
              <div
                className="izpq-over"
                style={{ left: pct(arrival), width: pct(Math.min(over, SPAN - arrival)) }}
              />
            )}

            <div className="izpq-axis" aria-hidden="true">
              {[0, 10, 20, 30, 40].map((y) => (
                <span key={y} style={{ left: pct(y) }}>
                  {y === 0 ? "today" : `+${y}`}
                </span>
              ))}
            </div>
          </div>

          <p className="izpq-verdict" data-risk={atRisk || undefined} aria-live="polite">
            {atRisk ? (
              <>
                <strong>This data is exposed now.</strong> Secrecy and migration together run {total} years, which is{" "}
                {over} {over === 1 ? "year" : "years"} past the point where a recording made today could be opened.
                Anything captured on the wire this week is inside that window.
              </>
            ) : (
              <>
                <strong>This data clears the window.</strong> Secrecy and migration together run {total} years and the
                machine is {arrival - total} {arrival - total === 1 ? "year" : "years"} further out. Drag the secrecy
                slider up, or add a year to the migration, and watch where that stops being true.
              </>
            )}
          </p>
        </div>
      </div>
    </div>
  );
}
