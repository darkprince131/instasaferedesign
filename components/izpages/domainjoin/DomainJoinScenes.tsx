"use client";

import { useRef } from "react";
import { ArrowRight, Buildings, ClockCounterClockwise, Package, ShieldCheck } from "@phosphor-icons/react";

import { useHoverIndex } from "@/components/izpages/pro/useHoverIndex";

/* ============================================================
   DomainJoinScenes — the static furniture for /domain-joining.

   DomainJoinHeroScene is the whole page in one picture: the machine as
   it exists at a home address on the left, the record it acquires in
   the directory on the right, and the brokered path between them as the
   only accent in the frame. It is DELIBERATELY STATIC — the page's
   signature interactive (the First Boot trace) is withheld pending
   engineering confirmation of the step sequence, and even when it
   arrives it belongs at fold two, not in the hero.

   DomainSituations is S3 — three ordinary situations where domain
   governance breaks remotely — on the shared `izug-*` two-column grid
   (izpages/pro/sections.css), the same way AlwaysOnSignals and
   IamProtocols reuse it. Two heading cells plus one copy cell plus
   three situations is six cells: three rows of two, no gap left over.
   That arithmetic is why the section is three situations and not four.

   EVERY LINE HERE IS APPROVED COPY. Nothing in this file states a
   protocol, a port, a step order or a directory type — those all sit
   behind open CONFIRMs in the content brief and are withheld from the
   page entirely. See the placeholder comments in DomainJoinPage.tsx.
   ============================================================ */

/* ---------- the hero: a machine at a home address, and its record ---------- */

type Row = { k: string; v: string; tone?: "ink" | "dim" | "ok" };

/* Left plate — what is true of the laptop before anything happens. The
   last row is the one the whole page turns on and the one the approved
   stat strip repeats: there is no user yet. */
const AT_HOME: Row[] = [
  { k: "Machine", v: "LAP-4471", tone: "ink" },
  { k: "Location", v: "A home address, 2,140 km out", tone: "ink" },
  { k: "Network", v: "Domestic Wi-Fi", tone: "ink" },
  { k: "Corporate network", v: "Never seen it", tone: "dim" },
  { k: "User", v: "Has not logged in yet", tone: "dim" },
];

/* Right plate — the record in the directory. Every row is a Content
   Master s.12 claim and nothing more: joined via the controller, policy
   reaching the remote fleet, the directory itself unexposed. */
const IN_DIRECTORY: Row[] = [
  { k: "Computer object", v: "CN=LAP-4471", tone: "ok" },
  { k: "Joined", v: "Over the tunnel, no office visit", tone: "ok" },
  { k: "Group policy", v: "Applied, same as the office fleet", tone: "ok" },
  { k: "Governed by", v: "Your directory, not ours", tone: "ink" },
  { k: "Public listener", v: "None", tone: "ok" },
];

function Plate({ tag, note, rows }: { tag: string; note: string; rows: Row[] }) {
  return (
    <article className="dj-plate">
      <header className="dj-plate-h">
        <span className="dj-mono">{tag}</span>
        <span className="dj-mono dj-dim">{note}</span>
      </header>
      <div className="dj-plate-rows">
        {rows.map((r) => (
          <div className="dj-plate-row" key={r.k}>
            <span className="dj-mono dj-dim">{r.k}</span>
            <span className={`dj-plate-v${r.tone === "dim" ? " is-dim" : r.tone === "ok" ? " is-ok" : ""}`}>
              {r.v}
            </span>
          </div>
        ))}
      </div>
    </article>
  );
}

export function DomainJoinHeroScene() {
  return (
    <div className="dj-scene" aria-hidden="true">
      <Plate tag="At a home address" note="first boot" rows={AT_HOME} />

      {/* the brokered path — the composition's single orange element,
          because it is the only thing on this page that is new */}
      <div className="dj-link">
        <span className="dj-link-line" />
        <span className="dj-link-lbl dj-mono">Brokered by the controller</span>
        <span className="dj-link-arrow">
          <ArrowRight size={15} weight="bold" />
        </span>
      </div>

      <Plate tag="In your directory" note="dc-01.corp.local" rows={IN_DIRECTORY} />
    </div>
  );
}

/* ---------- the four-item strip under the hero ----------
   The brief's stat strip, verbatim. All four are approved: three are
   Content Master s.12 capabilities and the fourth is the boot-order
   claim the hero already makes. Nothing here is a number, so it is a
   claim strip rather than a figure strip — and there are no index
   numbers on it, per docs/no-index-numbers-rule.md. */

const CLAIMS = [
  { Icon: Package, t: "No office visit", d: "The laptop is joined wherever it was delivered." },
  { Icon: ShieldCheck, t: "No VPN", d: "No concentrator to publish and no subnet to land on." },
  { Icon: Buildings, t: "The controller is never exposed", d: "It stays on the private network, reached through the gateway." },
  { Icon: ClockCounterClockwise, t: "Works before the user logs in", d: "The machine has an identity of its own to present." },
];

export function DomainJoinStrip() {
  return (
    <div className="dj-strip">
      <div className="iz-wrap dj-strip-in">
        {CLAIMS.map((c) => (
          <div className="dj-claim" key={c.t}>
            <c.Icon size={18} weight="regular" aria-hidden="true" />
            <b>{c.t}</b>
            <span>{c.d}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- S3 · three ordinary situations ----------
   The best-written section in the content brief and the only one in it
   with no CONFIRM against it. Copy is the brief's, tightened only where
   a sentence ran past the cell.

   THE COMPONENT MAPPING NOTE. The brief nominates ProblemSolution (00g)
   here. It does not fit: that component takes no props at all, its
   content is a hard-coded VPN-ticket story about granting Sarah access
   to a finance app, and it is already on the homepage. Wiring it here
   would have meant editing a live component to suit one page. The
   `izug-*` grid is the reuse that actually works — same cell language,
   same hover selection, three situations in the three cells that a
   two-column grid leaves after the headings. */

const SITUATIONS = [
  {
    tag: "onboarding",
    name: "The new hire who never comes in",
    body: "A laptop is drop-shipped to a home address and boots for the first time in a living room 2,000 km from the nearest office. Nothing on it has ever seen the corporate network — and the join has to happen before the user has an account to log in with. The usual answers are couriering the machine to IT, walking someone through it on a call, or leaving the device unmanaged.",
  },
  {
    tag: "credentials",
    name: "The password that expires on a Tuesday",
    body: "An AD password expires while the user is at home. Windows shows the change-password prompt at the login screen and cannot reach a domain controller to complete the change. Cached credentials get them onto the machine; they do not get the password changed. In remote-first organisations this generates more helpdesk tickets than almost anything else.",
  },
  {
    tag: "policy drift",
    name: "Group policy that quietly stops applying",
    body: "The device was joined properly, in the office, before everything went remote. It has not seen a domain controller in eleven months. It is still joined — it just is not governed. Policy drifts, configuration decays, and the fleet inventory says everything is fine because the object still exists in AD.",
  },
];

export function DomainSituations() {
  const ref = useRef<HTMLDivElement>(null);
  const { index, canHover } = useHoverIndex(ref, ".izug-cell");

  return (
    <section className="izug dj-sit iz-railed" id="situations" aria-labelledby="dj-sit-h">
      <div className="iz-wrap">
        <div className="izug-grid" ref={ref}>
          <div className="izug-head">
            <h2 id="dj-sit-h">Three ordinary situations.</h2>
          </div>
          <div className="izug-head">
            <h2>No good answer.</h2>
          </div>

          <div className="izug-copy">
            <p>
              <b>In all three the domain is intact and the device is compliant on paper.</b>
              <br />
              The connection between them is what is missing. None of these is an exotic failure — they are the
              ordinary consequence of a procedure that assumed the machine and the directory were on the same
              network, at a time when they usually are not.
            </p>
          </div>

          {SITUATIONS.map((s, i) => (
            <div
              key={s.name}
              className={`izug-cell dj-cell${canHover && index === i ? " is-live" : ""}`}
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
              <span className="dj-cell-tag dj-mono">{s.tag}</span>
              <b className="dj-cell-name">{s.name}</b>
              <span className="dj-cell-body">{s.body}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
