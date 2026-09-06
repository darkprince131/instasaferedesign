"use client";

import "./trust.css";

/* ============================================================
   The Trust Center's two built blocks, rendered through SolutionPage
   as `node` sections (data-d.tsx, "/security").

   TrustMarks — the certification and alignment marks, as the real
   marks with a caption each. Same files the footer strip loads from
   /logos/compliance; a typed-out "ISO 27001" is a claim, the mark is
   what a security buyer recognises. Every mark here is one the site
   already asserts elsewhere (footer, About, proof wall) — nothing is
   claimed on this page for the first time.

   Disclosure — the responsible-disclosure block: the SafeHats portal,
   the security-team address, and the three rules of engagement. This
   is the one part of the old /security page, carried over whole.
   ============================================================ */

const MARKS: { file: string; alt: string; label: string; note: string; h: number; mono?: boolean }[] = [
  { file: "iso-27001.webp", alt: "ISO 27001:2013 certified company", label: "ISO 27001:2013", note: "Certified. The certificate is available on request.", h: 64 },
  { file: "aicpa-soc.webp", alt: "AICPA SOC for Service Organizations", label: "SOC 2", note: "Compliant. Report under NDA.", h: 64 },
  { file: "nist.svg", alt: "NIST", label: "NIST SP 800-207", note: "Built to the Zero Trust architecture standard.", h: 22, mono: true },
  { file: "hipaa.webp", alt: "HIPAA", label: "HIPAA", note: "Controls for protected health information.", h: 36 },
  { file: "gdpr.webp", alt: "GDPR ready", label: "GDPR", note: "Ready: data minimisation by architecture.", h: 40 },
  { file: "dsci.png", alt: "DSCI Excellence Awards", label: "DSCI", note: "Data Security Council of India recognition.", h: 56 },
];

export function TrustMarks() {
  return (
    <div className="iztc-marks">
      <p className="iztc-lab">
        marks <i aria-hidden="true">_</i>
      </p>
      <ul className="iztc-marklist">
        {MARKS.map((m) => (
          <li key={m.file} className="iztc-mark" data-mono={m.mono ? "" : undefined}>
            <span className="iztc-mark-art" style={{ ["--h" as string]: `${m.h}px` }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/logos/compliance/${m.file}`} alt={m.alt} loading="lazy" decoding="async" />
            </span>
            <b>{m.label}</b>
            <span>{m.note}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Disclosure() {
  return (
    <div className="iztc-disc" id="disclosure">
      <div className="iztc-disc-copy">
        <p className="iztc-lab">
          responsible disclosure <i aria-hidden="true">_</i>
        </p>
        <h3 className="iztc-h3">Found something? Tell us first.</h3>
        <p>
          Keeping InstaSafe secure is a community effort, and independent researchers are part of it. If you believe you
          have found a security issue in the InstaSafe website, the products or the agents, report it to us privately
          and we will work it with you. Reports that affect many users are recognised through our vulnerability rewards
          program, run on SafeHats.
        </p>
        <ul className="iztc-rules">
          <li>Report privately, through the portal or the address below, before any public disclosure.</li>
          <li>Do not access, alter or exfiltrate data that is not yours, and stop the moment a proof of concept exists.</li>
          <li>Scope, eligibility and rewards are on the SafeHats program page; that page is the policy.</li>
        </ul>
        <div className="iztc-disc-actions">
          <a className="iz-btn iz-btn-pri" href="https://app.safehats.com/instasafe" target="_blank" rel="noreferrer">
            SafeHats portal ↗
          </a>
          <a className="iz-btn iz-btn-ghost" href="mailto:security-team@instasafe.com">
            security-team@instasafe.com
          </a>
        </div>
      </div>
      <div className="iztc-disc-badge">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/resources/safehats-trusted.png" alt="SafeHats trusted program" width={300} height={151} loading="lazy" decoding="async" />
      </div>
    </div>
  );
}
