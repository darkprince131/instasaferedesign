"use client";

import { ArrowRight, Check, LockKey, Prohibit, ShieldCheck, Warning } from "@phosphor-icons/react";
import { DotsThree } from "@phosphor-icons/react";

/* ============================================================
   CondAccessScenes — the page's non-interactive artefacts.

   All four are CSS and markup, no canvas and no scroll listeners. The
   one thing on this page that costs anything is the gate, and it sits
   below the fold where the placement rule says a heavy interactive
   belongs. The hero gets a drawing that happens to move, which is a
   different budget entirely.

   NO BORROWED LOGOS FOR THE SUITE. There are no Outlook, SharePoint or
   OneDrive marks in the asset tree and inventing them would be worse
   than naming them, so the suite is rendered typographically. It also
   reads better: the argument is that the LIST does not matter, because
   every name on it inherits one sign-in.

   HeroRedirect is back. It was removed when the glass took the hero
   band and restored when the glass moved down the page into a section
   of its own: the hero needs something beside the copy again, and at
   two folds apart the tiles and the shards are no longer two drawings
   of the same idea competing in one eyeful.
   ============================================================ */

/* ── hero: the redirect, as it actually happens ──────────────── */
export function HeroRedirect() {
  return (
    <div className="ca-redirect" aria-hidden="true">
      <div className="ca-rd-apps">
        {["Outlook", "Teams", "SharePoint", "OneDrive"].map((app, i) => (
          <span key={app} className="ca-rd-app" style={{ "--i": i } as React.CSSProperties}>
            {app}
          </span>
        ))}
      </div>

      <div className="ca-rd-beam">
        <i />
        <ArrowRight size={14} weight="bold" />
      </div>

      <div className="ca-rd-plate">
        <div className="ca-rd-omni">
          <LockKey size={9} weight="fill" />
          login.yourcompany.com
        </div>
        <div className="ca-rd-body">
          <span className="ca-rd-mark" />
          <div className="ca-rd-field" />
          <div className="ca-rd-field short" />
          <ul className="ca-rd-checks">
            {["Managed", "Patched", "Encrypted", "Bound"].map((c, i) => (
              <li key={c} style={{ "--i": i } as React.CSSProperties}>
                <Check size={9} weight="bold" />
                {c}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="ca-rd-beam two">
        <i />
        <ArrowRight size={14} weight="bold" />
      </div>

      <ul className="ca-rd-out">
        <li data-o="allow">
          <ShieldCheck size={12} weight="fill" />
          Signed in
        </li>
        <li data-o="stepup">
          <Warning size={12} weight="fill" />
          One more factor
        </li>
        <li data-o="deny">
          <Prohibit size={12} weight="fill" />
          Refused
        </li>
      </ul>
    </div>
  );
}

/* ── the federation fan: one act, a whole tenant ─────────────── */
const INHERITS = [
  "Outlook",
  "Outlook mobile",
  "Teams",
  "SharePoint",
  "OneDrive",
  "Word",
  "Excel",
  "PowerPoint",
  "Power BI",
  "Planner",
  "Forms",
  "Admin centre",
];

export function FederationFan() {
  return (
    <div className="ca-fan">
      <div className="ca-fan-act">
        <span className="iz-ey">One configuration</span>
        <h3>
          Federate <em>yourcompany.com</em>
        </h3>
        <p>
          Microsoft hands authentication for the domain to your gateway. That is the whole
          integration, and it happens once.
        </p>
      </div>

      <div className="ca-fan-arm" aria-hidden="true">
        <svg viewBox="0 0 120 220" preserveAspectRatio="none">
          <path d="M0 110 C 60 110, 60 10, 120 10" />
          <path d="M0 110 C 60 110, 60 60, 120 60" />
          <path d="M0 110 C 60 110, 60 110, 120 110" />
          <path d="M0 110 C 60 110, 60 160, 120 160" />
          <path d="M0 110 C 60 110, 60 210, 120 210" />
        </svg>
      </div>

      <div className="ca-fan-list">
        <span className="iz-ey dim">Inherits it, with nothing to configure</span>
        <ul>
          {INHERITS.map((n) => (
            <li key={n}>{n}</li>
          ))}
          <li className="ca-fan-more">and the rest of the tenant</li>
        </ul>
      </div>
    </div>
  );
}

/* ── the approval queue: a device waiting for a human ────────── */
export function ApprovalQueue() {
  return (
    <div className="ca-queue" aria-hidden="true">
      <div className="ca-queue-head">
        <span>Pending devices</span>
        <b>3</b>
      </div>
      <ul>
        {[
          { host: "WS-INF-087", who: "Alen Joseph", meta: "Windows 11 26H1 · first seen 09:12", state: "wait" },
          { host: "ANDROID-NV-02", who: "Neha V", meta: "Android 15 · enrolled, container present", state: "wait" },
          { host: "LAPTOP-7HZ8QX", who: "No owner matched", meta: "Windows 11 23H2 · not enrolled", state: "deny" },
        ].map((d) => (
          <li key={d.host} data-state={d.state}>
            <span className="ca-queue-host">{d.host}</span>
            <span className="ca-queue-who">{d.who}</span>
            <span className="ca-queue-meta">{d.meta}</span>
            <span className="ca-queue-act">
              {d.state === "deny" ? (
                <>
                  <Prohibit size={11} weight="bold" />
                  Refused
                </>
              ) : (
                <>
                  <DotsThree size={13} weight="bold" />
                  Approve
                </>
              )}
            </span>
          </li>
        ))}
      </ul>
      <p className="ca-queue-foot">Nothing here enrols itself. Each row is one administrator saying yes.</p>
    </div>
  );
}

/* ── the four outcomes, as a ladder rather than a grid ───────── */
const OUTCOMES = [
  {
    k: "Allow",
    tone: "allow",
    b: "Conditions held. The session opens at full reach and the person notices nothing, which is the state most sign-ins are in most of the time.",
  },
  {
    k: "Step up",
    tone: "stepup",
    b: "The machine is acceptable and the person has not proved they are the one holding it. One additional factor, then through.",
  },
  {
    k: "Restrict",
    tone: "stepup",
    b: "Mail in a browser, no local cache, no file sync. The honest answer for a machine that is adequate without being trusted.",
  },
  {
    k: "Deny",
    tone: "deny",
    b: "A hard condition failed. Nothing below it was evaluated, and the record says which one it was.",
  },
];

export function OutcomeLadder() {
  return (
    <ol className="ca-ladder">
      {OUTCOMES.map((o) => (
        <li key={o.k} data-tone={o.tone}>
          <b>{o.k}</b>
          <p>{o.b}</p>
        </li>
      ))}
    </ol>
  );
}
