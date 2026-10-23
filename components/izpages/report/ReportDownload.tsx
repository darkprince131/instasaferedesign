"use client";

import "./report.css";

/* ============================================================
   ReportDownload — the survey report's cover, what is inside, and the
   download. Rendered through SolutionPage as a `node` section on
   /the-state-of-zero-trust-security-2023.

   The PDF is served from the CDN the old site used; the link is the
   same one, so nothing that ranked for it changes. It opens in a new
   tab because it is a document, not a page.
   ============================================================ */

const PDF =
  "https://f2.leadsquaredcdn.com/t/insta/content/common/documents/The%20State%20of%20Zero%20Trust%20Security%202023.pdf";

const INSIDE = [
  "Where enterprises are on the adoption curve, and which use cases they started with",
  "The security concerns behind the move: third-party access and internet-facing exposure",
  "The features buyers rank first: MFA and device binding ahead of everything else",
  "Why the VPN is being replaced: security and latency, in that order",
  "Confidence in outcomes, and how many are running both models while they migrate",
];

export function ReportDownload() {
  return (
    <div className="izrp" id="download">
      <div className="izrp-cover">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/resources/state-of-zero-trust-2023-cover.webp"
          alt="Cover of The State of Zero Trust Security 2023 survey report"
          width={488}
          height={698}
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="izrp-copy">
        <p className="izrp-lab">
          the report <i aria-hidden="true">_</i>
        </p>
        <h3 className="izrp-h3">What is inside.</h3>
        <ul className="izrp-list">
          {INSIDE.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <p className="izrp-meta">PDF · survey of enterprise IT and security leaders · InstaSafe, 2023</p>
        <div className="izrp-actions">
          <a className="iz-btn iz-btn-pri" href={PDF} target="_blank" rel="noreferrer">
            Download the report ↗
          </a>
          <a data-cta="report_download" className="iz-btn iz-btn-ghost" href="/book-a-demo/">
            Talk it through
          </a>
        </div>
      </div>
    </div>
  );
}
