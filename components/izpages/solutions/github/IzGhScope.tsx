"use client";

/* ============================================================
   IzGhScope — the brief's hero artwork: its own scope, drawn.

   The overview's hero carries an OBJECT, the orange medallion. This
   one carries a SCHEMATIC, and the difference is deliberate: above
   the fold the two pages were otherwise indistinguishable, and in a
   thumbnail or a shared preview neither could be named. An object
   says "this page is about GitHub". A schematic says "this page is
   about how it is wired".

   IT IS ALSO THE SCOPE STATEMENT. The hero's own sub-head already
   enumerates this — "the human, administrative and continuous-
   integration paths to source code", on "GitHub Enterprise Server
   3.x and GitHub Enterprise Cloud". Three lanes in, one decision,
   two terminations. The drawing is not an illustration of the
   sentence; it is the sentence's shape, so a reader who only looks
   at it has still read the scope.

   WHY IT RUNS DOWN AND NOT ACROSS. It lives in the hero's side
   column, which is about 500px at its widest and a full-width stack
   on a phone. Five columns across would be 100px each. Running the
   flow vertically also keeps it clearly distinct from IzGhFunnel
   further down the same page, which runs across and collapses seven
   to one.

   ▸ DECORATIVE ◂ `aria-hidden`. The hero's own paragraph says all of
   this in prose two inches away, and a screen reader hearing the
   same scope twice learns nothing the second time.

   ▸ STATIC ◂ no animation. The hero of a document whose job is to be
   approved should not be moving while the reviewer reads its scope.
   ============================================================ */

const LANES = [
  { k: "developer", v: "clone · push · review" },
  { k: "administrator", v: "shell · console" },
  { k: "ci runner", v: "checkout · packages" },
];

const ENDS = [
  { k: "Enterprise Server 3.x", v: "a private appliance, no public listener" },
  { k: "Enterprise Cloud", v: "github.com, behind one allow-listed address" },
];

/** One wire bundle. `dir: "in"` fans n sources down to the centre;
    `dir: "out"` forks the centre down to n destinations. Drawn in a
    unit box with `preserveAspectRatio="none"` so it stretches to
    whatever height the row gets, and `vectorEffect` keeps the stroke
    a true hairline through that stretch. */
function Wire({ n, dir }: { n: number; dir: "in" | "out" }) {
  return (
    <svg className="izghs-wire" viewBox="0 0 1 1" preserveAspectRatio="none">
      {Array.from({ length: n }, (_, i) => {
        const x = (i + 0.5) / n;
        const d =
          dir === "in"
            ? `M${x} 0C${x} 0.6 0.5 0.4 0.5 1`
            : `M0.5 0C0.5 0.6 ${x} 0.4 ${x} 1`;
        return (
          <path
            key={i}
            d={d}
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
        );
      })}
    </svg>
  );
}

export function IzGhScope() {
  return (
    <div className="izghs" aria-hidden="true">
      <p className="izghs-cap">paths in scope</p>
      <ul className="izghs-lanes">
        {LANES.map((l) => (
          <li key={l.k}>
            <b>{l.k}</b>
            <span>{l.v}</span>
          </li>
        ))}
      </ul>

      <Wire n={LANES.length} dir="in" />

      <div className="izghs-node">
        <b>one decision</b>
        <span>identity · device · time · path</span>
      </div>

      <Wire n={ENDS.length} dir="out" />

      <ul className="izghs-ends">
        {ENDS.map((e) => (
          <li key={e.k}>
            <b>{e.k}</b>
            <span>{e.v}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
