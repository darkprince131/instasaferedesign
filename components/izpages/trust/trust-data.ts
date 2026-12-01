/* ============================================================
   trust-data.ts — everything the Trust Center states, as data.

   THE FORMAT IS THE POINT. A trust centre is read by someone with a
   questionnaire open beside it, scanning for a line they can tick.
   So every control is ONE LINE, present tense, no argument: "MFA on
   internal systems", not a paragraph explaining why MFA matters. The
   prose version of this page was the thing to fix.

   [BRACKETS ARE UNANSWERED QUESTIONS, not soft claims. Each one has
   an owner in section 5 of the content brief — compliance, legal,
   security or infrastructure. The page renders them visibly on
   purpose so nothing ships half-known; this body is not wired to the
   live /security route until they are filled.

   NOTHING HERE IS A FIRST-TIME CLAIM. Every mark and control is one
   the site already asserts (footer, About, proof wall, the live
   /security body) or is bracketed. ISO 9001 and Safe to Host are in
   the content brief and are claimed nowhere on this site, so they
   sit in DOCS_HELD, unrendered.
   ============================================================ */

export const SECURITY_MAILBOX = "security-team@instasafe.com";

/** A prefilled request, so a reader never has to compose one. At
    go-live this is replaced by the Zoho web form; the mailbox stays
    as the fallback underneath it. */
export function requestHref(subject: string) {
  return `mailto:${SECURITY_MAILBOX}?subject=${encodeURIComponent(`Trust Center request: ${subject}`)}`;
}

/* ---------------- compliance marks ---------------- */

export type Mark = {
  /** file in /public/logos/compliance, or null for a drawn wordmark */
  file: string | null;
  alt: string;
  label: string;
  /** what kind of thing this is — never a claim */
  kind: string;
  /** mark height in px: the files are not one size */
  h: number;
  /** a black-ink wordmark that needs inverting on the dark surface */
  mono?: boolean;
  /** "held" renders no tick: we assert it nowhere else */
  state: "certified" | "aligned" | "recognised";
};

export const MARKS: Mark[] = [
  {
    file: "iso-27001.webp",
    alt: "ISO/IEC 27001 certified information security management system",
    label: "ISO/IEC 27001",
    kind: "Certified",
    h: 62,
    state: "certified",
  },
  {
    file: "aicpa-soc.webp",
    alt: "AICPA SOC for Service Organizations",
    label: "AICPA SOC",
    kind: "Report under NDA",
    h: 62,
    state: "certified",
  },
  {
    file: "nist.svg",
    alt: "NIST",
    label: "NIST SP 800-207",
    kind: "Built to the standard",
    h: 24,
    mono: true,
    state: "aligned",
  },
  { file: "hipaa.webp", alt: "HIPAA", label: "HIPAA", kind: "Controls aligned", h: 36, state: "aligned" },
  { file: "gdpr.webp", alt: "GDPR ready", label: "GDPR", kind: "Controls aligned", h: 40, state: "aligned" },
  {
    file: "dsci.png",
    alt: "DSCI Excellence Awards",
    label: "DSCI",
    kind: "Industry recognition",
    h: 52,
    state: "recognised",
  },
];

/* ---------------- controls ----------------
   Six groups, the shape a security questionnaire already uses, with
   our own architecture group added because it is the only one of the
   six a reviewer cannot get from any other vendor. */

export type ControlGroup = { id: string; title: string; items: string[] };

export const CONTROLS: ControlGroup[] = [
  {
    id: "product",
    title: "Product security",
    items: [
      "Secure development lifecycle, OWASP-aligned",
      "Code review on every change",
      "Dependency scanning in the pipeline",
      "Penetration testing by [independent auditors], at least [annually]",
      "Vulnerability assessment before release",
      "Change management procedures enforced",
    ],
  },
  {
    id: "access",
    title: "Access management",
    items: [
      "Least privilege by default",
      "MFA on internal systems",
      "User access reviews [every quarter]",
      "Leavers reconciled against granted access",
      "Password policy enforced",
      "Privileged access logged and reviewed",
    ],
  },
  {
    id: "datasec",
    title: "Data security",
    items: [
      "Encryption in transit, TLS [1.2 or higher]",
      "Encryption at rest, [AES-256]",
      "Customer data logically separated per tenant",
      "Encrypted backups, restore-tested [quarterly]",
      "Deletion on request or at contract end",
      "Hosted in [region / provider]; on-premise available",
    ],
  },
  {
    id: "architecture",
    title: "Architecture controls",
    items: [
      "Control plane and data plane are separate systems",
      "Gateway drops every packet it was not told to expect",
      "Single-packet authorisation before a session opens",
      "Access scoped to one application, never the network",
      "Device certificate binds the account to approved hardware",
      "25 device checks before a tunnel opens",
      "202 event types written to the record",
      "Application traffic never transits InstaSafe",
    ],
  },
  {
    id: "organisation",
    title: "Organisation security",
    items: [
      "Background verification [where permitted by law]",
      "Security awareness training at onboarding and yearly",
      "Confidentiality agreements for staff and contractors",
      "Vendor risk assessed before onboarding",
      "Risk assessment and treatment established",
      "Asset management maintained",
    ],
  },
  {
    id: "continuity",
    title: "Continuity and response",
    items: [
      "[24/7] logging and alerting",
      "Documented incident response plan",
      "Named owner per severity",
      "BCP and DR plans tested, not filed",
      "RTO [X hours], RPO [X hours]",
      "Customer notification within [X hours]",
    ],
  },
];

/* ---------------- documents ---------------- */

export type TrustDoc = {
  id: string;
  title: string;
  /** what kind of document — the mono kicker */
  kind: string;
  /** the cover plate to draw; keys are DocPlate's own */
  plate: "Compliance" | "Whitepapers" | "Overview";
  /** gated documents show the lock and go out under NDA */
  nda: boolean;
  /** at most three, and only fields a reviewer needs to READ */
  meta: [string, string][];
  /** ISO 8601. Anything unparseable keeps the pill at "on request". */
  validUntil?: string;
  /** a public document links out instead of being requested */
  href?: string;
  cta: string;
};

export const DOCS: TrustDoc[] = [
  {
    id: "iso27001",
    title: "ISO/IEC 27001 certificate",
    kind: "Certificate",
    plate: "Compliance",
    nda: false,
    meta: [
      ["Certifying body", "[name]"],
      ["Edition", "[CONFIRM: 27001:2013 or 27001:2022]"],
      ["Scope", "[e.g. design, development, hosting and support of Zero Trust access products]"],
    ],
    validUntil: "[date]",
    cta: "Request the certificate",
  },
  {
    id: "soc",
    title: "AICPA SOC report",
    kind: "Audit report",
    plate: "Compliance",
    nda: true,
    meta: [
      ["Report type", "[SOC 2 Type I / Type II]"],
      ["Period covered", "[start to end]"],
      ["Auditor", "[name]"],
    ],
    cta: "Request under NDA",
  },
  {
    id: "pentest",
    title: "Penetration test summary",
    kind: "Summary",
    plate: "Whitepapers",
    nda: true,
    meta: [
      ["Tested by", "[independent auditor]"],
      ["Frequency", "[at least annually]"],
      ["Last test", "[date]"],
    ],
    cta: "Request under NDA",
  },
  {
    id: "dpa",
    title: "Data Processing Agreement",
    kind: "Agreement",
    plate: "Overview",
    nda: false,
    meta: [
      ["Signed", "Per customer"],
      ["Covers", "Roles, instructions, sub-processors, assistance"],
    ],
    cta: "Request the DPA",
  },
  {
    id: "questionnaire",
    title: "Completed security questionnaire",
    kind: "Questionnaire",
    plate: "Overview",
    nda: false,
    meta: [
      ["Format", "Yours, or our standard pack"],
      ["Turnaround", "[X business days]"],
    ],
    cta: "Send us yours",
  },
  {
    id: "architecture",
    title: "Zero Trust architecture overview",
    kind: "Architecture",
    plate: "Whitepapers",
    nda: false,
    meta: [
      ["Standard", "NIST SP 800-207, CSA SDP alignment"],
      ["Access", "Public, no gate"],
    ],
    href: "/why-instasafe-zero-trust/",
    cta: "Read it now",
  },
];

/* NOT RENDERED. Both are in the content brief; neither is claimed
   anywhere on this site today, and a trust centre is the last place to
   make a first-time claim. Move an entry into DOCS only once the
   certificate has been sighted and its bracketed fields are filled. */
export const DOCS_HELD: TrustDoc[] = [
  {
    id: "iso9001",
    title: "ISO 9001 certificate",
    kind: "Certificate",
    plate: "Overview",
    nda: false,
    meta: [
      ["Certifying body", "[name]"],
      ["Scope", "[scope]"],
      ["Note", "A quality standard, never described as a security certification"],
    ],
    validUntil: "[date]",
    cta: "Request the certificate",
  },
  {
    id: "safetohost",
    title: "Safe to Host clearance letter",
    kind: "Clearance",
    plate: "Compliance",
    nda: false,
    meta: [
      ["Auditor", "[CERT-In empanelled auditor]"],
      ["Application", "[exact URL or app name]"],
      ["Note", "Covers the audited application and audit period only"],
    ],
    validUntil: "[date]",
    cta: "Request the clearance letter",
  },
];

/* ---------------- frameworks ---------------- */

export type Framework = { name: string; evidence: string };

export const FRAMEWORKS: Framework[] = [
  {
    name: "DPDP Act, 2023 (India)",
    evidence: "Access minimisation and purpose-scoped access as policy objects; application data stays on your own paths.",
  },
  {
    name: "RBI / SEBI / IRDAI",
    evidence: "Access control, MFA, vendor-access oversight and audit trails; session recording answers the outsourcing-oversight clauses.",
  },
  { name: "PCI DSS", evidence: "MFA, least privilege and access logging for the systems adjacent to cardholder data." },
  { name: "HIPAA / GDPR", evidence: "Access minimisation, plus an accounting of who reached what and when." },
  {
    name: "ISO 27001 / SOX",
    evidence: "Access-control and logging clauses evidenced from the console rather than reconstructed for the auditor.",
  },
  { name: "NIST SP 800-207", evidence: "The architecture itself, with CSA SDP alignment alongside it." },
  {
    name: "CERT-In",
    evidence: "Log retention and incident-reporting expectations met from the same event store the platform already keeps.",
  },
];

export const FRAMEWORK_NOTE =
  "Framework mappings are engineering statements, not legal advice. Your auditor decides what satisfies a clause; the platform's job is to make the evidence exportable.";

/* ---------------- legal and sub-processors ---------------- */

export type LegalLink = { label: string; text: string; href?: string };

export const LEGAL: LegalLink[] = [
  { label: "Privacy Policy", text: "What we collect, why, how long we keep it and who processes it.", href: "/privacy-policy/" },
  { label: "Terms", text: "The terms the service is provided under.", href: "/terms-and-conditions/" },
  {
    label: "Data Processing Agreement",
    text: "Signed per customer. Request it from the documents tab.",
  },
  {
    label: "Cookies and consent",
    text: "Analytics and marketing tags load only after consent, per DPDP. [CONFIRM: no standalone cookie policy page exists yet.]",
  },
];

export const SUBPROCESSOR_NOTE =
  "[CONFIRM WITH LEGAL AND PROCUREMENT. No sub-processor list is published today. Either supply the list, or this panel states that it is provided with the Data Processing Agreement.]";

/* ---------------- FAQ ---------------- */

export type Faq = { q: string; a: string };

export const FAQ: Faq[] = [
  {
    q: "Can we see the certificates?",
    a: "Yes. The ISO/IEC 27001 certificate, the audit report and the architecture documentation go to customers and evaluators, the audit report under NDA. Request them from the documents tab.",
  },
  {
    q: "Does any of our traffic pass through InstaSafe?",
    a: "No. The control plane decides and the data plane carries: application traffic goes from the device to the application through your own gateway. You can verify it with a packet capture on your own network.",
  },
  {
    q: "What do you store about our sessions, and for how long?",
    a: "[PRODUCT TEAM TO CONFIRM. State which access metadata is retained — who, which device, which application, which decision, when — that application payloads are not, where the record is held, and how long it is kept.]",
  },
  {
    q: "Where is our data hosted?",
    a: "In [region / provider]. On-premise deployment is available for estates with strict residency requirements, and in that case the whole platform runs inside your boundary.",
  },
  {
    q: "Do you share data with third parties?",
    a: "Only with contracted sub-processors. [CONFIRM: the list is provided with the Data Processing Agreement; no public list exists yet.]",
  },
  {
    q: "How would we be told about an incident?",
    a: "Affected customers are notified without undue delay, and within [X hours] where a contract or the law sets a window. CERT-In's reporting expectations are met from the same event store the platform already keeps.",
  },
  {
    q: "Do you run penetration tests?",
    a: "Yes, by [independent auditors] at least [annually]. Summaries are available under NDA. Detailed findings are not shared with anyone, because a findings list is a map.",
  },
  {
    q: "Who at InstaSafe can access our data?",
    a: "Only authorised staff, on a least-privilege basis, with that access logged and reviewed. Application traffic is not ours to access at all: it never transits our machines.",
  },
  {
    q: "How do you handle a vulnerability report?",
    a: "Privately, through the SafeHats program or security-team@instasafe.com. We acknowledge, triage, fix and credit. Reports that affect many users are recognised through the vulnerability rewards program.",
  },
  {
    q: "Which standards is the product built to?",
    a: "NIST SP 800-207, the Zero Trust architecture standard, with CSA Software-Defined Perimeter alignment: a policy decision point, enforcement points and continuous evaluation.",
  },
];

/* ---------------- the stamp ---------------- */

export const PAGE_UPDATED = "[date — set this on publish]";
export const SECURITY_OWNER = "[Name, role]";
