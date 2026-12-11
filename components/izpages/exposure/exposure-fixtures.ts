import type { ExposureCheckResult } from "./ExposureCheck";

/* ============================================================
   THE THREE SCENARIOS, AS FIXTURES — for app/dev/exposure only.

   WHY FIXTURES AND NOT A REAL CHECK. The result a pre-sales rep most
   needs to be able to read aloud is the exposed one with all four
   buckets populated, and that cannot be conjured: it requires somebody
   else's exposed infrastructure. The only honest way to get one is to
   check a domain you have permission to check. So the review surface
   runs on these, and the live page never touches them.

   `acme.example` throughout. `.example` is reserved by RFC 2606 and can
   never be registered, so nothing here can be mistaken for a real
   organisation or accidentally probed by someone reading the fixture.

   KEEP THESE HONEST. They are the thing people will look at when they
   argue about the copy, so a fixture that flatters the tool — five
   REMOVES and no NOT_OURS, say — would quietly move the argument. The
   exposed one deliberately carries a DEPENDS, a NOT_OURS and two
   UNIDENTIFIED, because that is the shape of a real result and the
   uncomfortable rows are the persuasive ones.
   ============================================================ */

const CLAIM = {
  REMOVES:
    "Only your own people need to reach this. Behind ZTNA it stops having a public address at all.",
  DEPENDS:
    "Staff only, and this can come off the internet too. If customers or partners sign in here, it stays public \u2014 that is the job it does.",
  NOT_OURS:
    "This has to be publicly reachable to do its job. We are flagging it for completeness, not selling against it.",
  UNIDENTIFIED:
    "A credential prompt we could not attribute to a product. Worth a look internally; we are not counting it as a finding.",
};

const LABEL = {
  REMOVES: "Can come off the internet",
  DEPENDS: "Depends who signs in",
  NOT_OURS: "Meant to be public",
  UNIDENTIFIED: "Not identified",
};

export const EXPOSED: ExposureCheckResult = {
  domain: "acme.example",
  verdict: "exposed",
  headline: { removes: 4, depends: 1, notOurs: 1, unidentified: 2 },
  trace: [
    "dns: 7 remote-access hostnames resolved",
    "ct logs: 34 relevant names, 3 new",
    "excluded 2 hosts pointing at third-party saas",
    "probing 16 hosts — one GET each",
    "11 reachable over https",
    "excluded 1 more host that redirected to third-party saas",
    "6 remote-access surfaces identified",
  ],
  findings: [
    {
      host: "vpn.acme.example",
      vendor: "Fortinet",
      product: "FortiGate SSL-VPN portal",
      cls: "VPN",
      clsLabel: "Remote access / VPN gateway",
      bucket: "REMOVES",
      bucketLabel: LABEL.REMOVES,
      bucketClaim: CLAIM.REMOVES,
      confidence: "high",
      context:
        "Fortinet SSL-VPN portals were the surface targeted in the FortiBleed credential campaign.",
      evidence: ["set-cookie matches SVPNCOOKIE"],
      server: null,
      finalUrl: "https://vpn.acme.example/remote/login?lang=en",
      scheme: "https",
    },
    {
      host: "remote.acme.example",
      vendor: "Citrix",
      product: "NetScaler Gateway",
      cls: "GATEWAY",
      clsLabel: "Application delivery gateway",
      bucket: "REMOVES",
      bucketLabel: LABEL.REMOVES,
      bucketClaim: CLAIM.REMOVES,
      confidence: "high",
      context:
        "NetScaler Gateway has a long history of pre-authentication flaws under mass exploitation.",
      evidence: ["set-cookie matches ^NSC_"],
      server: "NetScaler",
      finalUrl: "https://remote.acme.example/vpn/index.html",
      scheme: "https",
    },
    {
      host: "fw.acme.example",
      vendor: "Fortinet",
      product: "FortiGate management interface",
      cls: "ADMIN",
      clsLabel: "Management interface",
      bucket: "REMOVES",
      bucketLabel: LABEL.REMOVES,
      bucketClaim: CLAIM.REMOVES,
      confidence: "high",
      context:
        "An administrative interface on a public address is the highest-value target on a perimeter device.",
      evidence: ["set-cookie matches APSCOOKIE"],
      server: null,
      finalUrl: "https://fw.acme.example/ng/prompt?viewOnly&redir=%2Fng%2F",
      scheme: "https",
    },
    {
      host: "rdweb.acme.example",
      vendor: "Microsoft",
      product: "Remote Desktop Web Access",
      cls: "RDP",
      clsLabel: "Remote desktop / VDI",
      bucket: "REMOVES",
      bucketLabel: LABEL.REMOVES,
      bucketClaim: CLAIM.REMOVES,
      confidence: "high",
      context:
        "RD Web Access publishes a Windows credential prompt to the open internet.",
      evidence: ["body matches RDWeb\\/Pages"],
      server: "Microsoft-IIS/10.0",
      finalUrl: "http://rdweb.acme.example/RDWeb/Pages/en-US/login.aspx",
      scheme: "http",
    },
    {
      host: "mail.acme.example",
      vendor: "Microsoft",
      product: "Exchange / Outlook Web Access (on-premises)",
      cls: "MAIL",
      clsLabel: "Webmail / collaboration",
      bucket: "DEPENDS",
      bucketLabel: LABEL.DEPENDS,
      bucketClaim: CLAIM.DEPENDS,
      confidence: "high",
      context:
        "This is an on-premises Exchange front-end, not Microsoft 365 — hosts resolving to Microsoft are excluded before this point.",
      evidence: ["x-owa-version: 15.2.1544.4"],
      server: "Microsoft-IIS/10.0",
      finalUrl: "https://mail.acme.example/owa/auth/logon.aspx",
      scheme: "https",
    },
    {
      host: "adfs.acme.example",
      vendor: "Microsoft",
      product: "AD FS sign-in endpoint",
      cls: "AUTH",
      clsLabel: "Identity / SSO endpoint",
      bucket: "NOT_OURS",
      bucketLabel: LABEL.NOT_OURS,
      bucketClaim: CLAIM.NOT_OURS,
      confidence: "high",
      context:
        "Federation endpoints have to answer publicly. We flag it so the picture is complete, not to sell against it.",
      evidence: ["body matches adfs\\/ls"],
      server: "Microsoft-IIS/10.0",
      finalUrl: "https://adfs.acme.example/adfs/ls/?wa=wsignin1.0",
      scheme: "https",
    },
    {
      host: "portal.acme.example",
      vendor: null,
      product: "Unidentified credential prompt",
      cls: "VPN",
      clsLabel: "Remote access / VPN gateway",
      bucket: "UNIDENTIFIED",
      bucketLabel: LABEL.UNIDENTIFIED,
      bucketClaim: CLAIM.UNIDENTIFIED,
      confidence: "low",
      context:
        "We could not name the product. Listed for your own follow-up; not included in the count.",
      evidence: ['body matches <input[^>]+type=["\']password["\']'],
      server: "nginx",
      finalUrl: "https://portal.acme.example/login",
      scheme: "https",
    },
    {
      host: "jump.acme.example",
      vendor: null,
      product: "Unidentified credential prompt",
      cls: "VPN",
      clsLabel: "Remote access / VPN gateway",
      bucket: "UNIDENTIFIED",
      bucketLabel: LABEL.UNIDENTIFIED,
      bucketClaim: CLAIM.UNIDENTIFIED,
      confidence: "low",
      context:
        "We could not name the product. Listed for your own follow-up; not included in the count.",
      evidence: ['body matches <input[^>]+type=["\']password["\']'],
      server: "Apache",
      finalUrl: "https://jump.acme.example/access/signin",
      scheme: "https",
    },
  ],
  excluded: [
    {
      host: "owa.acme.example",
      reason:
        "resolves to acme-example.mail.protection.outlook.com — third-party SaaS, not your infrastructure",
    },
    {
      host: "files.acme.example",
      reason:
        "resolves to acme.sharepoint.com — third-party SaaS, not your infrastructure",
    },
    {
      host: "sso.acme.example",
      reason: "redirects to acme.okta.com — third-party SaaS, not your infrastructure",
    },
  ],
  stats: {
    namesConsidered: 41,
    hostsExcluded: 3,
    hostsProbed: 16,
    hostsReachable: 11,
    surfacesFound: 6,
  },
  checkedAt: "2026-11-17T09:14:00.000Z",
  elapsedMs: 7310,
};

/* REMOVES === 0 but other buckets populated. The headline has to lead
   honestly here — "Nothing here that ZTNA would remove." — rather than
   reaching for the next biggest number. This is the fixture that catches
   anyone who tries to make the headline louder. */
export const NOTHING_TO_REMOVE: ExposureCheckResult = {
  ...EXPOSED,
  domain: "beta.example",
  headline: { removes: 0, depends: 1, notOurs: 1, unidentified: 0 },
  trace: [
    "dns: 3 remote-access hostnames resolved",
    "ct logs: 12 relevant names, 1 new",
    "probing 6 hosts — one GET each",
    "4 reachable over https",
    "2 remote-access surfaces identified",
  ],
  findings: EXPOSED.findings.filter(
    (f) => f.bucket === "DEPENDS" || f.bucket === "NOT_OURS",
  ),
  excluded: EXPOSED.excluded.slice(0, 1),
  stats: { hostsProbed: 6, hostsReachable: 4, surfacesFound: 2 },
};

export const CLEAN: ExposureCheckResult = {
  domain: "quiet.example",
  verdict: "clean",
  headline: { removes: 0, depends: 0, notOurs: 0, unidentified: 1 },
  trace: [
    "dns: 2 remote-access hostnames resolved",
    "ct logs: 23 relevant names, 0 new",
    "excluded 1 host pointing at third-party saas",
    "probing 4 hosts — one GET each",
    "3 reachable over https",
    "0 remote-access surfaces identified",
  ],
  findings: [
    EXPOSED.findings.find((f) => f.bucket === "UNIDENTIFIED")!,
  ].map((f) => ({ ...f, host: "access.quiet.example", finalUrl: "https://access.quiet.example/signin" })),
  excluded: [
    {
      host: "mail.quiet.example",
      reason:
        "resolves to go.domains.live.com — third-party SaaS, not your infrastructure",
    },
  ],
  stats: { hostsProbed: 4, hostsReachable: 3, surfacesFound: 0 },
  checkedAt: "2026-11-17T09:16:00.000Z",
  elapsedMs: 4120,
};

export const UNCONFIRMED: ExposureCheckResult = {
  domain: "edge.example",
  verdict: "unconfirmed",
  headline: { removes: 0, depends: 0, notOurs: 0, unidentified: 0 },
  trace: [
    "dns: wildcard record answers every name — hostnames alone prove nothing here",
    "dns: 1 hostname with a record of its own",
    "ct logs: unavailable, continuing on dns",
    "probing 10 hosts — one GET each",
    "0 reachable over https",
    "0 remote-access surfaces identified",
  ],
  findings: [],
  excluded: [],
  stats: { hostsProbed: 10, hostsReachable: 0, surfacesFound: 0, wildcardDns: 1 },
  checkedAt: "2026-11-17T09:18:00.000Z",
  elapsedMs: 9880,
};

export const SCENARIOS = [
  {
    id: "exposed",
    label: "Exposed — all four buckets",
    why: "The result a rep reads aloud. Four REMOVES leads the headline; the DEPENDS and NOT_OURS rows cost us something, and the two UNIDENTIFIED prompts are listed but never counted.",
    result: EXPOSED,
  },
  {
    id: "nothing-to-remove",
    label: "Exposed, but nothing we remove",
    why: "REMOVES is zero while other buckets are not. The headline must say so plainly instead of reaching for the next biggest number.",
    result: NOTHING_TO_REMOVE,
  },
  {
    id: "clean",
    label: "Clean",
    why: "One unattributed credential prompt, which does not count, so the verdict stays clean. The copy stays humble: a passive check sees one vantage point.",
    result: CLEAN,
  },
  {
    id: "unconfirmed",
    label: "Unconfirmed",
    why: "A wildcard record and nothing answering. This result is about our visibility, not their security, and it says so.",
    result: UNCONFIRMED,
  },
] as const;
