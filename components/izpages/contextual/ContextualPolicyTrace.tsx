"use client";

import { useMemo, useState } from "react";
import {
  ArrowClockwise,
  DeviceMobile,
  GlobeSimple,
  ShieldCheck,
  ShieldWarning,
} from "@phosphor-icons/react";

/* ============================================================
   ContextualPolicyTrace — the page's one signature interactive.

   Sits at roughly 45% scroll, per the interaction-placement rule: never
   in the hero, never a second one competing with it.

   ------------------------------------------------------------
   FOUR PEOPLE, ONE POLICY.

   The earlier version had a single anonymous pin and a pile of toggles,
   which demonstrated the engine but not the point. The point is that
   the SAME policy answers four colleagues differently, and that three of
   the four answers are fixable without touching the policy.

   So: four faces on the map, each with one thing wrong. Click a face
   and the trace names what failed and why. Fix it — grant the travel
   exception, enrol the laptop, re-enable the firewall, approve the
   window — and the request resolves to allow, which is the moment the
   page has been arguing toward since the hero.

   The cast is the site's own (components/home2/izUsers.tsx), not four
   invented names. Sophia is Finance, Alen is Infrastructure, and they
   are the same people on every other page that shows a person.

   ------------------------------------------------------------
   LAYOUT: EVERYTHING IN ONE VIEWPORT.

   This has now been through three arrangements, and the third is the
   one that works. A narrow map beside the trace wasted the dimension a
   map needs. A full-width map ABOVE the controls fixed that and broke
   something worse: the thing you click and the thing that answers were
   a scroll apart, so using it meant scrolling down to read the verdict
   and back up to pick the next face — on every single interaction.

   So the map takes the left column at the height of the whole widget,
   and the change panel and the trace stack on the right. Click a face
   and the answer moves in the same eyeful. Nothing here should ever
   need scrolling to operate; if a future addition does not fit, cut
   something rather than stacking it below.

   ------------------------------------------------------------
   VOCABULARY borrowed from step 02/04 of the platform walkthrough
   (pro.config.tsx), so a reader who has seen that page recognises this
   as the same system: the real Bengaluru basemap on the same 46%/42%
   focal point, inverted on dark exactly as .izpro-mapimg is, a host and
   posture-score card, a city · IP footline, NN/NN step numbering, and
   corner brackets on the row that decided the outcome.

   ------------------------------------------------------------
   THE RESOLVER IS DETERMINISTIC AND ORDERED, and the order is the
   argument: the geofence is a hard condition and refuses outright;
   posture and device class degrade rather than refuse; the access
   window asks for one more factor. That ordering is why `restrict` can
   exist as an outcome at all — an engine that evaluated everything and
   OR'd the results could only ever say allow or deny.

   It models OUR policy shape, not a general rules engine. The moment it
   needs nesting or precedence controls it has stopped being an
   illustration and become a toy version of the product.
   ============================================================ */

type Issue = "geo" | "hours" | "device" | "posture";
type Outcome = "allow" | "stepup" | "restrict" | "deny";

type Person = {
  id: string;
  name: string;
  initials: string;
  role: string;
  photo: string;
  host: string;
  /** position on the basemap, in percent */
  x: number;
  y: number;
  city: string;
  ip: string;
  issue: Issue;
  /** the button that fixes it, and what fixing it actually means */
  remedy: string;
  remedyNote: string;
  /** what the admin sees once it is fixed */
  fixedNote: string;
};

const SITE_X = 46;
const SITE_Y = 42;

const PEOPLE: Person[] = [
  {
    id: "sophia",
    name: "Sophia S",
    initials: "SS",
    role: "Finance Systems Lead",
    photo: "/people/sophia-s-256.webp",
    host: "WS-FIN-014",
    x: 30,
    y: 47,
    city: "Koramangala, Bengaluru",
    ip: "10.24.8.101",
    issue: "hours",
    remedy: "Approve an out-of-hours window",
    remedyNote:
      "Finance closes the books overnight at quarter end. Give the group a window that covers it, with step-up inside it.",
    fixedNote: "Out-of-hours window approved for the finance group, with step-up attached.",
  },
  {
    id: "arjun",
    name: "Arjun M",
    initials: "AM",
    role: "Regional Sales",
    photo: "/people/arjun-m-256.webp",
    host: "WS-SAL-221",
    x: 84,
    y: 24,
    city: "Unlisted country",
    ip: "203.0.113.54",
    issue: "geo",
    remedy: "Grant a 7-day travel exception",
    remedyNote:
      "He is at a customer site abroad. The exception goes on him with an end date. The policy is never edited.",
    fixedNote: "Travel exception active on the user, expiring in 7 days and logged as a decision.",
  },
  {
    id: "neha",
    name: "Neha V",
    initials: "NV",
    role: "Contract Designer",
    photo: "/people/neha-v-256.webp",
    host: "personal-macbook",
    x: 58,
    y: 28,
    city: "Indiranagar, Bengaluru",
    ip: "10.24.9.66",
    issue: "device",
    remedy: "Enrol the device",
    remedyNote:
      "A contractor on a personal laptop gets the browser-only session until the device is enrolled and bound.",
    fixedNote: "Device enrolled, bound to the user, and reporting posture.",
  },
  {
    id: "alen",
    name: "Alen Joseph",
    initials: "AJ",
    role: "Infrastructure Engineer",
    photo: "/people/alen-joseph-256.webp",
    host: "DESKTOP-16MTL6M",
    x: 46,
    y: 66,
    city: "HSR Layout, Bengaluru",
    ip: "10.24.8.140",
    issue: "posture",
    remedy: "Re-enable the firewall",
    remedyNote:
      "Four checks failing on a managed laptop. Posture is re-checked mid-session, so access returns without a new login.",
    fixedNote: "Firewall on, definitions current. 25 of 25 checks pass.",
  },
];

type Row = { label: string; detail: string; state: "pass" | "warn" | "fail" | "skip" };
type Verdict = { outcome: Outcome; reason: string; rows: Row[]; decidedBy: string | null };

const OUTCOME_COPY: Record<Outcome, string> = {
  allow: "Allow",
  stepup: "Step up",
  restrict: "Restrict",
  deny: "Deny",
};

const ORDER = ["Location", "Access window", "Device class", "Device posture", "Role"] as const;

function withSkipped(rows: Row[]): Row[] {
  return ORDER.map(
    (label) =>
      rows.find((r) => r.label === label) ?? {
        label,
        detail: "Not evaluated: the decision was already made",
        state: "skip" as const,
      }
  );
}

function distanceFromSite(p: Person) {
  return Math.hypot(p.x - SITE_X, p.y - SITE_Y);
}

function resolve(p: Person, radius: number, fixed: boolean): Verdict {
  const rows: Row[] = [];
  const travelException = p.issue === "geo" && fixed;
  const inside = distanceFromSite(p) <= radius || travelException;

  rows.push({
    label: "Location",
    detail: travelException
      ? "Outside both, travel exception active, expires in 7 days"
      : inside
        ? "Inside the geofence, and in a bound country"
        : "Outside the geofenced area, and in a country the policy does not bind to",
    state: inside ? "pass" : "fail",
  });
  if (!inside) {
    return {
      outcome: "deny",
      reason:
        "Denied: outside the geofenced area and outside the bound countries. Location is a hard condition, not a negotiation.",
      rows: withSkipped(rows),
      decidedBy: "Location",
    };
  }

  const badHours = p.issue === "hours" && !fixed;
  rows.push({
    label: "Access window",
    detail: badHours
      ? "23:41, outside the group's access window"
      : p.issue === "hours"
        ? "23:41, inside the approved out-of-hours window"
        : "Inside the group's access window",
    state: badHours ? "warn" : "pass",
  });

  const byod = p.issue === "device" && !fixed;
  rows.push({
    label: "Device class",
    detail: byod
      ? "Personal laptop: known, but not managed or bound"
      : "Managed and bound to this user",
    state: byod ? "warn" : "pass",
  });

  const badPosture = p.issue === "posture" && !fixed;
  rows.push({
    label: "Device posture",
    detail: badPosture ? "21 of 25: firewall off, definitions stale" : "25 of 25 checks pass",
    state: badPosture ? "fail" : "pass",
  });

  rows.push({ label: "Role", detail: `${p.role} · standard access`, state: "pass" });

  if (badPosture) {
    return {
      outcome: "restrict",
      reason:
        "Restricted: the identity is trusted, the device is not. Browser-only session, no local data, finance apps withdrawn until posture returns.",
      rows: withSkipped(rows),
      decidedBy: "Device posture",
    };
  }
  if (byod) {
    return {
      outcome: "restrict",
      reason:
        "Restricted: a personal device gets the email client, not the production database. Clipboard and download controls applied.",
      rows: withSkipped(rows),
      decidedBy: "Device class",
    };
  }
  if (badHours) {
    return {
      outcome: "stepup",
      reason:
        "Step up: outside the window, but plausible. One additional factor and the session continues.",
      rows: withSkipped(rows),
      decidedBy: "Access window",
    };
  }
  return {
    outcome: "allow",
    reason: "Allowed: every condition met. The user sees nothing happen, which is the point.",
    rows: withSkipped(rows),
    decidedBy: null,
  };
}

export function ContextualPolicyTrace() {
  const [selected, setSelected] = useState(PEOPLE[1].id);
  const [fixed, setFixed] = useState<Record<string, boolean>>({});
  const [radius, setRadius] = useState(32);

  const person = PEOPLE.find((p) => p.id === selected) ?? PEOPLE[0];
  const isFixed = !!fixed[person.id];
  const verdict = useMemo(() => resolve(person, radius, isFixed), [person, radius, isFixed]);

  /* Only a fix the visitor actually applied earns the celebration. A
     request that was already allowed is not a win, it is a baseline. */
  const justFixed = isFixed && verdict.outcome === "allow";
  const fixedCount = PEOPLE.filter(
    (p) => fixed[p.id] && resolve(p, radius, true).outcome === "allow"
  ).length;

  const postureOk = !(person.issue === "posture" && !isFixed);
  const deviceOk = !(person.issue === "device" && !isFixed);

  return (
    <section className="ctx-sec ctx-trace" id="trace" aria-labelledby="ctx-trace-title">
      <div className="iz-wrap">
        <div className="ctx-head">
          <span className="iz-ey">Policy trace</span>
          <h2 id="ctx-trace-title" className="iz-h2">
            One policy. <em>Four colleagues. Four different answers.</em>
          </h2>
          <p>
            Pick a face. The trace names the condition that decided their request and why. Then fix
            it, without editing the policy, and watch the same request resolve differently.
          </p>
        </div>

        <div className="ctx-stage">
        {/* ---------------- the map ---------------- */}
        <div className="ctx-left">
        <div className="ctx-panel ctx-mappanel">
          <div className="ctx-phead">
            <span className="ctx-plabel">Requests, right now</span>
            <span className="ctx-pright">
              {fixedCount} of {PEOPLE.length} resolved
            </span>
          </div>

          <div className="ctx-mapwrap" role="group" aria-label="Four requests on the access map">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="ctx-mapimg" src="/platform/bengaluru-map.png" alt="" aria-hidden="true" />

            <svg
              className="ctx-mapfence"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <circle cx={SITE_X} cy={SITE_Y} r={radius} className="ctx-fenceline" />
            </svg>

            <span
              className="ctx-mapsite"
              style={{ left: `${SITE_X}%`, top: `${SITE_Y}%` }}
              aria-hidden="true"
            />

            {PEOPLE.map((p) => {
              const v = resolve(p, radius, !!fixed[p.id]);
              const on = p.id === person.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  className={`ctx-face is-${v.outcome}${on ? " is-on" : ""}`}
                  style={{ left: `${p.x}%`, top: `${p.y}%` }}
                  aria-pressed={on}
                  onClick={() => setSelected(p.id)}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.photo} alt="" aria-hidden="true" />
                  <span className="ctx-sr">
                    {p.name}, {p.role}: {OUTCOME_COPY[v.outcome]}
                  </span>
                  <span className="ctx-facetag" aria-hidden="true">
                    {p.name.split(" ")[0]}
                  </span>
                </button>
              );
            })}

          </div>

          <label className="ctx-range">
            <span>
              Permitted radius <i>{radius} km</i>
            </span>
            <input
              type="range"
              min={12}
              max={46}
              value={radius}
              onChange={(e) => setRadius(Number(e.target.value))}
            />
          </label>

          <div className="ctx-mapfoot">
            <span>
              <GlobeSimple weight="regular" aria-hidden="true" />
              {person.city} · {person.ip}
            </span>
            <span className={deviceOk ? undefined : "is-out"}>
              <DeviceMobile weight="fill" aria-hidden="true" />
              {deviceOk ? "Device bound · certificate valid" : "Personal device · not managed"}
            </span>
            <span className={postureOk ? undefined : "is-out"}>
              {postureOk ? (
                <ShieldCheck weight="fill" aria-hidden="true" />
              ) : (
                <ShieldWarning weight="fill" aria-hidden="true" />
              )}
              {person.host} · {postureOk ? "25/25" : "21/25"}
            </span>
          </div>
        </div>

        {/* ---------------- the change, under the map ---------------- */}

          <div className="ctx-panel ctx-changepanel">
            <div className="ctx-phead">
              <span className="ctx-plabel">Make a change</span>
              <button
                type="button"
                className="ctx-reset"
                onClick={() => setFixed({})}
                disabled={Object.keys(fixed).length === 0}
              >
                <ArrowClockwise weight="bold" aria-hidden="true" />
                Reset
              </button>
            </div>

            <div className="ctx-whobox">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="ctx-whopic" src={person.photo} alt="" aria-hidden="true" />
              <div>
                <p className="ctx-whoname">{person.name}</p>
                <p className="ctx-whorole">{person.role}</p>
              </div>
            </div>

            <div className="ctx-fixbox">
              <p className="ctx-fixlabel">
                {isFixed ? "What you changed" : "What is holding this request back"}
              </p>
              <p className="ctx-fixnote">{isFixed ? person.fixedNote : person.remedyNote}</p>
              <button
                type="button"
                className="ctx-fixbtn"
                onClick={() => setFixed((f) => ({ ...f, [person.id]: !f[person.id] }))}
              >
                {isFixed ? "Undo this change" : person.remedy}
              </button>
            </div>

          </div>

        {/* ---------------- the trace, its own column ---------------- */}
        </div>
          <div className="ctx-panel ctx-tracepanel">
            <div className="ctx-phead">
              <span className="ctx-plabel">The trace</span>
              <span className="ctx-pright">5 conditions</span>
            </div>

            <ol className="ctx-rows">
              {verdict.rows.map((r, i) => (
                <li
                  key={r.label}
                  className={`ctx-row is-${r.state}${
                    verdict.decidedBy === r.label ? " is-decider" : ""
                  }`}
                >
                  <span className="ctx-rowstep" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}/05
                  </span>
                  <span className="ctx-rowmark" aria-hidden="true" />
                  <span className="ctx-rowlabel">{r.label}</span>
                  <span className="ctx-rowdetail">{r.detail}</span>
                  {verdict.decidedBy === r.label && (
                    <>
                      {/* The tag is a grid child on its own line, not an
                          overlay. Floated at the row's top-right it sat
                          on top of the detail text, which is the one
                          thing in the row a reader has to be able to
                          read. The brackets stay an overlay — they are
                          hairlines on the row's corners and touch
                          nothing. */}
                      <span className="ctx-focus" aria-hidden="true">
                        <i className="tl" />
                        <i className="tr" />
                        <i className="bl" />
                        <i className="br" />
                      </span>
                      <span className="ctx-focus-tag">Decided here</span>
                    </>
                  )}
                </li>
              ))}
            </ol>

            {/* THE PAYOFF REPLACES THE VERDICT rather than stacking under
                it. Both together overflowed the column, and a reader who
                has just fixed something does not need the plain banner
                telling them it is allowed and then a second panel saying
                the same thing warmly. The verdict survives as the chip. */}
            {justFixed ? (
              <div className="ctx-win" role="status" aria-live="polite">
                <p className="ctx-winchip">Allow</p>
                <p className="ctx-winh">{person.name.split(" ")[0]} is working again.</p>
                <p className="ctx-winp">
                  No policy was edited and no exception was left open. The decision is in the
                  log with the condition that produced it. That is the difference between a rule you
                  can tighten and a rule you end up loosening.
                </p>
                <a data-cta="contextual_policy_trace" className="iz-btn iz-btn-pri" href="/book-a-demo/">
                  See it against your own environment
                </a>
              </div>
            ) : (
              <div className={`ctx-outcome is-${verdict.outcome}`} role="status" aria-live="polite">
                <p className="ctx-outcomename">{OUTCOME_COPY[verdict.outcome]}</p>
                <p className="ctx-outcomereason">{verdict.reason}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
