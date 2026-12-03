/* ============================================================
   /research/exposure-check — all page copy in one file.

   WHY THE COPY IS DATA. Two sentences on this page are promises rather
   than marketing, and both are checked by a test:

     DATA_PROMISE   must agree with what lib/exposure-check/record.ts
                    actually keeps. Widen the record and this sentence
                    changes in the same commit, or the test fails.

     ENVELOPE       must agree with what the engine actually sends. The
                    page says no ports are scanned, no paths enumerated,
                    no credentials tried. That is the legal envelope as
                    much as the honest one.

   THE LINE THE WHOLE PAGE HOLDS. This tool is not attack-surface
   management and must never be described as one — InstaSafe does not
   sell ASM. It does not demo the product. It demos the problem the
   product deletes. Nothing here asserts that a checked host is
   vulnerable; reachability is the finding.
   ============================================================ */

export const DEMO = "https://www.instasafe.com/book-a-demo/";

/** The sentence lib/exposure-check/record.ts is bound to. */
export const DATA_PROMISE =
  "We record the domain checked and a summary of the result; we never store response contents.";

/** The sentence lib/exposure-check/engine.ts is bound to. */
export const ENVELOPE =
  "No ports are scanned, no paths are enumerated, no credentials are tried, nothing is exploited.";

export const NAV = [
  { id: "check", n: "00", t: "Check your perimeter", s: "The tool" },
  { id: "numbers", n: "01", t: "Four numbers", s: "Why this matters" },
  { id: "lesson", n: "02", t: "Patching wasn't the fix", s: "FortiBleed" },
  { id: "method", n: "03", t: "What we look at", s: "Method" },
  { id: "reading", n: "04", t: "Reading your result", s: "Verdicts" },
  { id: "fix", n: "05", t: "Make it unreachable", s: "The actual fix" },
  { id: "talk", n: "06", t: "Talk to us", s: "Contact" },
  { id: "sources", n: "07", t: "Sources", s: "References" },
] as const;

export const NUMBERS = [
  {
    k: "Devices",
    v: "86,644",
    d: "FortiGate firewalls with working administrator and VPN credentials in criminal hands",
  },
  {
    k: "Countries",
    v: "194",
    d: "Roughly half of every internet-facing Fortinet device on the planet",
  },
  {
    k: "New CVEs needed",
    v: "0",
    d: "No zero-day. Credential reuse and brute force against a reachable login page",
  },
  {
    k: "Shared trait",
    v: "1",
    d: "Every one of them answered when a stranger knocked",
  },
] as const;

export const LESSON = [
  {
    h: "Credentials leak.",
    p: "From an unrelated breach, a reused password, a phished employee, an old contractor account nobody disabled.",
  },
  {
    h: "Reachability is permanent.",
    p: "Scanners sweep the entire IPv4 space in hours. Your portal is enumerated continuously, whether or not anyone is attacking you specifically.",
  },
  {
    h: "The appliance is the perimeter.",
    p: "Once someone is through the gateway they are inside the network, with the network's trust, and your controls start from behind.",
  },
] as const;

export const METHOD = [
  {
    step: "Step 01",
    h: "Hostname resolution.",
    p: "We resolve a list of names that remote-access infrastructure is conventionally published under — vpn, remote, owa, rdweb, gateway and about fifty more — over public DNS, and we follow the CNAME chain of each one.",
  },
  {
    step: "Step 02",
    h: "Third-party exclusion.",
    p: "Any name that turns out to point at somebody else's service — Microsoft 365, Google Workspace, Okta, an SSE edge — is dropped before anything is probed, and listed separately as not yours. A tool that reports your mail provider as your exposed mail server is wrong about the one thing you can check.",
  },
  {
    step: "Step 03",
    h: "Certificate transparency.",
    p: "Every TLS certificate issued for your domain is published in a public append-only log. We read those logs for names that look like remote access. This is open data; it requires nothing from you.",
  },
  {
    step: "Step 04",
    h: "One request per host.",
    p: "For each live hostname we send a single unauthenticated GET to the root path and follow redirects — identical to typing the address into a browser.",
  },
  {
    step: "Step 05",
    h: "Identification.",
    p: "We match the response against known product fingerprints: cookie names, headers, and the login page each vendor serves. This tells us what a service is, and we show you the evidence for every line.",
  },
] as const;

export const VERDICT_CARDS = [
  {
    ix: "EXPOSED",
    h: "We found remote-access surfaces",
    p: "One or more hosts answered and matched a known gateway, portal, webmail or management fingerprint. These are reachable from any address on the internet. It does not mean you have been breached — it means the surface exists.",
  },
  {
    ix: "NOTHING FOUND",
    h: "Nothing matched from outside",
    p: "No conventional remote-access hostname resolved and responded with a recognisable signature. Good — but it is evidence of absence from one vantage point, not proof. Unusual naming, IP-only access and non-standard ports are all invisible to a passive check.",
  },
  {
    ix: "UNCONFIRMED",
    h: "We couldn't see clearly",
    p: "Hosts resolved but did not respond, or a CDN or WAF stood in front of the origin and returned its own page. The surface may still be there, behind the edge. This result tells you about our visibility, not your security.",
  },
] as const;

export const FIX = [
  {
    h: "Identity and device are evaluated before connectivity.",
    p: "Not after the user is on the network — before any packet reaches the application.",
  },
  {
    h: "Access is to one application, never to a network.",
    p: "A compromised session reaches the single app it was authorised for, not everything behind the firewall.",
  },
  {
    h: "Posture is continuous.",
    p: "Device checks run at access time and during the session, so a machine that falls out of compliance loses access without waiting for a re-login.",
  },
  {
    h: "Every session is logged and attributable.",
    p: "Who, which device, which application, when — for the auditor and for the incident you hope not to have.",
  },
] as const;

export const SOURCES = [
  {
    href: "https://socradar.io/blog/fortibleed-fortinet-firewalls-compromised/",
    t: "FortiBleed: The Campaign That Cracked 86,644 Firewalls",
    who: "SOCRadar Threat Intelligence · device and country figures",
  },
  {
    href: "https://blog.qualys.com/vulnerabilities-threat-research/2026/07/08/fortibleed-fortigate-credential-reuse-internet-exposed",
    t: "FortiBleed: Credential Reuse and Internet-Exposed FortiGate Risk",
    who: "Qualys · risk centred on internet-reachable interfaces",
  },
  {
    href: "https://labs.cloudsecurityalliance.org/research/csa-research-note-fortibleed-default-credentials-20260620-cs/",
    t: "FortiBleed: Default Credential Exploitation and Mass Fortinet Compromise",
    who: "Cloud Security Alliance · disclosure timeline and CVE-2026-24858 in CISA KEV",
  },
  {
    href: "https://www.cisa.gov/known-exploited-vulnerabilities-catalog",
    t: "Known Exploited Vulnerabilities Catalog",
    who: "CISA · edge and remote-access devices under active exploitation",
  },
  {
    href: "https://crt.sh/",
    t: "crt.sh Certificate Transparency Search",
    who: "Sectigo · the public CT log data this tool reads",
  },
] as const;

/* ------------------------------------------------------------
   THE RESULT HEADLINE.

   NEVER A RAW TOTAL. The number that leads is the REMOVES count,
   because that is the only number InstaSafe can honestly claim to act
   on. A wall of undifferentiated orange over a total implies we solve
   everything the tool finds, and we do not.

   WHEN REMOVES IS ZERO the headline says so plainly rather than
   reaching for the next-biggest number. A vendor that states what it
   cannot fix gets believed about what it can.
   ------------------------------------------------------------ */
export interface Headline {
  removes: number;
  depends: number;
  notOurs: number;
  unidentified: number;
}

export function headlineFor(h: Headline): { head: string; sub: string } {
  const tail: string[] = [];
  if (h.depends > 0) {
    tail.push(
      `${h.depends} more ${h.depends === 1 ? "depends" : "depend"} on who needs it.`,
    );
  }
  if (h.notOurs > 0) {
    tail.push(`${h.notOurs} ${h.notOurs === 1 ? "is" : "are"} not ours to fix.`);
  }
  if (h.unidentified > 0) {
    tail.push(
      `${h.unidentified} credential ${h.unidentified === 1 ? "prompt" : "prompts"} we could not attribute, not counted.`,
    );
  }

  if (h.removes === 0) {
    return {
      head: "Nothing here that ZTNA would remove.",
      sub:
        tail.length > 0
          ? tail.join(" ")
          : "No employee-only remote-access surface answered on a public address.",
    };
  }

  return {
    head: `${h.removes} ${h.removes === 1 ? "surface" : "surfaces"} InstaSafe would remove.`,
    sub: tail.join(" "),
  };
}

export const COPY = {
  clean: {
    head: "Nothing found.",
    sub: "No conventional remote-access hostname resolved and returned a recognisable signature. That is a good sign — but a passive check sees one vantage point. Unusual naming, IP-only access and non-standard ports stay invisible to it.",
  },
  unconfirmed: {
    head: "Unconfirmed.",
    sub: "Hosts resolved but we could not read them clearly — a CDN or WAF is likely answering in front of your origin. The surfaces may well be there, behind the edge. This tells you about our visibility, not about your security.",
  },
  error: {
    head: "Check failed.",
    sub: "Something went wrong running that check. Try again in a moment.",
  },
} as const;
