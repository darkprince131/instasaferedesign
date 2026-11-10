"use client";

/* ============================================================
   IzGhFunnel — MANY DESTINATIONS, ONE ADDRESS, ONE ALLOW-LIST ENTRY.

   This is the whole of Pattern B in one shape. The page states it in
   a sub-head — "agent, then gateway, then the gateway's static egress
   address, then github.com" — and then prints a list of seven
   hostnames, which is the one arrangement that hides the point. A
   list says "here are seven things". The argument is that the seven
   collapse to one.

   SO THE DRAWING IS THE COLLAPSE. Seven host chips fan in to a single
   gateway node, out through one static address, into an allow list
   holding exactly one entry. The count on the left and the count on
   the right are the finding, and they are drawn, not asserted.

   WHY DOM AND NOT SVG. Every label here is a real hostname a reader
   will copy, so it has to be selectable text in the page's own mono
   at the page's own size. Only the fan-in lines are drawn, and they
   are CSS borders on pseudo-elements — the same connector idiom the
   deployment stations use, rotated.

   ▸ NOT A SEQUENCE ◂ the seven hosts are a SET and carry no index.
   The three stages left to right are a topology, not steps, so they
   are not numbered either — docs/no-index-numbers-rule.md.
   ============================================================ */

export type GhFunnelProps = {
  /** The destinations, in the order they should be read. Count is
      drawn, so this is also the "seven" in the finding. */
  hosts: { host: string; carries: string }[];
  /** What the one entry on GitHub's side actually is. */
  entry: string;
};

export function IzGhFunnel({ hosts, entry }: GhFunnelProps) {
  return (
    <div className="izgh-funnel">
      {/* The finding in words, for assistive tech and for a reader
          with CSS off. The geometry below repeats it and is hidden. */}
      <p className="izgh-stop-sr">
        {hosts.length} published destinations leave through one gateway and one static address, so
        GitHub&apos;s allow list holds a single entry.
      </p>

      <div className="izgh-funnel-grid" aria-hidden="true">
        <div className="izgh-funnel-col" data-col="many">
          <p className="izgh-funnel-cap">
            <b>{hosts.length}</b> destinations
          </p>
          <ul className="izgh-funnel-hosts">
            {hosts.map((h) => (
              <li key={h.host}>{h.host}</li>
            ))}
          </ul>
        </div>

        {/* The fan: one ray per host, so each line leaves its own row
            and they all land on the gateway. A single filled triangle
            would say the seven are interchangeable, and the reader is
            about to copy them one at a time.

            `preserveAspectRatio="none"` lets the 0-1 box stretch to
            whatever the column is; `vector-effect` keeps the stroke a
            true hairline through that stretch, which is the whole
            reason this is SVG and not seven rotated divs. */}
        <svg className="izgh-funnel-fan" viewBox="0 0 1 1" preserveAspectRatio="none">
          {hosts.map((h, i) => {
            const y = (i + 0.5) / hosts.length;
            return (
              <path
                key={h.host}
                d={`M0 ${y}C0.55 ${y} 0.45 0.5 1 0.5`}
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
                vectorEffect="non-scaling-stroke"
              />
            );
          })}
        </svg>

        <div className="izgh-funnel-col" data-col="one">
          <p className="izgh-funnel-node">InstaSafe gateway</p>
          <p className="izgh-funnel-wire">one static egress address</p>
          <div className="izgh-funnel-allow">
            <p className="izgh-funnel-cap">
              <b>1</b> allow-list entry
            </p>
            <p className="izgh-funnel-entry">{entry}</p>
          </div>
        </div>
      </div>

      {/* The hostnames again, with what each one carries — the
          reference the drawing cannot be, because `carries` is a
          sentence. Real text, selectable, reflowing. */}
      <ul className="izgh-funnel-list">
        {hosts.map((h) => (
          <li key={h.host}>
            <b>{h.host}</b>
            <span>{h.carries}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
