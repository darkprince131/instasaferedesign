"use client";

/* ============================================================
   ContextualScenes — the static furniture for the page.

   Three pieces, all static. The one interaction budget is spent on the
   policy trace at fold two, per the interaction-placement rule, and a
   second moving thing anywhere on the page would compete with it.

   ContextualHeroScene   the hero artifact — one credential, two
                         requests, two answers
   OutcomeFan            the three-outcomes artifact (see below)
   SessionTimeline       S8, the differentiator

   ------------------------------------------------------------
   WHAT THE TIMELINE IS CAREFUL NOT TO SAY.

   Mid-session re-evaluation of DEVICE conditions is already published
   on /platform/device-posture in detail — 25 checks, evaluated before
   the connection and re-evaluated during it, with step-up, restrict or
   terminate as the response. So these rows are not a new claim.

   Whether LOCATION is re-evaluated mid-session is NOT established, and
   the brief flagged it directly. So the 16:20 row is a NETWORK change —
   a device-side fact — and not "the user is now in another country".
   The distinction looks pedantic on a marketing page and is exactly
   what a security architect tests in the first call. If Product
   confirms mid-session geolocation, add a row; do not soften this one
   into implying it.
   ============================================================ */

/* ---------- the hero: same credential, two answers ---------- */

const HERO_ROWS: { k: string; ok: string; no: string }[] = [
  { k: "Identity", ok: "sophia@acme.co", no: "sophia@acme.co" },
  { k: "Time", ok: "11:04 · weekday", no: "03:12 · weekend" },
  { k: "Location", ok: "Pune office", no: "Unlisted country" },
  { k: "Device", ok: "Managed · bound", no: "Unrecognised" },
];

export function ContextualHeroScene() {
  return (
    <div
      className="ctx-hs"
      role="img"
      aria-label="The same credential producing two different access decisions — allowed from the office on a managed device, denied from an unlisted country on an unrecognised one"
    >
      <div className="ctx-hs-cred">
        <span className="ctx-hs-credk">One credential</span>
        <span className="ctx-hs-credv">sophia@acme.co</span>
      </div>

      <div className="ctx-hs-pair">
        {(["ok", "no"] as const).map((side) => (
          <div className={`ctx-hs-card is-${side}`} key={side}>
            <p className="ctx-hs-when">{side === "ok" ? "Request A" : "Request B"}</p>
            <dl className="ctx-hs-rows">
              {HERO_ROWS.map((r) => (
                <div key={r.k}>
                  <dt>{r.k}</dt>
                  <dd>{side === "ok" ? r.ok : r.no}</dd>
                </div>
              ))}
            </dl>
            <p className="ctx-hs-verdict">{side === "ok" ? "Allow" : "Deny"}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- the three-outcomes artifact ----------

   docs/three-outcomes-rule.md: one artifact per section, and it depicts
   the NOUN the three outcomes share rather than the process. Here the
   shared noun is the request — one arriving thing that leaves as one of
   several answers. Drawn as a fan rather than a flowchart, deliberately:
   the rule's whole point is that twenty-one flowcharts read as one
   diagram with different captions.

   Four spokes, not three, because the page's own argument is that
   access has four outcomes and the middle two are where the work
   happens. The three OUTCOME COLUMNS beside it stay three, per the
   rule — the artifact is allowed to carry detail the columns fold in. */

const FAN = [
  { label: "Allow", note: "conditions met" },
  { label: "Step up", note: "one more factor" },
  { label: "Restrict", note: "reduced depth" },
  { label: "Deny", note: "hard condition failed" },
];

export function OutcomeFan() {
  return (
    <div
      className="ctx-fan"
      role="img"
      aria-label="One request resolving into one of four outcomes: allow, step up, restrict or deny"
    >
      <div className="ctx-fan-in">
        <span className="ctx-fan-req">One request</span>
      </div>
      <ul className="ctx-fan-out">
        {FAN.map((f, i) => (
          <li key={f.label} className={i === 0 ? "is-first" : undefined}>
            <span className="ctx-fan-line" aria-hidden="true" />
            <span className="ctx-fan-label">{f.label}</span>
            <span className="ctx-fan-note">{f.note}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------- S8 · the session timeline ---------- */

type Step = {
  time: string;
  kind: string;
  detail: string;
  outcome: "allow" | "restrict" | "stepup";
  result: string;
};

const STEPS: Step[] = [
  {
    time: "09:02",
    kind: "Auth",
    detail: "Office IP · managed laptop · all 25 checks pass",
    outcome: "allow",
    result: "Allow — full access",
  },
  {
    time: "11:40",
    kind: "Re-check",
    detail: "Firewall disabled on the endpoint",
    outcome: "restrict",
    result: "Restrict — finance apps withdrawn",
  },
  {
    time: "11:52",
    kind: "Re-check",
    detail: "Firewall re-enabled",
    outcome: "allow",
    result: "Allow — access restored",
  },
  {
    time: "16:20",
    kind: "Re-check",
    detail: "Device now on an unrecognised network",
    outcome: "stepup",
    result: "Step up — one factor to continue",
  },
];

export function SessionTimeline() {
  return (
    <ol className="ctx-timeline">
      {STEPS.map((s) => (
        <li className={`ctx-tstep is-${s.outcome}`} key={s.time}>
          <span className="ctx-ttime">{s.time}</span>
          <span className="ctx-tkind">{s.kind}</span>
          <span className="ctx-tdetail">{s.detail}</span>
          <span className="ctx-tresult">{s.result}</span>
        </li>
      ))}
    </ol>
  );
}
