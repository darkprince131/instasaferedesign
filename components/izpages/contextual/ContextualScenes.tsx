"use client";

import {
  Clock,
  DeviceMobile,
  GlobeHemisphereEast,
  Laptop,
  ShieldCheck,
  UsersThree,
  WifiHigh,
  type Icon,
} from "@phosphor-icons/react";

import { LOG_FACTS, LOG_LINES } from "./contextual-data";

/* ============================================================
   ContextualScenes — the static furniture for the page.

   Three pieces, all static. The one interaction budget is spent on the
   policy trace at fold two, per the interaction-placement rule, and a
   second moving thing anywhere on the page would compete with it.

     ContextualHeroScene   the hero artifact — one policy evaluation,
                           and the same person answered twice
     DecisionFlow          the three-outcomes artifact
     SessionTimeline       S8, the differentiator

   ------------------------------------------------------------
   REAL FACES, REAL MARKS. Both compositions use the site's own cast
   (components/home2/izUsers.tsx) and real product logos from
   /public/logos/integrations. A reader scanning for "does this work
   with SAP" finds the SAP mark rather than the word inside a sentence,
   and Sophia is the same Finance Systems Lead here that she is on every
   other page that shows a person. Drawn placeholders would have been
   faster and would have made this the only page where the company's
   staff and software are generic.

   ------------------------------------------------------------
   WHAT THE TIMELINE IS CAREFUL NOT TO SAY.

   Mid-session re-evaluation of DEVICE conditions is already published
   on /platform/device-posture in detail. Whether LOCATION is
   re-evaluated mid-session is NOT established, so the 16:20 row is a
   NETWORK change — a device-side fact — and not "the user is now in
   another country". If Product confirms mid-session geolocation, add a
   row; do not soften this one into implying it.
   ============================================================ */

/* Sophia is Finance, and SAP is one of the applications her group
   actually carries in izUsers.tsx — the pairing is not decorative. */
const SUBJECT = {
  name: "Sophia S",
  email: "sophia.s@veno.co.in",
  photo: "/people/sophia-s-256.webp",
  app: { logo: "sap", name: "Finance Portal" },
};

type EvalRow = { Icon: Icon; label: string; value: string; note: string };

const EVAL_ROWS: EvalRow[] = [
  { Icon: WifiHigh, label: "IP address", value: "103.21.45.67", note: "Office egress" },
  { Icon: GlobeHemisphereEast, label: "Location", value: "Bengaluru, India", note: "Bound region" },
  { Icon: Clock, label: "Time", value: "11:02 IST", note: "Inside the window" },
  { Icon: Laptop, label: "Device", value: "WS-FIN-014", note: "Managed · 25/25" },
  { Icon: UsersThree, label: "Role", value: "Finance", note: "Policy applied" },
];

/* The same credential, twice, with one thing different — which is the
   headline's claim rendered rather than restated. */
const REQUESTS = [
  {
    id: "01",
    time: "11:02 IST",
    verdict: "Access allowed",
    detail: "Session started",
    state: "ok" as const,
    facts: ["Bengaluru, India", "Managed device", "Finance team"],
  },
  {
    id: "02",
    time: "03:17 IST",
    verdict: "Step-up required",
    detail: "One more factor",
    state: "no" as const,
    facts: ["Unlisted country", "Unknown device", "Finance team"],
  },
];

export function ContextualHeroScene() {
  return (
    <div className="ctx-hs">
      <div className="ctx-hs-panel">
        <div className="ctx-hs-head">
          <ShieldCheck weight="fill" aria-hidden="true" />
          <span>Policy evaluation</span>
          <i className="ctx-hs-live">Live</i>
        </div>

        <div className="ctx-hs-subject">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="ctx-hs-face" src={SUBJECT.photo} alt="" aria-hidden="true" />
          <div>
            <p className="ctx-hs-mail">{SUBJECT.email}</p>
            <p className="ctx-hs-asking">
              Requesting
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="ctx-hs-applogo"
                src={`/logos/integrations/${SUBJECT.app.logo}.svg`}
                alt=""
                aria-hidden="true"
              />
              {SUBJECT.app.name}
            </p>
          </div>
        </div>

        <ul className="ctx-hs-rows">
          {EVAL_ROWS.map((r) => (
            <li key={r.label}>
              <r.Icon weight="regular" aria-hidden="true" />
              <span className="ctx-hs-rk">{r.label}</span>
              <span className="ctx-hs-rv">
                {r.value}
                <i>{r.note}</i>
              </span>
              <span className="ctx-hs-match">Matched</span>
            </li>
          ))}
        </ul>

        <div className="ctx-hs-decision">
          <ShieldCheck weight="fill" aria-hidden="true" />
          <span>
            Policy decision
            <i>All five signals passed</i>
          </span>
          <b>Allow</b>
        </div>
      </div>

      <div className="ctx-hs-cards">
        {REQUESTS.map((q) => (
          <div className={`ctx-hs-card is-${q.state}`} key={q.id}>
            <div className="ctx-hs-cardhead">
              <span>Request {q.id}</span>
              <i>{q.time}</i>
            </div>
            <ul>
              {q.facts.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <p className="ctx-hs-verdict">
              {q.state === "ok" ? (
                <ShieldCheck weight="fill" aria-hidden="true" />
              ) : (
                <DeviceMobile weight="fill" aria-hidden="true" />
              )}
              {q.verdict}
              <i>{q.detail}</i>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ============================================================
   DecisionFlow — the three-outcomes artifact.

   docs/three-outcomes-rule.md: one artifact per section, depicting the
   NOUN the outcomes share rather than the process, and NOT a flowchart
   — twenty-one flowcharts read as one diagram with different captions.

   The shared noun here is the request, so the request is what it
   follows: a person, the five signals read off them, the engine, the
   four answers, and the things on the other side. It earns its
   left-to-right shape by being an actual path rather than boxes joined
   by arrows: one face goes in, five marks read, four doors out, and the
   applications sit behind them wearing their own logos.
   ============================================================ */

const FLOW_SIGNALS: { Icon: Icon; label: string }[] = [
  { Icon: WifiHigh, label: "IP" },
  { Icon: GlobeHemisphereEast, label: "Location" },
  { Icon: Clock, label: "Time" },
  { Icon: Laptop, label: "Device" },
  { Icon: UsersThree, label: "Role" },
];

const FLOW_OUTCOMES = [
  { id: "allow", name: "Allow", note: "Access granted" },
  { id: "stepup", name: "Step up", note: "One more factor" },
  { id: "restrict", name: "Restrict", note: "Reduced depth" },
  { id: "deny", name: "Deny", note: "Refused, with a reason" },
];

const FLOW_RESOURCES = [
  { logo: "sap", name: "SAP" },
  { logo: "salesforce", name: "Salesforce" },
  { logo: "workday", name: "Workday" },
  { logo: "github", name: "GitHub" },
  { logo: "microsoft-365", name: "Microsoft 365" },
  { logo: "oracle", name: "Oracle" },
];

export function DecisionFlow() {
  return (
    <div
      className="ctx-flow"
      role="img"
      aria-label="One request read against five signals, resolving into one of four outcomes before it reaches the applications behind them"
    >
      <div className="ctx-flow-top">
        <div className="ctx-flow-who">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={SUBJECT.photo} alt="" aria-hidden="true" />
          <span>One request</span>
        </div>

        <ul className="ctx-flow-signals">
          {FLOW_SIGNALS.map((s) => (
            <li key={s.label}>
              <s.Icon weight="regular" aria-hidden="true" />
              {s.label}
            </li>
          ))}
        </ul>

        <div className="ctx-flow-engine">
          <span className="ctx-flow-target" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span>Policy engine</span>
        </div>
      </div>

      <ul className="ctx-flow-outcomes">
        {FLOW_OUTCOMES.map((o) => (
          <li className={`is-${o.id}`} key={o.id}>
            <span className="ctx-flow-dot" aria-hidden="true" />
            <b>{o.name}</b>
            <i>{o.note}</i>
          </li>
        ))}
      </ul>

      <div className="ctx-flow-res">
        <span className="ctx-flow-reslabel">Behind them</span>
        <ul>
          {FLOW_RESOURCES.map((r) => (
            <li key={r.logo} title={r.name}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/logos/integrations/${r.logo}.svg`} alt="" aria-hidden="true" />
            </li>
          ))}
        </ul>
      </div>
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

/* ============================================================
   OUTCOME MEDIA — one small picture per outcome.

   The outcomes were four bordered paragraphs. GridCards gives each a
   media panel, and a panel with nothing in it is worse than no panel,
   so each of these draws what the outcome actually does to a session:
   a full app row, a challenge, a thinned app row, a refusal with its
   reason. Same four marks the trace uses, so the two sections agree.
   ============================================================ */

const OUT_APPS = ["sap", "salesforce", "workday", "github"];

export function OutcomeMediaAllow() {
  return (
    <div className="ctx-om is-allow">
      <p className="ctx-om-cap">Session · full</p>
      <ul className="ctx-om-apps">
        {OUT_APPS.map((a) => (
          <li key={a}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/logos/integrations/${a}.svg`} alt="" aria-hidden="true" />
          </li>
        ))}
      </ul>
      <p className="ctx-om-note">Nothing happens, which is the point</p>
    </div>
  );
}

export function OutcomeMediaStepUp() {
  return (
    <div className="ctx-om is-stepup">
      <p className="ctx-om-cap">One more factor</p>
      <div className="ctx-om-otp" aria-hidden="true">
        {["4", "1", "9", "2", "0", "6"].map((d, i) => (
          <span key={i}>{d}</span>
        ))}
      </div>
      <p className="ctx-om-note">Verified, then continues</p>
    </div>
  );
}

export function OutcomeMediaRestrict() {
  return (
    <div className="ctx-om is-restrict">
      <p className="ctx-om-cap">Session · reduced</p>
      <ul className="ctx-om-apps">
        {OUT_APPS.map((a, i) => (
          <li key={a} className={i > 1 ? "is-off" : undefined}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/logos/integrations/${a}.svg`} alt="" aria-hidden="true" />
          </li>
        ))}
      </ul>
      <p className="ctx-om-note">Browser-only · no local data</p>
    </div>
  );
}

export function OutcomeMediaDeny() {
  return (
    <div className="ctx-om is-deny">
      <p className="ctx-om-cap">Refused</p>
      <p className="ctx-om-reason" aria-hidden="true">
        denied: origin outside bound countries
      </p>
      <p className="ctx-om-note">Logged with the reason</p>
    </div>
  );
}

/* ============================================================
   AuditLog — S11.

   The section claimed the log names the condition and then did not show
   one, which is the failure this page criticises its competitors for.
   Five real decisions, in the shape they leave the platform in, and the
   condition is the last thing on every line because it is the thing the
   section is about.
   ============================================================ */


const VERDICT_LABEL: Record<string, string> = {
  allow: "ALLOW",
  stepup: "STEP-UP",
  restrict: "RESTRICT",
  deny: "DENY",
};

export function AuditLog() {
  return (
    <div className="ctx-log">
      <div className="ctx-log-head">
        <span>Access decisions · today</span>
        <i>streaming to your SIEM</i>
      </div>
      <ol className="ctx-log-lines">
        {LOG_LINES.map((l) => (
          <li key={l.t} className={`is-${l.verdict}`}>
            <span className="ctx-log-t">{l.t}</span>
            <span className="ctx-log-v">{VERDICT_LABEL[l.verdict]}</span>
            <span className="ctx-log-who">{l.who}</span>
            <span className="ctx-log-app">{l.app}</span>
            <span className="ctx-log-why">{l.reason}</span>
          </li>
        ))}
      </ol>
      <ul className="ctx-log-facts">
        {LOG_FACTS.map((f) => (
          <li key={f.l}>
            <b>{f.n}</b>
            <span>{f.l}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
