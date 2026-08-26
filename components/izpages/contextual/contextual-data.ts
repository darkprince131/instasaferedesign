import type { Icon } from "@phosphor-icons/react";
import {
  Buildings,
  Clock,
  Desktop,
  Detective,
  GlobeHemisphereEast,
  IdentificationBadge,
  Laptop,
  MapPin,
  ShieldWarning,
  SlidersHorizontal,
  UserGear,
  UsersThree,
  WifiHigh,
} from "@phosphor-icons/react";

/* ============================================================
   contextual-data — every list /platform/contextual-access renders.

   The page absorbs the retired /platform/geofencing route, so this file
   carries both bodies of copy. Geofencing is a section with its own
   anchor rather than a paragraph, because a 301 has to land somewhere
   that answers the query it was searching for.

   ------------------------------------------------------------
   WHAT WAS DROPPED OR SOFTENED, AND WHY.

   The brief carried nine ==[CONFIRM]== markers. The ones that were
   numbers are gone; the ones that were capabilities are here and are
   flagged in docs/contextual-access-open-items.md, in the brief's own
   priority order.

   Two decisions worth knowing at the top of the file:

   1. "21 policy combinations" is NOT here. The brief itself recommended
      dropping it — it reads as arithmetic rather than a capability, and
      a buyer who counts five signals will never arrive at 21 on their
      own. The named condition types replace it, and those we can
      defend.

   2. MID-SESSION RE-EVALUATION IS CLAIMED FOR DEVICE CONDITIONS ONLY.
      The site already publishes this in detail on /platform/device-
      posture — 25 checks, evaluated before the connection and
      re-evaluated during it, with step-up, restrict or terminate as the
      response. So S8 is not a new claim; it is the same claim in a
      wider frame. What is NOT established is whether LOCATION is
      re-evaluated mid-session, so nothing here says it is. If Product
      confirms it, the timeline gains a row. Do not add that row first
      and ask afterwards.
   ============================================================ */

export type Signal = {
  id: string;
  Icon: Icon;
  name: string;
  body: string;
  /** Where to read more, when a deeper page exists. */
  links?: { label: string; href: string }[];
};

export const SIGNALS: Signal[] = [
  {
    id: "ip",
    Icon: WifiHigh,
    name: "IP and network",
    body: "Allow, deny or condition access on source address ranges — office egress IPs, partner and vendor networks, data-centre ranges, known-bad blocks. This is the first policy almost every organisation writes: this application is reachable from these ranges, or from a device running our agent.",
  },
  {
    id: "geo",
    Icon: GlobeHemisphereEast,
    name: "Geolocation",
    body: "Two different controls, often confused. Geo-binding ties access to a jurisdiction — this team works from these countries, and nowhere else. Geofencing draws an area on a map and restricts access to inside it. A country list is not a fence; a fence is not a jurisdiction.",
    links: [{ label: "Both, in full", href: "#geofencing" }],
  },
  {
    id: "time",
    Icon: Clock,
    name: "Time",
    body: "Access windows attached to groups rather than individuals. Contractors on weekday business hours. Production database access only inside a change window. Administrative access out of hours permitted, but only with step-up.",
  },
  {
    id: "device",
    Icon: Laptop,
    name: "Device",
    body: "The deepest signal, because there is the most to check. Managed, BYOD and unknown are three trust classes, and each earns its own depth of access. Underneath sit 25 named posture checks — antivirus presence and definition age, firewall state, disk encryption, domain membership, OS and patch level, required and forbidden processes, registry and file presence, MDM enrolment.",
    links: [
      { label: "Device posture check", href: "/platform/device-posture" },
      { label: "Device binding", href: "/platform/device-binding" },
    ],
  },
  {
    id: "role",
    Icon: UsersThree,
    name: "Role",
    body: "The organising lens. Conditions attach to roles and groups, not to people, so rules scale with headcount instead of multiplying against it. Someone changing teams changes access through group membership rather than through a ticket.",
  },
];

/* S3 — the four requests, as IzUseCaseSwitch cases.

   They were four cards of prose and fell flat, which is fair: each one
   is a SCENE — a device, a moment, a set of readings — and prose is the
   worst way to show a set of readings. The switch already carries the
   right furniture: an outline of the machine, a headline fact, a score,
   and rows that can be toned.

   `art` picks the drawing: the service account gets a server, the
   impossible travel a phone, the shared login and the personal laptop a
   laptop and a browser. The damning row in each case carries tone
   "deny", so the thing that should have stopped the request is the one
   thing coloured. */
export const MISS_CASES = [
  {
    id: "outlived",
    title: "The outlived credential",
    desc: "An offboarded contractor's account was disabled in the directory on Friday. The service account they were also using was not. Every credential presented on Monday is valid — only an access window that ended with the engagement catches it.",
    Icon: IdentificationBadge,
    art: "server" as const,
    headline: { label: "Principal", value: "svc_reporting_ext" },
    score: { label: "Days past end date", value: "3" },
    rows: [
      { label: "Credential", value: "Valid", tone: "allow" as const },
      { label: "Directory account", value: "Disabled Friday" },
      { label: "Service account", value: "Still live", tone: "deny" as const },
      { label: "Access window", value: "Ended 3 days ago", tone: "deny" as const },
    ],
  },
  {
    id: "travel",
    title: "The session in two countries",
    desc: "A user authenticates from Pune at 09:14 and again from another continent at 09:41. Both logins are legitimate on their own. The sequence is not physically possible, and only a system watching location across requests notices.",
    Icon: MapPin,
    art: "phone" as const,
    headline: { label: "Second origin", value: "203.0.113.54" },
    score: { label: "Implied speed", value: "41,200 km/h" },
    rows: [
      { label: "09:14", value: "Pune, IN", tone: "allow" as const },
      { label: "09:41", value: "Another continent", tone: "deny" as const },
      { label: "Credential", value: "Correct both times" },
      { label: "Physically possible", value: "No", tone: "deny" as const },
    ],
  },
  {
    id: "shared",
    title: "The shared login",
    desc: "One set of credentials, four people on a BPO floor, four concurrent sessions. Every one of them authenticates correctly. The audit trail becomes worthless the moment you cannot say which human did which thing.",
    Icon: UsersThree,
    art: "laptop" as const,
    headline: { label: "Identity", value: "ops.floor2@veno.co.in" },
    score: { label: "Concurrent sessions", value: "4" },
    rows: [
      { label: "Authentication", value: "Passed ×4", tone: "allow" as const },
      { label: "Distinct humans", value: "Unknown", tone: "deny" as const },
      { label: "Attributable actions", value: "None", tone: "deny" as const },
      { label: "Audit value", value: "Zero" },
    ],
  },
  {
    id: "byod",
    title: "The personal laptop on the finance app",
    desc: "A valid user, a valid password, a valid OTP — on an unmanaged device with no disk encryption and an antivirus definition file six weeks old. Authentication has no opinion about this. Context does.",
    Icon: Desktop,
    art: "browser" as const,
    headline: { label: "Requesting", value: "Finance Portal" },
    score: { label: "Posture", value: "9/25" },
    rows: [
      { label: "Identity + MFA", value: "Passed", tone: "allow" as const },
      { label: "Device", value: "Unmanaged", tone: "deny" as const },
      { label: "Disk encryption", value: "Off", tone: "deny" as const },
      { label: "AV definitions", value: "42 days old", tone: "deny" as const },
    ],
  },
];

/* Kept for the closing line under the switch. */
export const MISSES = [
  {
    Icon: IdentificationBadge,
    title: "The credential that outlived the employment",
    body: "An offboarded contractor's account was disabled in the directory on Friday. The service account they were also using was not. Every credential presented on Monday is valid. Only the context — an access window that ended with the engagement — catches it.",
  },
  {
    Icon: MapPin,
    title: "The session in two countries",
    body: "A user authenticates from Pune at 09:14 and again from another continent at 09:41. Both logins are legitimate on their own. The sequence is not physically possible, and only a system watching location across requests will notice.",
  },
  {
    Icon: UsersThree,
    title: "The shared login",
    body: "One set of credentials, four people on a BPO floor, four concurrent sessions. Every one of them authenticates correctly. The audit trail becomes worthless the moment you cannot say which human did which thing.",
  },
  {
    Icon: Desktop,
    title: "The personal laptop on the finance app",
    body: "A valid user, a valid password, a valid OTP — on an unmanaged device with no disk encryption and an antivirus definition file six weeks old. Authentication has no opinion about this. Context does.",
  },
];

export type Outcome = "allow" | "stepup" | "restrict" | "deny";

export const OUTCOMES: {
  id: Outcome;
  name: string;
  body: string;
  links?: { label: string; href: string }[];
}[] = [
  {
    id: "allow",
    name: "Allow",
    body: "Conditions met. The user does not see anything happen, which is the point — contextual access is invisible until something is off.",
  },
  {
    id: "stepup",
    name: "Step up",
    body: "Conditions partially met, or the request is unusual but plausible. The user clears one additional factor and continues. Legitimate work is not blocked; it is verified.",
    links: [{ label: "Multi-factor authentication", href: "/platform/mfa" }],
  },
  {
    id: "restrict",
    name: "Restrict",
    body: "Identity is trusted, the circumstances are not. Access continues at reduced depth: fewer applications reachable, clipboard and download controls applied, or a browser-only session with no local data. A personal device gets the email client, not the production database.",
    links: [
      { label: "Endpoint controls", href: "/platform/endpoint-controls" },
      { label: "Secure enterprise browser", href: "/platform/secure-browser" },
    ],
  },
  {
    id: "deny",
    name: "Deny",
    body: "The request fails a hard condition — a location outside the geofence, an expired access window, a device that cannot be identified. Logged with the reason, so the help-desk call takes thirty seconds instead of thirty minutes.",
  },
];

/* S5 — THE TWO LOCATION CONTROLS, and they are not the same thing.

   Corrected 26 Aug 2026 after the distinction was pointed out: an
   earlier version of this page filed country, region and radius
   together as three "geofencing tiers", which is wrong and is the
   confusion the whole category makes.

   GEO-BINDING binds access to a jurisdiction — a country or a state.
   It is a list, it is about law and operations, and it is what a
   regulator asks about.

   GEOFENCING restricts access to an AREA — a radius drawn around a
   physical site. It is a shape on a map, it is about premises, and it
   is what a plant manager asks about.

   Keep them separate everywhere on this page. A country list is not a
   fence, and a fence is not a jurisdiction; treating them as one
   control is how a buyer ends up believing a country rule will keep
   contractors off the plant floor. */
export const GEO_CONTROLS = [
  {
    Icon: GlobeHemisphereEast,
    kind: "Geo-binding",
    name: "Country",
    body: "Access bound to your operating countries; every other origin denied. One rule, an immediate reduction in attack surface, and the one a regulator recognises.",
  },
  {
    Icon: Buildings,
    kind: "Geo-binding",
    name: "Region or state",
    body: "The same binding at state granularity, for organisations whose operations or data-handling obligations differ by state.",
  },
  {
    Icon: MapPin,
    kind: "Geofencing",
    name: "Radius around a site",
    body: "An area drawn on a map — plant floors, branch networks, secure rooms, campus deployments. Access to the operational systems happens on site, or it does not happen.",
  },
];

/* S10 — the recipes. Highest-utility content on the page: a reader can
   take these into a console and write them.

   Each one now carries the SHAPE of the policy as well as the prose —
   who it applies to, the conditions on it, and what it does — because
   that shape is what a reader is going to have to reproduce, and a
   paragraph makes them extract it themselves. Rendered as chips, a
   recipe reads the way it would look in the console.

   NOT a Q&A triptych, which was considered: these are configurations,
   not questions, and the page already carries one chat-style component
   in ChatFaq. Two would read as a house style rather than a choice. */
export const POLICIES = [
  {
    Icon: Clock,
    title: "Contractor, time-boxed",
    chips: [{ k: "Group", v: "contractors" }, { k: "Window", v: "Mon–Fri, 09:00–18:00" }, { k: "Expires", v: "engagement end date" }, { k: "Device", v: "managed or passing" }],
    then: "Outside the window: deny, not step-up",
    body: "Group: contractors. Window: weekday business hours, expiring on the engagement end date. Device: managed, or passing posture. Anything outside the window is denied rather than escalated — a contractor at midnight is not a step-up case.",
  },
  {
    Icon: UsersThree,
    title: "Shared-credential shutdown",
    chips: [{ k: "Scope", v: "all identities" }, { k: "Sessions", v: "one at a time" }, { k: "Second login", v: "displace or refuse" }],
    then: "Every action attributable to a person",
    body: "One active session per identity. A second concurrent login either displaces the first or is refused. Ends shared-login sprawl on BPO and shop floors, and makes the audit trail attributable to a person.",
  },
  {
    Icon: Desktop,
    title: "BYOD containment",
    chips: [{ k: "Device", v: "unmanaged" }, { k: "Session", v: "browser-only" }, { k: "Clipboard", v: "blocked" }, { k: "Download", v: "blocked" }],
    then: "Managed device: full access, same user",
    body: "Unmanaged device: access permitted, but browser-only, with clipboard and download controls and no local data at rest. Managed device: full access. Same user, same credentials, two different sessions.",
  },
  {
    Icon: UserGear,
    title: "Admin out-of-hours",
    chips: [{ k: "Role", v: "administrative" }, { k: "Target", v: "production" }, { k: "Time", v: "outside business hours" }],
    then: "Allowed, with step-up and session recording",
    body: "Administrative roles reaching production outside business hours: allowed, with step-up MFA and privileged session recording on. The work is not blocked; it is witnessed.",
    links: [{ label: "Privileged access", href: "/solutions/privileged-access" }],
  },
  {
    Icon: Detective,
    title: "Third-party vendor, scoped",
    chips: [{ k: "Group", v: "vendor" }, { k: "Apps", v: "named only" }, { k: "Source", v: "declared IP range" }, { k: "Window", v: "maintenance only" }],
    then: "Application access, never network access",
    body: "Vendor group, restricted to named applications only, from a declared IP range, inside a stated maintenance window. No network access — application access. The vendor never sees anything they were not scoped to.",
    links: [{ label: "Third-party and vendor access", href: "/solutions/third-party-access" }],
  },
  {
    Icon: ShieldWarning,
    title: "Country binding, with an exception path",
    chips: [{ k: "Bound to", v: "operating countries" }, { k: "Travel", v: "time-limited exception" }, { k: "Expiry", v: "automatic" }],
    then: "The policy itself is never edited",
    body: "Access bound to your operating countries. Travel handled by a time-limited exception on the user's group rather than by disabling the policy — so the exception expires by itself and appears in the audit record.",
    links: [{ label: "Geo-binding and geofencing", href: "#geofencing" }],
  },
];

/* S9 — the comparison table. Borrowed from the category's SEO furniture
   and made honest: we do not claim full ABAC, and the "fails when" row
   names our own failure mode rather than only theirs. */
export const COMPARISON = {
  /* SPELT OUT, because a page that has spent ten sections explaining
     itself in plain language should not suddenly assume four acronyms.
     The short form stays first — it is what someone searching for a
     comparison typed — and the expansion sits under it. */
  columns: [
    { short: "RBAC", long: "Role-based access control" },
    { short: "ABAC", long: "Attribute-based access control" },
    { short: "PBAC", long: "Policy-based access control" },
    { short: "Contextual", long: "Role plus circumstance — this page" },
  ],
  rows: [
    {
      label: "Decides on",
      cells: [
        "The role assigned to the user",
        "Attributes of user, resource and environment",
        "Centrally authored policy statements",
        "Role plus the circumstances of the request",
      ],
    },
    {
      label: "Answers",
      cells: [
        "What may this role reach?",
        "Do these attributes satisfy the rule?",
        "Does this request match policy?",
        "Should this request, now, from here, be honoured?",
      ],
    },
    {
      label: "Re-checks after login",
      cells: [
        "No",
        "Depends on implementation",
        "Depends on implementation",
        "Yes — device conditions re-evaluated during the session",
      ],
    },
    {
      label: "Outcomes",
      cells: ["Allow / deny", "Allow / deny", "Allow / deny", "Allow / step up / restrict / deny"],
    },
    {
      label: "Admin burden",
      cells: [
        "Low, until roles multiply",
        "High — attribute governance",
        "Moderate to high — policy authoring",
        "Moderate — conditions attach to existing groups",
      ],
    },
    {
      label: "Fails when",
      cells: [
        "A valid role is used in an invalid situation",
        "Attribute data is stale or incomplete",
        "Policies conflict or go unmaintained",
        "A signal is unavailable — policy must state a default",
      ],
    },
  ],
};

/* S12 — the setup sequence, rendered as the rotating dial
   (components/home2/ScrollSteps.tsx). It is the one genuine ordered
   sequence on this page: every other list here is a set, and numbering
   a set invents an order that does not exist.

   Step two used to say "write the geofence first" and then describe
   your operating countries, which is geo-BINDING — the confusion this
   page exists to correct, committed by the page itself. Fixed. */
export const SETUP_STEPS = [
  {
    icon: UsersThree,
    title: "Import the structure you already have",
    body: "Roles and groups come from your directory. You are adding conditions to an existing shape, not rebuilding one.",
  },
  {
    icon: GlobeHemisphereEast,
    title: "Bind to your operating countries",
    body: "It is the one rule every organisation can write from memory, and it is the highest yield for the least argument. The geofence around a site comes later, when you know which sites need one.",
  },
  {
    icon: SlidersHorizontal,
    title: "Add the second signal",
    body: "Time or device class. Two signals cover most of the real risk. Five is where you end up, not where you start.",
  },
  {
    icon: ShieldWarning,
    title: "Set the default",
    body: "Decide what happens when a signal is unavailable — an unresolvable IP, a device that will not report posture. This is the step most teams skip, and the one that decides whether the policy enforces anything at all.",
  },
];

export const FAQ = [
  {
    q: "What is contextual access control?",
    a: "Access control that evaluates the circumstances of each request — source, location, time, device and role — alongside the identity, and decides whether to allow it, require additional verification, reduce what is reachable, or deny it.",
  },
  {
    q: "How is it different from RBAC?",
    a: "RBAC decides what a role is permitted to reach. Contextual access decides whether a particular request should be honoured. Roles remain the input; conditions sit on top of them.",
  },
  {
    q: "Is contextual access the same as adaptive authentication?",
    a: "They overlap and are not identical. Adaptive authentication changes how hard it is to log in. Contextual access governs what happens after that too — how much is reachable, and what happens if conditions change while the session is open.",
  },
  {
    q: "What is geofencing in access control?",
    a: "An area restriction: you draw a boundary — typically a radius around a site — and access is permitted inside it and denied or challenged outside it, regardless of credential validity. It is about premises, not jurisdictions.",
  },
  {
    q: "How is geofencing different from geo-binding?",
    a: "Geofencing restricts access to an area you draw on a map. Geo-binding ties access to a jurisdiction — a country or a state — as a list rather than a shape. A country list will not keep a contractor off the plant floor, and a radius around the plant says nothing about which countries your data may be reached from. Most policies use both.",
  },
  {
    q: "How accurate is geofencing and geo-binding?",
    a: "Both resolve location from the IP address, which is strong signal and not proof. A commercial VPN or a residential proxy can present an address inside a permitted country or near a site. That is exactly why location never stands alone here: a request that clears it still has to satisfy device binding, posture and role conditions.",
  },
  {
    q: "What happens if someone travels?",
    a: "A time-limited exception on their group, with an end date, plus step-up MFA on the first request from the new location. The exception expires by itself and shows up in the audit record. The policy itself is never edited for a trip.",
  },
  {
    q: "Does it slow users down?",
    a: "It is invisible when conditions are normal, which is most of the time. Friction appears only when something is genuinely unusual, and usually as one additional factor rather than a refusal.",
  },
  {
    q: "Can policies apply to some applications and not others?",
    a: "Yes. Conditions attach per application group, so a public intranet page and a production database can carry entirely different requirements for the same user.",
  },
  {
    q: "What if the device cannot report its posture?",
    a: "Policy states the default. Most organisations treat an unreportable device as unmanaged and hand it the restricted session rather than denying outright.",
  },
  {
    q: "Does this need an agent?",
    a: "Device-based conditions need the agent, since posture cannot be established without it. IP, geolocation, time and role conditions work on clientless access too, at reduced depth.",
  },
  {
    q: "Can I geofence down to a specific office or plant?",
    a: "Yes — that is what geofencing is for. A radius around the site restricts access to the area itself, which is a different control from binding access to the country the site sits in.",
  },
  {
    q: "How does this help with DPDP or RBI expectations?",
    a: "It produces the two things access-control clauses ask for: enforcement of least privilege by condition, and a per-decision evidence trail naming the condition that applied. It supports demonstrating a control; it does not by itself discharge an obligation.",
  },
];

/* The cards variant of IzRelatedRail wants a descriptor per card — that
   line is what earns the click, and a grid of bare titles is a list of
   things the reader has to guess at. Four, not seven: the rail renders
   four across, and a fifth wraps to a second row holding three gaps. */
export const RELATED = [
  {
    label: "Device posture check",
    href: "/platform/device-posture",
    desc: "The 25 health checks behind one of the five signals, and what each one reads.",
  },
  {
    label: "Device binding",
    href: "/platform/device-binding",
    desc: "How a session gets tied to an approved, certificated machine in the first place.",
  },
  {
    label: "The Trust Engine",
    href: "/platform/trust-engine",
    desc: "The policy engine these conditions are written into, seen from the console side.",
  },
  {
    label: "Compliance and regulatory",
    href: "/solutions/compliance",
    desc: "What an auditor asks for, and which of these decisions answer it.",
  },
];

/* S11 — what the auditor actually reads.

   The section claimed the log names the condition; it did not show one,
   which is the same failure the page criticises its competitors for.
   These are the five decisions the interactive produces, in the shape
   they leave the platform in.

   A ROTATING DIAL WAS CONSIDERED AND REJECTED for this section: the
   dial (components/home2/ScrollSteps.tsx) is a scroll-pinned sequence
   for a how-it-works, and a log is not a sequence — it is a record, and
   the only convincing way to show a record is to show the record. The
   dial also pins the viewport for several screens, which this page
   cannot afford at section eleven of fourteen. */
export const LOG_LINES = [
  {
    t: "09:02:14",
    sky: "dawn" as const,
    verdict: "allow" as const,
    who: "sophia.s@veno.co.in",
    photo: "/people/sophia-s-256.webp",
    app: "Finance Portal",
    appLogo: "sap",
    reason: "all five conditions matched",
  },
  {
    t: "11:40:07",
    sky: "day" as const,
    verdict: "restrict" as const,
    who: "alen.joseph@veno.co.in",
    photo: "/people/alen-joseph-256.webp",
    app: "prod-bastion",
    appLogo: null,
    reason: "posture: firewall disabled mid-session",
  },
  {
    t: "14:18:55",
    sky: "day" as const,
    verdict: "deny" as const,
    who: "arjun.m@veno.co.in",
    photo: "/people/arjun-m-256.webp",
    app: "Finance Portal",
    appLogo: "sap",
    reason: "location: origin outside bound countries",
  },
  {
    t: "16:20:31",
    sky: "dusk" as const,
    verdict: "stepup" as const,
    who: "sophia.s@veno.co.in",
    photo: "/people/sophia-s-256.webp",
    app: "Salesforce",
    appLogo: "salesforce",
    reason: "network: device moved to an unrecognised network",
  },
  {
    t: "23:41:02",
    sky: "night" as const,
    verdict: "stepup" as const,
    who: "neha.v@veno.co.in",
    photo: "/people/neha-v-256.webp",
    app: "Design Library",
    appLogo: "figma",
    reason: "access window: request outside the group's hours",
  },
];

export const LOG_FACTS = [
  { n: "202", l: "event log types" },
  { n: "7", l: "SIEM export formats" },
  { n: "1", l: "condition named per decision" },
];
