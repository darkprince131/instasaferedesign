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

   AlwaysOnHeroScene is the page's two beats side by side, and ONLY the
   left card is Always-On. Left: the tunnel coming up at boot, on the
   device certificate, before anyone signs in — the connectivity
   guarantee. Right: a request refused hours later, INSIDE that same
   still-open tunnel — always-on ≠ always-allowed, and the refusal is
   the Trust Engine's, not the tunnel's. It used to be two requests, one
   allowed and one denied, which read as though Always-On did the
   verifying. It does not. Deliberately STATIC: the signature
   interactive lives at fold 2, per the interaction-placement rule.

   AlwaysOnSignals is the five Trust Engine signals on the shared `izug-*`
   four-grid (izpages/pro/sections.css), reused exactly the way
   IamProtocols reuses it — two heading cells, one copy cell, then the
   subject in the rest. Five signals after those three fills four rows
   of two with no gap left over. The copy cell has to keep attributing
   them to the Trust Engine: they are what gets read INSIDE the tunnel,
   not something Always-On performs.
   ============================================================ */

/* ---------- the hero: the tunnel opens, a request still gets refused ---------- */

type Row = { k: string; v: string; ok: boolean };

const OPENED: Row[] = [
  { k: "Trigger", v: "Device powered on", ok: true },
  { k: "Auth", v: "Device certificate", ok: true },
  { k: "Binding", v: "This machine, approved", ok: true },
  { k: "Posture", v: "25 of 25 checks pass", ok: true },
  { k: "User", v: "Not signed in yet", ok: true },
];

const CLOSED: Row[] = [
  { k: "Identity", v: "sophia@acme.co", ok: true },
  { k: "Device", v: "Reported stolen 4 min ago", ok: false },
  { k: "Posture", v: "25 of 25 checks pass", ok: true },
  { k: "Policy", v: "finance → erp-core", ok: true },
  { k: "Context", v: "New city · 41,200 km/h", ok: false },
];

/* 26 marks: the requests carried by the tunnel across the day, each one
   put to the Trust Engine. 22 are allowed, one is the moment the laptop
   changes hands (the composition's single orange element), and the three
   after it are refused. The tunnel stays up throughout; that is the
   point of the row. */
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
        <span className="ao-mono ao-dim">Tunnel up 09:12 · still up 10:02</span>
        <span className="ao-ticks">
          {TICKS.map((t, i) => (
            <i key={i} className={`ao-tick ${t}`} />
          ))}
        </span>
        <span className="ao-mono ao-dim">every request still checked</span>
      </div>

      <div className="ao-pair">
        <RequestCard
          time="09:12:04"
          n="at boot"
          rows={OPENED}
          verdict="Tunnel open"
          detail="no user action · before login"
        />
        <RequestCard
          time="10:02:14"
          n="request 1,284"
          rows={CLOSED}
          verdict="Denied"
          detail="refused inside the tunnel"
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
    body: "Disk encryption, patch level, antivirus and firewall, re-checked continuously rather than only at login.",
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
            <h2>Read inside the tunnel.</h2>
          </div>

          <div className="izug-copy">
            <p>
              <b>These belong to the Trust Engine, not to the tunnel.</b>
              <br />
              Always-On guarantees the connection is up from boot. What travels through it is decided separately:
              every application request is scored on these five, and when the picture stops adding up the request is
              refused while the tunnel stays exactly where it is.{" "}
              <a href="/platform/trust-engine/" className="ao-ilink">
                How the Trust Engine decides
              </a>
            </p>
          </div>

          {SIGNALS.map((s, i) => (
            <div
              key={s.name}
              className={`izug-cell aos-cell${canHover && index === i ? " is-live" : ""}`}
              tabIndex={0}
              aria-label={`${s.name}: ${s.body}`}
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
      <Fingerprint size={17} weight="regular" />
      The tunnel is up before anyone types a password.
    </p>
  );
}
