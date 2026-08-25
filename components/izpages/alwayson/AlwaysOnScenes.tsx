"use client";

import { useRef } from "react";
import {
  ArrowsClockwise,
  Brain,
  CheckCircle,
  Clock,
  Fingerprint,
  MapPin,
  WarningCircle,
  WifiHigh,
  type Icon,
} from "@phosphor-icons/react";
import { useHoverIndex } from "@/components/izpages/pro/useHoverIndex";

/* ============================================================
   AlwaysOnScenes — the static furniture for /zero-trust-features/always-on.

   AlwaysOnHeroScene is ONE session shown at two moments: the request
   that opened it and the request that closed it. Same user, same
   credential, same laptop — and two different answers, because the
   answer is recomputed rather than remembered. That is the whole page
   in one picture, and it is deliberately STATIC: the signature
   interactive lives at fold 2, per the interaction-placement rule.

   AlwaysOnSignals is the five continuous checks on the shared `izug-*`
   four-grid (izpages/pro/sections.css), reused exactly the way
   IamProtocols reuses it — two heading cells, one copy cell, then the
   subject in the rest. Five signals after those three fills four rows
   of two with no gap left over. A signal gets a CELL rather than a
   heading and a paragraph, because five names in a prose stack is a
   list nobody counts.
   ============================================================ */

/* ---------- the hero: one session, two verdicts ---------- */

type Row = { k: string; v: string; ok: boolean };

const OPENED: Row[] = [
  { k: "Identity", v: "sophia@acme.co", ok: true },
  { k: "Device", v: "Bound · certificate valid", ok: true },
  { k: "Posture", v: "25 of 25 checks pass", ok: true },
  { k: "Policy", v: "finance → erp-core", ok: true },
  { k: "Context", v: "Pune, IN · known network", ok: true },
];

const CLOSED: Row[] = [
  { k: "Identity", v: "sophia@acme.co", ok: true },
  { k: "Device", v: "Reported stolen 4 min ago", ok: false },
  { k: "Posture", v: "25 of 25 checks pass", ok: true },
  { k: "Policy", v: "finance → erp-core", ok: true },
  { k: "Context", v: "New city · 41,200 km/h", ok: false },
];

/* 26 marks: the session's re-checks. 22 pass, one is the moment the
   laptop changes hands (the composition's single orange element), and
   the three after it are refusals. */
const TICKS = Array.from({ length: 26 }, (_, i) =>
  i === 22 ? "now" : i > 22 ? "no" : "ok"
);

function RequestCard({
  time,
  n,
  rows,
  verdict,
  detail,
  bad,
}: {
  time: string;
  n: string;
  rows: Row[];
  verdict: string;
  detail: string;
  bad?: boolean;
}) {
  return (
    <article className={`ao-req${bad ? " is-no" : ""}`}>
      <header className="ao-req-h">
        <span className="ao-mono">{time}</span>
        <span className="ao-mono ao-dim">{n}</span>
      </header>
      <div className="ao-req-rows">
        {rows.map((r) => (
          <div className="ao-req-row" key={r.k}>
            <span className="ao-mono ao-dim">{r.k}</span>
            <span className="ao-req-v">{r.v}</span>
            <span className={r.ok ? "ao-mark ok" : "ao-mark no"}>
              {r.ok ? <CheckCircle size={14} weight="fill" /> : <WarningCircle size={14} weight="fill" />}
            </span>
          </div>
        ))}
      </div>
      <footer className="ao-req-f">
        <span className="ao-req-verdict">{verdict}</span>
        <span className="ao-mono ao-dim">{detail}</span>
      </footer>
    </article>
  );
}

export function AlwaysOnHeroScene() {
  return (
    <div className="ao-scene" aria-hidden="true">
      <div className="ao-ribbon">
        <span className="ao-mono ao-dim">One session · 09:41 → 10:02</span>
        <span className="ao-ticks">
          {TICKS.map((t, i) => (
            <i key={i} className={`ao-tick ${t}`} />
          ))}
        </span>
        <span className="ao-mono ao-dim">re-decided every request</span>
      </div>

      <div className="ao-pair">
        <RequestCard
          time="09:41:12"
          n="request 1"
          rows={OPENED}
          verdict="Allowed"
          detail="tunnel open · 8 ms"
        />
        <RequestCard
          time="10:02:14"
          n="request 1,284"
          rows={CLOSED}
          verdict="Denied"
          detail="session closed mid-request"
          bad
        />
      </div>
    </div>
  );
}

/* ---------- the five signals ---------- */

type Signal = { name: string; tag: string; body: string; Icon: Icon };

const SIGNALS: Signal[] = [
  {
    name: "Device health",
    tag: "endpoint",
    Icon: ArrowsClockwise,
    body: "Disk encryption, patch level, antivirus and firewall — re-checked continuously, not just at login.",
  },
  {
    name: "Location & geo-velocity",
    tag: "geography",
    Icon: MapPin,
    body: "Where the session is, and whether it just crossed a continent in the time it takes to refill a coffee.",
  },
  {
    name: "Behaviour",
    tag: "pattern",
    Icon: Brain,
    body: "How this person normally moves and works. A sudden break in that pattern raises the score.",
  },
  {
    name: "Network & posture",
    tag: "network",
    Icon: WifiHigh,
    body: "Trusted network or hostile one, and whether the machine still meets the policy it was let in under.",
  },
  {
    name: "Session age & idle",
    tag: "time",
    Icon: Clock,
    body: "Long-lived and idle sessions are re-verified or quietly retired before they turn into someone's way in.",
  },
];

export function AlwaysOnSignals() {
  const ref = useRef<HTMLDivElement>(null);
  const { index, canHover } = useHoverIndex(ref, ".izug-cell");

  return (
    <section className="izug aos iz-railed" id="signals" aria-labelledby="aos-h">
      <div className="iz-wrap">
        <div className="izug-grid" ref={ref}>
          <div className="izug-head">
            <h2 id="aos-h">Five signals.</h2>
          </div>
          <div className="izug-head">
            <h2>Scored every request.</h2>
          </div>

          <div className="izug-copy">
            <p>
              <b>None of these is a one-time check.</b>
              <br />
              Each signal is measured live on every request and folded into a single score. When the picture stops
              adding up, access stops with it — whatever device the request came from, and however long ago the
              password was typed.
            </p>
          </div>

          {SIGNALS.map((s, i) => (
            <div
              key={s.name}
              className={`izug-cell aos-cell${canHover && index === i ? " is-live" : ""}`}
              tabIndex={0}
              aria-label={`${s.name} — ${s.body}`}
            >
              <span className="izug-field iz-gridfield" aria-hidden="true" />
              <span className="izug-sel" aria-hidden="true">
                <i className="izug-h izug-h--tl" />
                <i className="izug-h izug-h--tr" />
                <i className="izug-h izug-h--bl" />
                <i className="izug-h izug-h--br" />
              </span>
              <span className="aos-top">
                <s.Icon size={20} weight="regular" aria-hidden="true" />
                <span className="aos-tag">{s.tag}</span>
              </span>
              <b className="aos-name">{s.name}</b>
              <span className="aos-body">{s.body}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- the one-line claim under the hero ---------- */

export function AlwaysOnKicker() {
  return (
    <p className="ao-kicker iz-wrap">
      <Fingerprint size={17} weight="regular" />A lock that checks once is a lock left open.
    </p>
  );
}
