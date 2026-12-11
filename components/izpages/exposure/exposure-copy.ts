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

   ------------------------------------------------------------
   THE CAMPAIGN FRAME: "A patched door is still a door."

   This page carried the FortiBleed framing until 2026-12-09. It was
   retired for two reasons, both from the Q4 campaign index:

   1. FortiBleed broke in June, it has no CVE, and the news cycle is six
      months gone. The lesson it taught — that reachability rather than
      a flaw was the exposure — is carried better by the 2026 DBIR.
   2. The spine sentence is NOT "you cannot attack what you cannot see."
      That line is Zscaler's: their CEO used it verbatim in a widely
      shared post about the same PHP CVEs this project started from.
      Running it makes us look derivative of the largest vendor in our
      own category. The idea survives; the sentence has to be ours.

   The argument runs in four beats, in this order, everywhere — page,
   blog, post, email, call:

     1. Exploitation is now the most common way in (31%).
     2. Edge devices and VPNs went from 3% to 22% of those breaches.
     3. Patching is losing the race (26% fixed, 43-day median).
     4. So the fix is not patching faster. It is removing the address.

   THE CAVEAT IS NOT OPTIONAL (see CAVEAT below). Identity-related
   access is still larger in aggregate. A page that omits that gets
   corrected by the first competent CISO who reads it, and the accurate
   version argues for both halves of what we sell anyway.

   TWO REGISTERS, PAIRED. Every section is written so a non-technical
   buyer can read it straight through, and carries a TECH panel with the
   figures, the dates, the limits and the method. Neither audience is
   served by the other one's page, and a pre-sales rep has to be able to
   read either aloud and be right.
   ------------------------------------------------------------ */

export const DEMO = "https://www.instasafe.com/book-a-demo/";

/** The sentence lib/exposure-check/record.ts is bound to. */
export const DATA_PROMISE =
  "We record the domain checked and a summary of the result; we never store response contents.";

/** The sentence lib/exposure-check/engine.ts is bound to. */
export const ENVELOPE =
  "No ports are scanned beyond the two a browser itself tries, no paths are enumerated, no credentials are tried, nothing is exploited.";

/* The campaign spine. One sentence, ours, and the only one that should
   ever head a piece of this campaign. */
export const SPINE = "A patched door is still a door.";

/* No index numbers on the rail: see docs/no-index-numbers-rule.md. The
   rail is a set of places on one page, not a sequence to be worked
   through in order, and a lone 03 is a broken cross-reference. */
export const NAV = [
  { id: "check", t: "Check your perimeter", s: "The tool" },
  { id: "race", t: "Patching is losing the race", s: "The numbers" },
  { id: "october", t: "Three weeks in October", s: "What got listed" },
  { id: "door", t: "A patched door is still a door", s: "The argument" },
  { id: "method", t: "What we look at", s: "Method" },
  { id: "reading", t: "Reading your result", s: "Verdicts" },
  { id: "fix", t: "Make it unreachable", s: "The fix" },
  { id: "talk", t: "Map the whole estate", s: "Contact" },
  { id: "sources", t: "Sources", s: "References" },
] as const;

/* ------------------------------------------------------------
   THE NUMBERS.

   Four figures, each a fact with a source in SOURCES, never a tally
   invented to look like evidence (docs/no-count-evidence-rule.md). The
   numeral in `v` stays short on purpose: the stat cell is 56px display
   type in a 170px-minimum column, and "43 days" overflows it. The unit
   belongs in the label.
   ------------------------------------------------------------ */
export const RACE_NUMBERS = [
  {
    k: "Breaches that began with an exploit",
    v: "31%",
    d: "The most common way into a breach, for the first time in the DBIR's nineteen years. Credential abuse is now 13%.",
  },
  {
    k: "Edge devices and VPNs",
    v: "22%",
    d: "Their share of exploitation-driven breaches. It was 3% a year earlier.",
  },
  {
    k: "Known-exploited criticals fully fixed",
    v: "26%",
    d: "Down from 38% the year before. These are the flaws attackers are already using, not the whole backlog.",
  },
  {
    k: "Median days to remediate one",
    v: "43",
    d: "Up from 32. US federal agencies were given three days on October's listings.",
  },
] as const;

/* The caveat that stays in, every time. Removing it to make the page
   louder is the one edit that would cost more than it earns. */
export const CAVEAT =
  "Identity is still the bigger half. Phishing at 16%, credential abuse at 13% and pretexting at 6% come to 35%, against exploitation's 31%. Read together they are worse than either alone: attackers exploit the edge to get in, then live on stolen credentials once they are inside. You need both halves.";

/* ------------------------------------------------------------
   THREE WEEKS IN OCTOBER.

   Dates only, product names only, no editorialising about vendors: half
   the readership owns one of these boxes and defensiveness loses them.
   "Added to the CISA KEV catalogue on this date" is a publicly
   verifiable fact. Anything beyond it is a claim we would have to
   defend.

   WHERE A ROW SAYS "October" rather than a date, the date has not been
   checked against the catalogue itself. Fill it in or drop the row
   before this page leaves the gate.
   ------------------------------------------------------------ */
export const OCTOBER = [
  {
    when: "Late Sept \u2013 9 Oct",
    product: "Citrix NetScaler Gateway",
    what: "Access gateway. Two entries late September, a third on 9 October.",
  },
  {
    when: "October",
    product: "Palo Alto PAN-OS",
    what: "Firewall and GlobalProtect portal.",
  },
  {
    when: "13 Oct",
    product: "Ivanti Connect Secure",
    what: "SSL-VPN appliance, formerly Pulse Secure.",
  },
  {
    when: "October",
    product: "Cisco Secure Email Gateway",
    what: "Mail gateway at the edge of the network.",
  },
  { when: "October", product: "FortiOS", what: "Firewall and SSL-VPN portal." },
  { when: "October", product: "FortiMail", what: "Mail gateway." },
  {
    when: "16 Oct",
    product: "BeyondTrust Remote Support",
    what: "Remote support and privileged remote access.",
  },
] as const;

export const NOVEMBER = [
  {
    when: "November",
    product: "SonicWall SSL-VPN",
    what: "SSL-VPN appliance.",
  },
  {
    when: "20 Nov",
    product: "Cisco Expressway",
    what: "Conferencing gateway. Hard-coded credentials.",
  },
  {
    when: "20 Nov",
    product: "VMware vCenter",
    what: "Virtualisation management interface.",
  },
] as const;

/* ------------------------------------------------------------
   THE ARGUMENT. It concedes first, on purpose.

   Patching is real work and the reader does it. The page does not tell
   them it was pointless; it tells them it was never the thing that
   removes the risk.
   ------------------------------------------------------------ */
export const DOOR = [
  {
    h: "You run the race again every month.",
    p: "A fix ships. You test it, find a window, apply it. For flaws attackers are already using, last year's median was 43 days. The portal answered on every one of them.",
  },
  {
    h: "Nobody has to find you.",
    p: "Shodan and Censys index the whole address space, continuously. CISA lists them as attack-surface tools. You are already in the index, and a patch does not take you out of it.",
  },
  {
    h: "The gateway is the trust boundary.",
    p: "Once a session is through, it is on your network with your network's trust. Every other control you own starts from behind. A current gateway does this as readily as a stale one.",
  },
] as const;

export const METHOD = [
  {
    step: "Step 01",
    h: "Hostname resolution.",
    p: "We resolve a list of names that remote-access infrastructure is conventionally published under \u2014 vpn, remote, owa, rdweb, gateway and about sixty more \u2014 over public DNS, and we follow the CNAME chain of each one.",
  },
  {
    step: "Step 02",
    h: "Third-party exclusion.",
    p: "Any name that turns out to point at somebody else's service \u2014 Microsoft 365, Google Workspace, Okta, an SSE edge \u2014 is dropped before anything is probed, and listed separately as not yours. A tool that reports your mail provider as your exposed mail server is wrong about the one thing you can check.",
  },
  {
    step: "Step 03",
    h: "Certificate transparency.",
    p: "Every TLS certificate issued for your domain is published in a public append-only log. We read those logs for names that look like remote access. This is open data; it requires nothing from you.",
  },
  {
    step: "Step 04",
    h: "One request per host.",
    p: "For each live hostname we send a single unauthenticated GET to the root path and follow redirects \u2014 identical to typing the address into a browser. If nothing answers over HTTPS we try plain HTTP once, because a login page on port 80 is a worse exposure than the same page over TLS, not a smaller one.",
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
    p: "Hosts answered and matched a known gateway, portal, webmail or admin console. Anybody on the internet can reach them. That is not a breach and not a vulnerability. The surface is there.",
  },
  {
    ix: "NOTHING FOUND",
    h: "Nothing matched from outside",
    p: "No conventional hostname answered with a signature we recognise. Good \u2014 and worth saying plainly. But a check like this sees one vantage point. Unusual names, IP-only access and non-standard ports stay invisible to it.",
  },
  {
    ix: "UNCONFIRMED",
    h: "We could not see clearly",
    p: "Hosts resolved but did not answer, or a CDN or WAF answered in front of them. The surface may still be there, behind the edge. This tells you what we can see, not what you have.",
  },
] as const;

export const FIX = [
/* THE HEADERS ARE VERBS AND THE SUBJECT IS YOU. The GitLab page's
   benefit cards read "Hide self-hosted servers", "Offboard in one
   step" \u2014 something the reader does, then two short sentences on what
   it buys. These used to be passive statements about the architecture
   ("Posture is continuous"), which is the register that makes a page
   sound like it was generated rather than written. */
  {
    h: "Check the user and the device first.",
    p: "Before a packet reaches the application, not after the user is already on the network.",
  },
  {
    h: "Open one application, not a network.",
    p: "A stolen session reaches the one app it was approved for. Nothing else behind the firewall.",
  },
  {
    h: "Keep checking while they work.",
    p: "Device checks run at sign-in and through the session. Fall out of policy, lose access, without waiting for a re-login.",
  },
  {
    h: "Know who did what.",
    p: "Every session carries a user, a device, an application and a time. For the auditor, and for the incident you hope not to have.",
  },
] as const;

/* ------------------------------------------------------------
   THE TECHNICAL REGISTER.

   One panel per section, collapsed, so the plain-English read is
   unbroken and the sceptical engineer is one click from the figures,
   the dates and the limits. Everything in a `method` or `check` panel
   is a fact about this engine and has to stay true of
   lib/exposure-check/ — if a CONFIG value moves, this moves with it.
   ------------------------------------------------------------ */
export interface TechPanel {
  sum: string;
  rows: { dt: string; dd: string }[];
  note?: string;
}

export const TECH: Record<string, TechPanel> = {
  check: {
    sum: "What the check actually sends",
    rows: [
      {
        dt: "request",
        dd: "One unauthenticated GET to https://host/ per live hostname, root path only, redirects followed to a limit of five hops. Where 443 says nothing at all, one more to http://host/. Those are the two ports a browser itself tries for a bare hostname; no other port is ever contacted, and a redirect to any scheme but http or https ends the walk rather than being followed.",
      },
      {
        dt: "identity",
        dd: "InstaSafe-Exposure-Check/1.0, carrying this page's URL and abuse@instasafe.com in the User-Agent, so anyone who sees it in a log can find out what it was and tell us to stop.",
      },
      {
        dt: "never",
        dd: "No port scan. No path enumeration. No payload. No credential attempt. No authenticated request of any kind.",
      },
      {
        dt: "limits",
        dd: "40 hosts a check, 4-second timeout per request, 12 checks an hour per visitor.",
      },
    ],
    note: "This is the same request your browser makes when you type the address in. That is the whole envelope, and it is deliberate: anything past it stops being a published method and starts being a scan.",
  },

  race: {
    sum: "How to read these four figures",
    rows: [
      {
        dt: "source",
        dd: "The 2026 Verizon DBIR. The 31% and the 13% are shares of breaches by initial access vector, so they move against each other by construction.",
      },
      {
        dt: "the other 35%",
        dd: "Phishing at 16%, credential abuse at 13% and pretexting at 6% are three separate vectors in the same table. Adding them is fair, and the total beats 31%. Both readings are true; only one of them is honest on its own.",
      },
      {
        dt: "26% and 43 days",
        dd: "Both come from a DBIR sector snapshot rather than the main report body. Indicative, and worth checking against the full report before either number is quoted in a deck.",
      },
      {
        dt: "what it is not",
        dd: "None of this says anything about your estate. It says what happened across the breaches in the DBIR's corpus.",
      },
    ],
  },

  october: {
    sum: "What a KEV listing is, and who it binds",
    rows: [
      {
        dt: "KEV",
        dd: "CISA's Known Exploited Vulnerabilities catalogue. A product enters it when there is reliable evidence of exploitation in the wild, not when a flaw is merely published.",
      },
      {
        dt: "the deadline",
        dd: "US federal civilian agencies are bound to remediate by the catalogue's due date. That duty does not reach a private enterprise in India. We quote it because it is the clock a government set when it judged the risk, not because it applies to you.",
      },
      {
        dt: "not a verdict",
        dd: "A product appearing here says nothing about whether any particular host of yours is vulnerable. This page does not make that claim and the tool cannot.",
      },
      {
        dt: "dates",
        dd: "Where a row reads October rather than a date, the date has not yet been checked against the catalogue. Verify every row against CISA's own catalogue before quoting it.",
      },
    ],
  },

  door: {
    sum: "What removing the address means in practice",
    rows: [
      {
        dt: "no inbound listener",
        dd: "A connector beside the application dials out to the broker and holds the session open. The application's port is never published and the firewall needs no inbound rule, so there is nothing for a scanner to find.",
      },
      {
        dt: "per application",
        dd: "An authorised session reaches one named application, not a subnet. There is no routable path from it to anything else.",
      },
      {
        dt: "before connectivity",
        dd: "Identity and device posture are evaluated before the first packet reaches the app, and re-evaluated during the session rather than at login only.",
      },
      {
        dt: "what it does not remove",
        dd: "Anything the public has to reach: your website, customer sign-in, and public identity or federation endpoints such as AD FS. Those stay reachable, and the result says so rather than selling against them.",
      },
    ],
  },

  method: {
    sum: "The engine, in numbers you can check",
    rows: [
      {
        dt: "names",
        dd: "66 hostnames that remote-access infrastructure is conventionally published under, resolved over public DNS with the full CNAME chain, to a limit of five hops.",
      },
      {
        dt: "exclusions",
        dd: "48 patterns for third-party SaaS. A name whose CNAME chain or final redirect lands on one is dropped before probing and listed separately as not your infrastructure.",
      },
      {
        dt: "fingerprints",
        dd: "19 product signatures, matched on cookie names, response headers, final URL and page body. Cookie names come first because vendors restyle login pages constantly and SVPNCOOKIE has been stable for a decade.",
      },
      {
        dt: "confidence",
        dd: "A high-confidence signature fires on one evidence hit, medium needs two, and low lands in UNIDENTIFIED, which never counts toward the verdict.",
      },
      {
        dt: "body",
        dd: "First 48 KB of the response, decoded as text. Nothing is stored. A finding also records which of the two ports answered, because a credential prompt in clear text is worth a line of its own.",
      },
    ],
    note: "Wildcard DNS is handled deliberately. On a domain where every name resolves, the name list means nothing, so the probe budget drops to ten rather than firing forty requests at one address and then reporting the count as a finding.",
  },

  reading: {
    sum: "The four buckets, and why one of them never counts",
    rows: [
      {
        dt: "REMOVES",
        dd: "Employee-only access: SSL-VPN portals, remote desktop and VDI gateways, access gateways, management interfaces, jump hosts. Zero Trust access removes the public address outright.",
      },
      {
        dt: "DEPENDS",
        dd: "On-premises webmail and managed file transfer. Staff only, and it can come off the internet. Customers or partners sign in there, and it stays public \u2014 that is the job it does.",
      },
      {
        dt: "NOT_OURS",
        dd: "Public identity and federation endpoints. They have to answer publicly to do their job. Flagged so the picture is complete, not to sell against.",
      },
      {
        dt: "UNIDENTIFIED",
        dd: "A credential prompt we could not attribute to a product. Listed for your own follow-up and excluded from the verdict, which is what stops this tool calling every password box an exposure.",
      },
    ],
    note: "The headline leads with the REMOVES count, never a raw total. A total would imply we act on all of it, and we do not.",
  },
};

export const SOURCES = [
  {
    href: "https://www.verizon.com/business/resources/Td15/reports/2026-dbir-data-breach-investigations-report.pdf",
    t: "2026 Data Breach Investigations Report",
    who: "Verizon \u00b7 exploitation 31%, credential abuse 13%, phishing 16%, pretexting 6%",
  },
  {
    href: "https://pushsecurity.com/blog/verizon-dbir-2026-review",
    t: "Verizon DBIR 2026: what changed",
    who: "Push Security \u00b7 edge devices and VPNs from 3% to 22% of exploitation-driven breaches",
  },
  {
    href: "https://www.verizon.com/business/resources/reports/2026-dbir-retail-snapshot.pdf",
    t: "2026 DBIR retail snapshot",
    who: "Verizon \u00b7 26% of KEV criticals fully remediated, 43-day median. A sector snapshot, not the main report body.",
  },
  {
    href: "https://www.cisa.gov/known-exploited-vulnerabilities-catalog",
    t: "Known Exploited Vulnerabilities Catalog",
    who: "CISA \u00b7 the catalogue every date on this page should be checked against",
  },
  {
    href: "https://cyberspec.pro/blog/edge-device-vulnerabilities-october-2026",
    t: "Edge device vulnerabilities, October 2026",
    who: "The three-week window, and the three-day federal remediation deadlines",
  },
  {
    href: "https://www.cisa.gov/news-events/alerts/2026/11/20/cisa-adds-four-known-exploited-vulnerabilities-catalog",
    t: "CISA adds four known exploited vulnerabilities, 20 November 2026",
    who: "CISA \u00b7 Cisco Expressway and VMware vCenter",
  },
  {
    href: "https://www.cisa.gov/sites/default/files/publications/Shodan_Technical_508c.pdf",
    t: "Shodan: internet-wide service discovery",
    who: "CISA \u00b7 continuous indexing of the public address space, documented as attack-surface reduction",
  },
  {
    href: "https://crt.sh/",
    t: "crt.sh Certificate Transparency Search",
    who: "Sectigo \u00b7 the public CT log data this tool reads",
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
      `${h.depends} more ${h.depends === 1 ? "depends" : "depend"} on who signs in there.`,
    );
  }
  if (h.notOurs > 0) {
    tail.push(
      `${h.notOurs} ${h.notOurs === 1 ? "is" : "are"} meant to be public.`,
    );
  }
  if (h.unidentified > 0) {
    tail.push(
      `${h.unidentified} password ${h.unidentified === 1 ? "prompt" : "prompts"} we could not identify. Not counted.`,
    );
  }

  /* THE HEADLINE IS THE CUSTOMER'S GAIN, NOT OUR ACTION. It used to say
     "4 surfaces InstaSafe would remove", which reads as a vendor taking
     something off you. What the visitor actually gets to do is take
     them off the internet, so that is the sentence. */
  if (h.removes === 0) {
    return {
      head: "Nothing here only your own people use.",
      sub:
        tail.length > 0
          ? tail.join(" ")
          : "Nothing answered that looks like staff-only remote access.",
    };
  }

  return {
    head: `${h.removes} of these can come off the internet.`,
    sub: tail.join(" "),
  };
}

export const COPY = {
  clean: {
    head: "Nothing found.",
    sub: "No conventional remote-access hostname resolved and returned a recognisable signature. That is a good sign \u2014 but a passive check sees one vantage point. Unusual naming, IP-only access and non-standard ports stay invisible to it.",
  },
  unconfirmed: {
    head: "Unconfirmed.",
    sub: "Hosts resolved but we could not read them clearly \u2014 a CDN or WAF is likely answering in front of your origin. The surfaces may well be there, behind the edge. This tells you about our visibility, not about your security.",
  },
  error: {
    head: "Check failed.",
    sub: "Something went wrong running that check. Try again in a moment.",
  },
} as const;
