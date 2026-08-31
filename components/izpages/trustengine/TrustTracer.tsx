"use client";

import { useMemo, useState } from "react";
import {
  ClockCounterClockwise,
  DesktopTower,
  Globe,
  IdentificationCard,
  Waveform,
  type Icon,
} from "@phosphor-icons/react";

import { IzPanel } from "@/components/home2/IzPanel";
import { ALERTING, RESPONSES, THRESHOLD, type Verdict } from "./te.data";

/* ============================================================
   TrustTracer — the signature interactive for /platform/trust-engine.

   WHY IT IS NOT ANOTHER SCENARIO PICKER. IamPolicyLab already holds
   four prepared contexts and swaps between them; the endpoint
   simulator does the same with a session. Picking a prepared answer
   demonstrates that the answer changes. It does not demonstrate that
   the answer is COMPOSED, and composition is the one thing this page
   exists to show — the Content Master's own words are "administrators
   compose conditions rather than choose from presets".

   So the reader sets each of the five input families independently.
   The combinations are theirs, not ours, and the verdict is computed
   from what they picked rather than looked up in a table. That is the
   difference between a demo and a tracer.

   THE FIVE FAMILIES are the deep-dive spec's own list (Vol1 line
   1289): identity, device, location, time, behaviour. Each option
   carries a weight; the weights sum into a risk score; the score is
   compared to one threshold; the band the score lands in selects one
   of the four automatic responses. Alerting accompanies every
   crossing rather than occupying a band, which is the spec's "always
   record".

   WEIGHTS ARE DEMONSTRATION NUMBERS, and the panel says so in its
   own footer. The trigger NAMES are not: every signal this thing can
   raise is one of the five trigger types the Content Master names.

   STATIC FALLBACK: the default state is a full, finished evaluation.
   Nothing is hidden behind an interaction, nothing animates in, and
   with JavaScript unavailable the reader still gets one complete
   worked decision rather than an empty frame.

   DRIVING IT PROGRAMMATICALLY: every option is
   `button.te-opt[data-k="<family>"][data-v="<option>"]`, and the
   result carries `.te-verdict[data-verdict]` plus `.te-meter[data-score]`.
   ============================================================ */

type Kind = "clean" | "trigger" | "policy";

type Option = {
  id: string;
  /** the short label on the control */
  label: string;
  /** how the engine records the reading */
  reading: string;
  weight: number;
  kind: Kind;
  /** the named trigger type this option raises, when it raises one */
  signal?: string;
};

type Family = {
  key: string;
  label: string;
  /** what this family actually reads, per the deep-dive spec */
  reads: string;
  Icon: Icon;
  options: Option[];
};

const FAMILIES: Family[] = [
  {
    key: "identity",
    label: "Identity",
    reads: "directory identity, group, auth strength presented",
    Icon: IdentificationCard,
    options: [
      { id: "clean", label: "Verified", reading: "directory match · MFA satisfied", weight: 0, kind: "clean" },
      {
        id: "stale",
        label: "Stale factor",
        reading: "directory match · MFA older than the profile allows",
        weight: 16,
        kind: "policy",
      },
      {
        id: "failures",
        label: "Failed attempts",
        reading: "4 failures in 10 minutes, then a success",
        weight: 24,
        kind: "trigger",
        signal: "Repeated auth failures",
      },
    ],
  },
  {
    key: "device",
    label: "Device",
    reads: "binding certificate, 25 posture check results",
    Icon: DesktopTower,
    options: [
      { id: "clean", label: "Bound", reading: "certificate matched · posture 25 of 25", weight: 0, kind: "clean" },
      {
        id: "drift",
        label: "Posture drift",
        reading: "passed at sign-in · encryption off since 14:20",
        weight: 26,
        kind: "trigger",
        signal: "Posture drift",
      },
      {
        id: "new",
        label: "Unseen device",
        reading: "no binding record for this hardware",
        weight: 30,
        kind: "trigger",
        signal: "New-device patterns",
      },
    ],
  },
  {
    key: "location",
    label: "Location",
    reads: "IP, geolocation against policy and against history",
    Icon: Globe,
    options: [
      { id: "clean", label: "In policy", reading: "IN · inside the allowed geography", weight: 0, kind: "clean" },
      {
        id: "outside",
        label: "Outside geo",
        reading: "SG · outside the allowed geography",
        weight: 20,
        kind: "policy",
      },
      {
        id: "travel",
        label: "Impossible travel",
        reading: "SG · 41 minutes after an IN login",
        weight: 38,
        kind: "trigger",
        signal: "Impossible travel",
      },
    ],
  },
  {
    key: "time",
    label: "Time",
    reads: "window compliance, and this person's historical pattern",
    Icon: ClockCounterClockwise,
    options: [
      { id: "clean", label: "In window", reading: "14:02 IST · inside the policy window", weight: 0, kind: "clean" },
      {
        id: "odd",
        label: "Unusual hours",
        reading: "03:20 IST · outside this person's pattern",
        weight: 18,
        kind: "trigger",
        signal: "Unusual-hours access",
      },
    ],
  },
  {
    key: "behaviour",
    label: "Behaviour",
    reads: "deviation score against this person's own baseline",
    Icon: Waveform,
    options: [
      { id: "clean", label: "On baseline", reading: "matches the established pattern", weight: 4, kind: "clean" },
      {
        id: "off",
        label: "Off baseline",
        reading: "sequence and volume both off pattern",
        weight: 24,
        kind: "trigger",
        signal: "Further anomaly classes",
      },
    ],
  },
];

const DEFAULTS = Object.fromEntries(FAMILIES.map((f) => [f.key, "clean"]));

/* tone is derived from the weight rather than stored twice: a reading
   worth nothing is clean, a reading worth a third of the threshold or
   more is a hit, and everything between is a caution */
const toneOf = (w: number) => (w === 0 || w <= 4 ? "ok" : w >= 26 ? "no" : "warn");

export function TrustTracer() {
  const [picked, setPicked] = useState<Record<string, string>>(DEFAULTS);

  const { score, rows, signals, response, verdict } = useMemo(() => {
    const rows = FAMILIES.map((f) => {
      const o = f.options.find((x) => x.id === picked[f.key]) ?? f.options[0];
      return { f, o };
    });
    const raw = rows.reduce((n, r) => n + r.o.weight, 0);
    const score = Math.min(100, raw);
    const signals = rows.filter((r) => r.o.kind !== "clean");
    const response = RESPONSES.find((r) => score >= r.band[0] && score <= r.band[1]);
    const verdict: Verdict = response ? response.id : "allow";
    return { score, rows, signals, response, verdict };
  }, [picked]);

  const crossed = score >= THRESHOLD;

  return (
    <div className="te-trace">
      {/* ---------------- LEFT: compose the request ---------------- */}
      <div className="te-trace-in">
        <p className="te-mono te-dim te-trace-kick">
          set the five inputs<i aria-hidden="true">_</i>
        </p>

        {FAMILIES.map((f) => {
          const active = picked[f.key];
          return (
            <div className="te-fam" key={f.key}>
              <div className="te-fam-h">
                <span className="te-fam-ic" aria-hidden="true">
                  <f.Icon size={15} weight="regular" />
                </span>
                <b>{f.label}</b>
                <i>{f.reads}</i>
              </div>
              <div className="te-opts" role="group" aria-label={`${f.label} condition`}>
                {f.options.map((o) => (
                  <button
                    key={o.id}
                    type="button"
                    className={`te-opt${active === o.id ? " on" : ""}`}
                    data-k={f.key}
                    data-v={o.id}
                    aria-pressed={active === o.id}
                    onClick={() => setPicked((p) => ({ ...p, [f.key]: o.id }))}
                  >
                    {o.label}
                  </button>
                ))}
              </div>
            </div>
          );
        })}

        <button
          type="button"
          className="te-reset"
          data-k="reset"
          data-v="reset"
          onClick={() => setPicked(DEFAULTS)}
        >
          Reset every input
        </button>
      </div>

      {/* ---------------- RIGHT: what the engine returns ---------------- */}
      <div className="te-trace-out">
        <IzPanel
          title="policy.evaluate"
          type="session"
          footerLeft="one verdict"
          footerRight="demo weights"
        >
          <div className="te-out">
            <dl className="te-reads">
              {rows.map(({ f, o }) => (
                <div className={`te-read is-${toneOf(o.weight)}`} key={f.key}>
                  <dt>{f.key}</dt>
                  <dd>{o.reading}</dd>
                </div>
              ))}
            </dl>

            <div className="te-sig">
              <p className="te-mono te-dim">
                signals raised<i aria-hidden="true">_</i>
              </p>
              {signals.length === 0 ? (
                <p className="te-sig-none">Nothing above baseline. The score stays where it started.</p>
              ) : (
                <ul className="te-sig-list">
                  {signals.map(({ f, o }) => (
                    <li key={f.key} className={o.kind === "trigger" ? "is-trigger" : "is-policy"}>
                      <span className="te-sig-n">{o.signal ?? `${f.label} condition not met`}</span>
                      <span className="te-sig-k">{o.kind === "trigger" ? "trigger type" : "policy condition"}</span>
                      <span className="te-sig-w">+{o.weight}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* the meter. --te-score drives the fill; the threshold tick
                is positioned from THRESHOLD so the two can never drift
                apart in the way a hardcoded percentage would. */}
            <div
              className={`te-meter${crossed ? " is-over" : ""}${score >= 80 ? " is-high" : ""}`}
              data-score={score}
              style={{ ["--te-score" as string]: score, ["--te-thr" as string]: THRESHOLD }}
            >
              <div className="te-meter-h">
                <span className="te-mono te-dim">risk score</span>
                <b>
                  {score}
                  <i>/100</i>
                </b>
              </div>
              <div className="te-bar" role="img" aria-label={`Risk score ${score} of 100, threshold ${THRESHOLD}`}>
                <span className="te-bar-fill" />
                <span className="te-bar-thr" />
              </div>
              <div className="te-meter-f">
                <span className="te-mono te-dim">threshold {THRESHOLD}</span>
                <span className="te-mono te-dim">{crossed ? "crossed" : "not crossed"}</span>
              </div>
            </div>

            {/* AA NOTE: the verdict word sits at full --tx and the
                semantic colour lives on the rule and the icon only.
                Accent text on its own tint measures 2.80:1 and the
                allow green on its tint 3.86:1 — both under the 4.5:1
                this size needs. Same finding as trustengine.css. */}
            <div className={`te-verdict is-${verdict}`} data-verdict={verdict}>
              <span className="te-verdict-h">
                <b>{response ? response.name.toUpperCase() : "ALLOW"}</b>
                <span className="te-mono te-dim">{response ? `${response.band[0]} to ${response.band[1]}` : `below ${THRESHOLD}`}</span>
              </span>
              <p>
                {response
                  ? response.does
                  : "Under the threshold, so no automatic response fires. The session opens with the entitlements the policy already grants."}
              </p>
              {crossed && (
                <p className="te-verdict-alert">
                  <ALERTING.Icon size={14} weight="regular" aria-hidden="true" />
                  Alerting runs alongside it. Every crossing reaches the security team with the inputs that caused it.
                </p>
              )}
            </div>

            <p className="te-logline te-mono">
              <span className="te-dim">logged</span> one of 202 event types, with all five readings attached
            </p>
          </div>
        </IzPanel>
      </div>
    </div>
  );
}
