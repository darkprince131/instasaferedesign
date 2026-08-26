"use client";

/* ============================================================
   ContextualScenes — the static furniture for the page.

   SessionTimeline is S8, and S8 is the page's differentiator: every
   competitor in this category stops at the login event. It is static on
   purpose — the one interaction budget is spent on the policy trace at
   fold 2, and a second moving thing here would compete with it.

   ------------------------------------------------------------
   WHAT THIS TIMELINE IS CAREFUL NOT TO SAY.

   Mid-session re-evaluation of DEVICE conditions is already published
   on /platform/device-posture in detail — 25 checks, evaluated before
   the connection and re-evaluated during it, with step-up, restrict or
   terminate as the response. So the rows below are not a new claim.

   Whether LOCATION is re-evaluated mid-session is NOT established, and
   the brief flagged it directly: if a mid-session location change is
   not detected, the example must not imply it is. So the 16:20 row is a
   NETWORK change — an unrecognised network the device moved onto, which
   is a device-side fact — and not "the user is now in another country".
   The distinction looks pedantic on a marketing page and is exactly the
   kind of thing a security architect tests in the first call.

   If Product confirms mid-session geolocation, add a row. Do not soften
   this one into implying it.
   ============================================================ */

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
    <section className="ctx-session iz-railed" id="session" aria-labelledby="ctx-session-title">
      <div className="iz-wrap">
        <p className="ctx-eyebrow">After login</p>
        <h2 id="ctx-session-title" className="ctx-h2">
          Context changes after you let someone in.
        </h2>

        <div className="ctx-sessionsplit">
          <div className="ctx-narrow">
            <p>
              Most access control is a gate: it checks once, opens, and stops paying attention. But
              a session lasts hours, and the circumstances that justified it do not hold still. The
              connection drops and comes back on a café network. The antivirus service is stopped.
              The laptop is handed to a colleague.
            </p>
            <p>
              Device checks are re-evaluated during the session rather than only at authentication.
              When a condition that was true at login stops being true, policy responds — the
              session is narrowed, re-verified or terminated, and the change is written to the log
              with the condition that triggered it.
            </p>
            <p className="ctx-note">
              One session, four decisions. The credentials never changed.
            </p>
          </div>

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
        </div>
      </div>
    </section>
  );
}
