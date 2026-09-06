"use client";

import { Cmp01 } from "./scenes/Cmp01";

/* ============================================================
   ComplianceScenes — the use cases on /solutions/compliance.

   VpnScenes' shell. One case, because the page's other material is
   framework mapping — DPDP, RBI, PCI DSS, ISO 27001 — and a mapping
   table is a table, not a scene. What a scene can carry is the sentence
   underneath all of them: the evidence exists before the auditor asks.

   NO FRAMEWORK IS NAMED HERE. Those claims are under legal review on
   this page, and a scene that put an acronym on a tick would be making
   one in a place nobody thought to check.
   ============================================================ */

const CASES = [
  {
    id: "audit-evidence",
    kicker: "Audit evidence",
    h: "The control is the evidence",
    p: "Every access-related audit question is a variant of five: who can reach what, how do you know they are who they claim, what could they do once in, how would you know if something went wrong, and prove it. Perimeter architectures answer with diagrams and assurances. Entitlements, authentication strength and session controls are configuration objects here, and what happens to them is already logged — so audit preparation becomes an export rather than archaeology.",
    Scene: Cmp01,
  },
];

export function ComplianceScenes() {
  return (
    <section className="uc-section iz-railed" id="use-cases">
      <div className="iz-wrap">
        <div className="uc-section-head">
          <span className="uc-kicker">Use cases</span>
          <h2 className="uc-h2">
            Answer the audit <em>from the record.</em>
          </h2>
        </div>
        {CASES.map((c) => (
          <div className="uc-case" key={c.id} id={c.id}>
            <div className="uc-case-copy">
              <span className="uc-kicker">{c.kicker}</span>
              <h3>{c.h}</h3>
              <p>{c.p}</p>
            </div>
            <c.Scene />
          </div>
        ))}
      </div>
    </section>
  );
}
