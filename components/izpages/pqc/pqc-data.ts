/* ============================================================
   pqc-data.ts — everything /harvest-now-decrypt-later-protection asserts.

   The page body holds no facts of its own. Dates, algorithm names,
   standard numbers and product claims all live here so that one file
   can be checked against a primary source without reading JSX.

   THREE RULES THIS FILE ENFORCES.

   1. NOTHING CLAIMS A BREAK THAT HAS NOT HAPPENED. In the first week
      of December 2026 two accounts of the same events went round: a
      measured one (an AI-assisted paper described a theoretical attack
      on lattice problems; NIST, CISA and the NSA's own joint statement
      said it is not an immediate or widespread threat; the standards
      stand) and a louder one (AI "structurally broke" ECC P-256).
      This page runs the measured one. A security reviewer checks the
      scary sentence first, and a page that over-claims loses them on
      that sentence rather than on its product.

   2. PRODUCT CLAIMS WERE GATED, AND ARE NOW CLEARED. User confirmed
      on 19 Dec 2026 that the posture below is ours, so `cleared` is
      true and the spec block renders — as does the stamp on the
      homepage hero, which reads the same flag.

      `confirmedAgainst` is still empty and the "Confirmed against …"
      line is suppressed while it is. Fill it in with the gateway and
      client build the posture was checked against; a named build is
      what turns this from a claim into something a security reviewer
      can hold us to.

   4. THE UNDERLYING PROTOCOL IS NOT NAMED. User call, 2026-12-17: we
      do not publish what the tunnel is built on. Everything this page
      claims about crypto agility is true of the transport as a
      property of the transport, and saying it that way costs the
      argument nothing. Do not reintroduce the name in copy, in a spec
      row, or in a sample log line.

   3. UNATTRIBUTED ROWS DO NOT RENDER. `MANDATES` carries only rows
      traceable to a published document. `MANDATES_UNSOURCED` holds the
      national timelines that came in from a vendor webinar summary and
      have not been checked against the issuing authority. Move a row
      up when, and only when, you have the document.
   ============================================================ */

/* ---------------- the algorithms ---------------- */

export type Algo = {
  /** the standard's own name for it */
  name: string;
  /** what the competition called it, which is still what people say */
  was: string;
  fips: string;
  job: string;
  note: string;
};

/** NIST's first post-quantum standards, published August 2024. */
export const ALGOS: Algo[] = [
  {
    name: "ML-KEM",
    was: "Kyber",
    fips: "FIPS 203",
    job: "Key exchange",
    note: "Agrees the session key. This is the part to upgrade first, because a captured handshake is what a future machine would open.",
  },
  {
    name: "ML-DSA",
    was: "Dilithium",
    fips: "FIPS 204",
    job: "Signatures",
    note: "Signs certificates, software and documents. Forging one needs the machine today, so signatures are the second job, not the first.",
  },
  {
    name: "SLH-DSA",
    was: "SPHINCS+",
    fips: "FIPS 205",
    job: "Signatures, hash-based",
    note: "The same job on different mathematics, so a weakness found in one family does not take both. Kept as the backup rather than the default.",
  },
];

/* ---------------- what the quantum machine does and does not touch ---------------- */

export type Exposure = {
  subject: string;
  verdict: "breaks" | "halves" | "holds";
  detail: string;
};

/** Shor's algorithm against public-key maths, Grover's against
 *  symmetric. The split is the whole reason key exchange goes first
 *  and the payload cipher does not change at all. */
export const EXPOSURE: Exposure[] = [
  {
    subject: "RSA",
    verdict: "breaks",
    detail: "Shor's algorithm factors the product of two primes, which is the whole of RSA's difficulty.",
  },
  {
    subject: "Elliptic curve (ECDH, ECDSA, X25519, P-256)",
    verdict: "breaks",
    detail: "The same algorithm solves discrete logarithms, so curve key exchange and curve signatures go together.",
  },
  {
    subject: "AES-256",
    verdict: "holds",
    detail: "Grover's algorithm roughly halves a symmetric key's strength, and half of 256 bits is still out of reach. The cipher carrying your traffic does not need replacing.",
  },
  {
    subject: "SHA-256, SHA-384",
    verdict: "holds",
    detail: "Hashes lose strength the same way and the same margin covers them. The standards keep using them.",
  },
];

/* ---------------- the dates ---------------- */

export type Mandate = {
  who: string;
  doc: string;
  dates: string;
  scope: string;
};

/** Rows traceable to a published document. */
export const MANDATES: Mandate[] = [
  {
    who: "United States, civilian",
    doc: "NIST IR 8547",
    dates: "Deprecated after 2030, disallowed after 2035",
    scope:
      "Covers RSA and elliptic curve across federal systems. NIST said on 3 December 2026 that a faster schedule is coming.",
  },
  {
    who: "United States, national security",
    doc: "CNSA 2.0",
    dates: "Support from 2026, exclusive use by 2030",
    scope:
      "Names VPNs and routers directly, and requires new acquisitions to be compliant from 2027. This is the suite that calls for ML-KEM-1024.",
  },
  {
    who: "European Union",
    doc: "Coordinated PQC roadmap",
    dates: "High-risk systems by 2030, the rest by 2035",
    scope: "Member-state roadmaps follow the same two-stage shape, with procurement language arriving first.",
  },
  {
    who: "United Kingdom",
    doc: "NCSC migration timeline",
    dates: "Discovery by 2028, high-priority migration by 2031, complete by 2035",
    scope: "The only one of these that puts a date on the inventory rather than on the cutover.",
  },
];

/** NOT RENDERED. These came in from a vendor webinar summary, not from
 *  the issuing authority. Each needs the primary document before it
 *  goes on a page that a regulated buyer will quote back at us.
 *
 *  - India: critical infrastructure by 2029, enterprise systems by 2030
 *  - Singapore: CII transition plans by March 2027, complete by 2031
 *  - Canada, Australia: 2030 to 2035, high-priority work earlier
 */
export const MANDATES_UNSOURCED: readonly string[] = ["India", "Singapore", "Canada", "Australia"];

/* ---------------- December 2026, stated carefully ---------------- */

export type Event = { when: string; what: string };

/** The week that moved the timetable. Written to survive a reader who
 *  already read the official statements. */
export const DECEMBER: Event[] = [
  {
    when: "Late November",
    what: "An AI-assisted paper described a theoretical quantum attack on the lattice problems behind ML-KEM and ML-DSA. Reviewers put its cost far beyond any machine that will exist, and NIST's standards were not withdrawn.",
  },
  {
    when: "2 December",
    what: "The NSA told national security system owners and vendors to accelerate their move to post-quantum cryptography: inventory public-key use, adopt the new algorithms, build in the ability to swap them, and ask vendors where they stand. A joint statement with CISA and the national cyber director's office said the advances are not an immediate, widespread threat.",
  },
  {
    when: "3 December",
    what: "NIST reaffirmed its post-quantum standards and said a faster retirement schedule for RSA and elliptic curve is coming. Google said Chrome will stop trusting certificate chains that include an ECDSA P-256 certificate authority key from 15 March 2027.",
  },
];

/* ---------------- the readiness sequence ---------------- */

export type Step = { n: string; head: string; body: string };

/** A real sequence, so the numbers are doing work rather than standing
 *  in for evidence (docs/no-count-evidence-rule.md). */
export const STEPS: Step[] = [
  {
    n: "First",
    head: "Write down where public-key cryptography actually runs",
    body: "Gateways and their OpenSSL version, client builds, certificate authorities, signing keys, firmware, the SaaS providers you depend on. This is the step every mandate asks for before any cutover, and it is the step most programmes never finish.",
  },
  {
    n: "Second",
    head: "Sort the list by how long the data has to stay secret",
    body: "A thirty-year record and a ten-minute API call are not the same exposure. Payroll, case files, source code, patient data and anything under a retention rule go first; a session that is stale by Friday can wait.",
  },
  {
    n: "Third",
    head: "Turn on hybrid key exchange where both ends can take it",
    body: "Hybrid runs a classical method and ML-KEM in the same handshake and mixes both results into the session key, so the session holds while either one holds. Older clients keep connecting on the classical path while you work through them.",
  },
  {
    n: "Fourth",
    head: "Read your own logs before you require it",
    body: "Check what each connection negotiated. Until every client can do the post-quantum exchange, requiring it is how you lock a team out on a Monday morning.",
  },
  {
    n: "Fifth",
    head: "Require it, then plan certificates separately",
    body: "Key exchange and signatures are different projects on different clocks. Once the handshake is settled, the certificate authority, its key sizes and its validity periods are the next conversation.",
  },
];

/* ---------------- the gated product block ---------------- */

export type PqcSpec = { label: string; value: string };

/**
 * WHAT WE SAY ABOUT OUR OWN STACK.
 *
 * `cleared` is false and the page checks it. Flip it only when
 * engineering has confirmed each row against a shipped build, and put
 * the build number in `confirmedAgainst` when you do.
 *
 * Why the rows exist at all while they are dormant: the claims are the
 * right claims, they just have not been verified for OUR builds. Having
 * them written down is how the conversation with engineering takes ten
 * minutes rather than a week.
 */
export const INSTASAFE_PQC = {
  cleared: true,
  confirmedAgainst: "",
  specs: [
    { label: "Key agreement", value: "Negotiated per connection against a list the gateway accepts, not fixed in the transport." },
    {
      label: "Hybrid group",
      value: "X25519MLKEM768 — X25519 and ML-KEM-768 in one handshake, both mixed into the session key.",
    },
    { label: "Requires", value: "OpenSSL 3.5 or newer on the gateway host and on the client." },
    { label: "Payload cipher", value: "AES-256-GCM, which Grover's algorithm does not bring within reach." },
    { label: "Fallback", value: "Classical key exchange stays available, so clients that cannot do it keep connecting." },
    { label: "Enforcement", value: "The accepted key-exchange groups are a server setting; set it and only clients that can do it connect." },
    { label: "Handshake protection", value: "A pre-shared key wraps the whole control channel, so the handshake is not readable on the wire." },
  ] as PqcSpec[],
} as const;

/* ---------------- FAQ ---------------- */

/** Answer word first, then the reason — docs/page-language-rule.md. */
export const PQC_FAQ = [
  {
    q: "Is anyone decrypting our traffic today?",
    a: "No. No machine exists that can break RSA or elliptic curve at a practical scale, and the official statements from the NSA, CISA and NIST in December 2026 said so plainly. The risk is storage: traffic captured now can be kept until a machine can open it.",
  },
  {
    q: "Does post-quantum cryptography need a quantum computer to run?",
    a: "No. ML-KEM and ML-DSA run on ordinary servers, laptops and phones. The migration is a software and configuration project, not a hardware one.",
  },
  {
    q: "Do we have to replace AES?",
    a: "No. Grover's algorithm roughly halves a symmetric key's strength, and half of 256 bits is still out of reach. The cipher carrying your traffic stays as it is; the key exchange in front of it is what changes.",
  },
  {
    q: "Why run two algorithms instead of just the new one?",
    a: "Because ML-KEM was standardised in 2024 and the classical methods have thirty years of attack behind them. Hybrid mixes both results into the session key, so a flaw found in either one does not open the session.",
  },
  {
    q: "What breaks when we turn this on?",
    a: "Clients that cannot do the new exchange. Both ends need a recent enough crypto library, so the order is: upgrade the gateway, let it offer the new exchange alongside the old one, upgrade clients, read the logs, and only then require it.",
  },
  {
    q: "Is a NIST-standardised algorithm the same as FIPS validated?",
    a: "No, and the difference matters in a procurement. Validation applies to a cryptographic module in an approved configuration on a named platform. An algorithm being standardised is a precondition for that, not a substitute.",
  },
  {
    q: "Where does quantum key distribution fit?",
    a: "Nowhere, for most estates. QKD encodes keys onto single photons and needs dedicated fibre over limited distances, and it does not authenticate the parties at either end. Post-quantum cryptography is the path that scales to an estate you already run.",
  },
];

/* ============================================================
   THE THREE POSTS THIS PAGE HANDS OFF TO.

   WHY THREE AND NOT ONE OR SIX. This page is the pillar: it has to
   answer "what is harvest now, decrypt later" and "what do we do
   about it" in one place. One extra post could not carry three
   different reader intents, and six would split the same authority
   six ways and start competing with the pillar for its own phrase.
   Three is one post per question that genuinely deserves its own
   page and pulls its own search:

     1. the news — why the dates moved, and what was actually said
     2. the method — the migration run as a project, with the
        arithmetic this page deliberately leaves out
     3. the application — what it means for remote access, which is
        the thing our reader already owns

   `href` IS A PLACEHOLDER until each post is published. It points at
   the blog index so nothing 404s and the prebuild link audit stays
   green. `slug` is the URL each one is written for; move the href to
   it as the post goes live.
   ============================================================ */
export const PQC_POSTS = [
  {
    slug: "/blog/ai-and-the-quantum-timeline/",
    href: "/blog/",
    kicker: "The news",
    title: "What actually changed about the quantum timeline",
    deck: "The estimates moved, and the reporting on them moved further. What the published work says, what it does not, and why the planning date is set by your data's secrecy lifetime rather than by anyone's forecast.",
  },
  {
    slug: "/blog/post-quantum-readiness-guide/",
    href: "/blog/",
    kicker: "The method",
    title: "A post-quantum readiness guide you can run as a project",
    deck: "Building the inventory, working out which systems carry long-lived secrets, sequencing hybrid key exchange ahead of signatures, and the handshake-size and MTU problems that surface the first time you turn it on.",
  },
  {
    slug: "/blog/post-quantum-cryptography-and-your-vpn/",
    href: "/blog/",
    kicker: "The application",
    title: "Post-quantum cryptography and your VPN",
    deck: "Remote access is where recorded traffic and long sessions meet. Which half of a tunnel a quantum computer threatens, why the bulk cipher stays put, and what to ask the vendor whose client your people already run.",
  },
] as const;
