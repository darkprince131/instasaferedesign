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

/* S3 — the four requests. Every one authenticates correctly, which is
   the whole point: this is the section that answers "why should I care"
   before the page starts naming features. */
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
   take these into a console and write them. */
export const POLICIES = [
  {
    Icon: Clock,
    title: "Contractor, time-boxed",
    body: "Group: contractors. Window: weekday business hours, expiring on the engagement end date. Device: managed, or passing posture. Anything outside the window is denied rather than escalated — a contractor at midnight is not a step-up case.",
  },
  {
    Icon: UsersThree,
    title: "Shared-credential shutdown",
    body: "One active session per identity. A second concurrent login either displaces the first or is refused. Ends shared-login sprawl on BPO and shop floors, and makes the audit trail attributable to a person.",
  },
  {
    Icon: Desktop,
    title: "BYOD containment",
    body: "Unmanaged device: access permitted, but browser-only, with clipboard and download controls and no local data at rest. Managed device: full access. Same user, same credentials, two different sessions.",
  },
  {
    Icon: UserGear,
    title: "Admin out-of-hours",
    body: "Administrative roles reaching production outside business hours: allowed, with step-up MFA and privileged session recording on. The work is not blocked; it is witnessed.",
    links: [{ label: "Privileged access", href: "/solutions/privileged-access" }],
  },
  {
    Icon: Detective,
    title: "Third-party vendor, scoped",
    body: "Vendor group, restricted to named applications only, from a declared IP range, inside a stated maintenance window. No network access — application access. The vendor never sees anything they were not scoped to.",
    links: [{ label: "Third-party and vendor access", href: "/solutions/third-party-access" }],
  },
  {
    Icon: ShieldWarning,
    title: "Country binding, with an exception path",
    body: "Access bound to your operating countries. Travel handled by a time-limited exception on the user's group rather than by disabling the policy — so the exception expires by itself and appears in the audit record.",
    links: [{ label: "Geo-binding and geofencing", href: "#geofencing" }],
  },
];

/* S9 — the comparison table. Borrowed from the category's SEO furniture
   and made honest: we do not claim full ABAC, and the "fails when" row
   names our own failure mode rather than only theirs. */
export const COMPARISON = {
  columns: ["RBAC", "ABAC", "PBAC", "Contextual access"],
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

export const SETUP_STEPS = [
  {
    title: "Import the structure you already have",
    body: "Roles and groups come from your directory. You are adding conditions to an existing shape, not rebuilding one.",
  },
  {
    title: "Write the geofence first",
    body: "It is the one policy every organisation can write from memory — your operating countries — and it is the highest yield for the least argument.",
  },
  {
    title: "Add the second signal",
    body: "Time or device class. Two signals cover most of the real risk. Five is where you end up, not where you start.",
  },
  {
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
