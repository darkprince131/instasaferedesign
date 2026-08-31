"use client";

import { ALERTING, RESPONSES, THRESHOLD } from "./te.data";

/* ============================================================
   TrustResponses — the four automatic responses, drawn on the axis
   they actually live on.

   NOT heading-and-body prose, and not four cards in a row either.
   The Content Master's phrasing is the shape of the picture:
   "ordered force: challenge before constraining, constrain before
   killing, and always record". Ordered force means the four are a
   RANGE, not a set, so the section leads with the range: one risk
   axis from 0 to 100 with the threshold marked and the three
   escalating bands laid along it.

   ALERTING has no band of its own on purpose. It is the "always
   record" half of the sentence, so it is drawn as a rail running
   under every band past the threshold rather than as a fourth zone,
   which would have implied it replaces the others at some score.

   ONE ORANGE FOCAL: the threshold marker. The bands themselves are
   drawn in ink weights, so the eye lands on the line being crossed
   rather than on three competing colours.

   GUARDRAIL (Vol1 line 1296): auto-suspend of user accounts is
   excluded from this list and must not be added to it.
   ============================================================ */

const SPAN = 100;
const pc = (n: number) => `${(n / SPAN) * 100}%`;

export function TrustResponses() {
  return (
    <div className="te-resp">
      {/* ---------- the axis ---------- */}
      <div className="te-axis" role="img" aria-label={`Risk axis from 0 to 100. Below ${THRESHOLD} the request is allowed; from ${THRESHOLD} step-up MFA; from 60 session restriction; from 80 session termination.`}>
        <div className="te-axis-bar">
          <span className="te-zone te-zone--allow" style={{ left: 0, width: pc(THRESHOLD) }}>
            <i>allowed</i>
          </span>
          {RESPONSES.map((r) => (
            <span
              key={r.id}
              className={`te-zone te-zone--${r.id}`}
              style={{ left: pc(r.band[0]), width: pc(r.band[1] - r.band[0] + 1) }}
            >
              <i>{r.name.toLowerCase()}</i>
            </span>
          ))}
          <span className="te-axis-thr" style={{ left: pc(THRESHOLD) }} aria-hidden="true">
            <b>threshold {THRESHOLD}</b>
          </span>
        </div>

        {/* the rail that says "always record" */}
        <div className="te-axis-alert" style={{ left: pc(THRESHOLD), width: pc(SPAN - THRESHOLD) }}>
          <ALERTING.Icon size={13} weight="regular" aria-hidden="true" />
          <span>
            alerting<em>, for every crossing</em>
          </span>
        </div>

        {/* the ticks sit at their real positions, so "40" lands under
            the orange threshold line rather than a quarter of the way
            along an evenly divided row */}
        <div className="te-axis-ticks" aria-hidden="true">
          <span style={{ left: 0 }}>0</span>
          <span className="is-thr" style={{ left: pc(THRESHOLD) }}>
            {THRESHOLD} threshold
          </span>
          <span style={{ left: pc(60) }}>60</span>
          <span style={{ left: pc(80) }}>80</span>
          <span style={{ left: "100%" }}>100</span>
        </div>
      </div>

      {/* ---------- the four, in order of force ---------- */}
      <div className="te-resp-grid">
        {RESPONSES.map((r) => (
          <div className="te-resp-cell" key={r.id}>
            <span className="te-resp-ic" aria-hidden="true">
              <r.Icon size={18} weight="regular" />
            </span>
            <span className="te-resp-band te-mono">
              {r.band[0]} to {r.band[1]}
            </span>
            <b className="te-resp-name">{r.name}</b>
            <p className="te-resp-does">{r.does}</p>
            <p className="te-resp-felt">
              <span className="te-mono te-dim">they see</span>
              {r.felt}
            </p>
          </div>
        ))}

        <div className="te-resp-cell is-alert">
          <span className="te-resp-ic" aria-hidden="true">
            <ALERTING.Icon size={18} weight="regular" />
          </span>
          <span className="te-resp-band te-mono">every crossing</span>
          <b className="te-resp-name">{ALERTING.name}</b>
          <p className="te-resp-does">{ALERTING.does}</p>
          <p className="te-resp-felt">
            <span className="te-mono te-dim">they see</span>
            {ALERTING.felt}
          </p>
        </div>
      </div>
    </div>
  );
}
