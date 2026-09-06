"use client";

/* The component ships its own sheet — IzAvatar renders in consoles on
   pages that never imported izavatar.css (the ZTNA hero among them),
   where the avatar was collapsing to a 0x0 box. Same arrangement as
   IzSideNav: a component that can appear anywhere carries its styles. */
import "./izavatar.css";

/* ============================================================
   IzUsers — the people the whole site talks about.

   One registry, imported everywhere a person appears: the end-user
   portal, the admin console, access logs, MFA examples. Before this,
   every component invented its own cast (Arjun Mehta here, anita.r
   there) and the site read like four different products.

   The avatar is drawn by default: a rounded plate, the doorway-portal
   arch from the hero at low opacity, and the monogram over it. Tints
   stay inside the token world — accent, and two neutral steps —
   because three rainbow avatars would break the one-orange rule on a
   page that already spends its colour budget on the CTA.

   A person with a `photo` shows the photograph instead, inside the
   same plate, so a photographed person and a drawn one still sit in
   one row without one of them looking like a different component.
   Photos are opt-in per person; nothing breaks while the rest of the
   cast has none.
   ============================================================ */

export type IzUserApp = {
  /** file in /public/logos/integrations, without .svg */
  logo: string;
  name: string;
  /** protocol / surface shown under the name */
  kind: string;
};

export type IzUser = {
  id: string;
  name: string;
  initials: string;
  /** portal login handle */
  handle: string;
  email: string;
  role: string;
  group: string;
  /** which avatar tint: accent | ink | mute */
  tint: "accent" | "ink" | "mute";
  /** portrait in /public/people. Where one exists the avatar shows the
      photograph and the drawn plate becomes its frame; without one the
      monogram mark is unchanged, so the cast can be photographed one
      person at a time. */
  photo?: string;
  /** Kept out of the end-user portal's "signed in as" switcher. The
      switcher is a three-tab row that already fits a phone; these two
      exist so scenes that need a contractor, a leaver or a fourth face
      can pull a real person instead of inventing one. */
  extra?: boolean;
  /** Not your staff. A third party whose device you do not manage and
      whose email is on somebody else's domain — the third-party-access
      scenes need a face that a reader can tell apart from the cast at a
      glance, and the flag is what lets a scene say so without hard-
      coding four ids. Implies `extra`; never in the portal switcher. */
  external?: boolean;
  device: { host: string; os: string; make: string; model: string; registered: string };
  webApps: IzUserApp[];
  netApps: { name: string; kind: string }[];
  recent: { app: string; at: string }[];
};

export const IZ_USERS: IzUser[] = [
  {
    id: "alen",
    name: "Alen Joseph",
    initials: "AJ",
    handle: "alen.joseph",
    email: "alen.joseph@veno.co.in",
    role: "Infrastructure Engineer",
    group: "it-operations",
    tint: "accent",
    photo: "/people/alen-joseph-256.webp",
    device: { host: "DESKTOP-16MTL6M", os: "Windows 11 Pro", make: "Dell Inc.", model: "Latitude 7490", registered: "2026-07-01 12:44 IST" },
    webApps: [
      { logo: "aws", name: "Amazon Web Services", kind: "SAML" },
      { logo: "azure", name: "Microsoft Azure", kind: "SAML" },
      { logo: "github", name: "GitHub", kind: "OIDC" },
      { logo: "jenkins", name: "Jenkins", kind: "SAML" },
      { logo: "docker", name: "Docker Hub", kind: "OIDC" },
      { logo: "servicenow", name: "ServiceNow", kind: "SAML" },
      { logo: "slack", name: "Slack", kind: "OIDC" },
      { logo: "microsoft-365", name: "Microsoft 365", kind: "SAML" },
    ],
    netApps: [
      { name: "prod-bastion", kind: "SSH · 22" },
      { name: "build-farm", kind: "RDP · 3389" },
      { name: "metrics-db", kind: "TCP · 5432" },
    ],
    recent: [
      { app: "prod-bastion", at: "18:51:04 IST" },
      { app: "Amazon Web Services", at: "18:50:14 IST" },
      { app: "GitHub", at: "18:42:37 IST" },
    ],
  },
  {
    id: "sophia",
    name: "Sophia S",
    initials: "SS",
    handle: "sophia.s",
    email: "sophia.s@veno.co.in",
    role: "Finance Systems Lead",
    group: "finance",
    tint: "ink",
    photo: "/people/sophia-s-256.webp",
    device: { host: "DESKTOP-7EJKLOP", os: "Windows 11 Pro", make: "Dell Inc.", model: "Latitude 5411", registered: "2026-07-01 12:24 IST" },
    webApps: [
      { logo: "salesforce", name: "Salesforce", kind: "SAML" },
      { logo: "sap", name: "SAP", kind: "SAML" },
      { logo: "oracle", name: "Oracle", kind: "SAML" },
      { logo: "quickbooks", name: "QuickBooks", kind: "OIDC" },
      { logo: "docusign", name: "DocuSign", kind: "SAML" },
      { logo: "hubspot", name: "HubSpot", kind: "OIDC" },
      { logo: "zoom", name: "Zoom", kind: "SAML" },
      { logo: "microsoft-365", name: "Microsoft 365", kind: "SAML" },
    ],
    netApps: [
      { name: "erp-frontend", kind: "TCP · 8443" },
      { name: "reports-db", kind: "TCP · 1521" },
    ],
    recent: [
      { app: "SAP", at: "18:47:52 IST" },
      { app: "erp-frontend", at: "18:31:09 IST" },
      { app: "Salesforce", at: "17:58:22 IST" },
    ],
  },
  {
    id: "olive",
    name: "Olive Ketta",
    initials: "OK",
    handle: "olive.ketta",
    email: "olive.ketta@veno.co.in",
    role: "Brand & Design",
    group: "marketing",
    tint: "mute",
    device: { host: "DARKPRINCEPC", os: "Windows 11 Home", make: "LENOVO", model: "81LK", registered: "2026-06-26 15:56 IST" },
    webApps: [
      { logo: "figma", name: "Figma", kind: "OIDC" },
      { logo: "adobe", name: "Adobe", kind: "SAML" },
      { logo: "canva", name: "Canva", kind: "OIDC" },
      { logo: "miro", name: "Miro", kind: "SAML" },
      { logo: "notion", name: "Notion", kind: "OIDC" },
      { logo: "dropbox", name: "Dropbox", kind: "SAML" },
      { logo: "google", name: "Google Workspace", kind: "SAML" },
      { logo: "workday", name: "Workday", kind: "SAML" },
    ],
    netApps: [{ name: "asset-store", kind: "SMB · 445" }],
    recent: [
      { app: "Figma", at: "18:44:31 IST" },
      { app: "asset-store", at: "18:12:05 IST" },
      { app: "Adobe", at: "16:20:48 IST" },
    ],
  },
  /* ---------- the two people the cast was missing ----------
     Every scene about offboarding, contractors or step-up needed a
     person who is NOT staff, and every scene about a directory needed
     a fourth face so a ring of three did not read as the whole
     company. Arjun is the contractor: an external domain, a narrow app
     list, and the identity that gets disabled in the lifecycle
     examples. Neha is the analyst who reads what the others do. */
  {
    id: "arjun",
    name: "Arjun M",
    initials: "AM",
    handle: "arjun.m",
    email: "arjun.m@ext.veno.co.in",
    role: "Contractor · Integrations",
    group: "contractors",
    tint: "mute",
    photo: "/people/arjun-m-256.webp",
    extra: true,
    device: { host: "LAPTOP-EXT-4K2", os: "Windows 11 Pro", make: "HP Inc.", model: "ProBook 450 G9", registered: "2026-07-14 10:12 IST" },
    webApps: [
      { logo: "jira", name: "Jira", kind: "SAML" },
      { logo: "slack", name: "Slack", kind: "OIDC" },
      { logo: "bitbucket", name: "Bitbucket", kind: "OIDC" },
      { logo: "zoom", name: "Zoom", kind: "SAML" },
      { logo: "notion", name: "Notion", kind: "OIDC" },
      { logo: "dropbox", name: "Dropbox", kind: "SAML" },
    ],
    netApps: [{ name: "staging-api", kind: "TCP · 8080" }],
    recent: [
      { app: "Jira", at: "18:39:12 IST" },
      { app: "staging-api", at: "18:20:47 IST" },
      { app: "Slack", at: "17:44:03 IST" },
    ],
  },
  {
    id: "neha",
    name: "Neha V",
    initials: "NV",
    handle: "neha.v",
    email: "neha.v@veno.co.in",
    role: "Security Analyst",
    group: "analysts",
    tint: "ink",
    photo: "/people/neha-v-256.webp",
    extra: true,
    device: { host: "DESKTOP-9QRT31", os: "Windows 11 Pro", make: "Dell Inc.", model: "Latitude 7440", registered: "2026-07-02 09:18 IST" },
    webApps: [
      { logo: "splunk", name: "Splunk", kind: "SAML" },
      { logo: "crowdstrike", name: "CrowdStrike", kind: "SAML" },
      { logo: "elastic", name: "Elastic", kind: "OIDC" },
      { logo: "servicenow", name: "ServiceNow", kind: "SAML" },
      { logo: "jira", name: "Jira", kind: "SAML" },
      { logo: "microsoft-365", name: "Microsoft 365", kind: "SAML" },
    ],
    netApps: [
      { name: "siem-console", kind: "TCP · 8089" },
      { name: "log-archive", kind: "SMB · 445" },
    ],
    recent: [
      { app: "Splunk", at: "18:52:39 IST" },
      { app: "siem-console", at: "18:48:11 IST" },
      { app: "CrowdStrike", at: "18:31:26 IST" },
    ],
  },
  /* ---------- the four externals ----------
     /solutions/third-party-access is the one page where the people are
     not staff, and the argument only lands if the reader can see that:
     a vendor domain, a laptop nobody here bought, and an app list that
     stops exactly where the engagement does. Each one carries ONLY the
     systems its scene puts in scope — the out-of-scope tiles in those
     scenes are deliberately absent from these records, so a scene
     cannot accidentally grant something by reading the registry.

     Fictional, and the domains say so. Faces are the head crops of the
     cutouts they appear in, so the console avatar and the photograph
     beside it are the same person. */
  {
    id: "ext-amc",
    name: "R. Iyer",
    initials: "RI",
    handle: "r.iyer",
    email: "r.iyer@amc-services.in",
    role: "AMC Engineer",
    group: "third-party",
    tint: "mute",
    photo: "/people/ext-amc-256.webp",
    extra: true,
    external: true,
    device: { host: "LAPTOP-AMC-4K2", os: "Windows 11 Pro", make: "Acer", model: "TravelMate P2", registered: "2026-09-01 09:04 IST" },
    webApps: [{ logo: "sap", name: "SAP", kind: "SAML" }],
    netApps: [{ name: "erp-frontend", kind: "TCP · 8443" }],
    recent: [
      { app: "erp-frontend", at: "09:41:22 IST" },
      { app: "SAP", at: "09:44:06 IST" },
      { app: "erp-frontend", at: "11:07:38 IST" },
    ],
  },
  {
    id: "ext-auditor",
    name: "M. Sundaram",
    initials: "MS",
    handle: "m.sundaram",
    email: "m.sundaram@auditfirm.in",
    role: "Statutory Auditor",
    group: "third-party",
    tint: "mute",
    photo: "/people/ext-auditor-256.webp",
    extra: true,
    external: true,
    device: { host: "LAPTOP-AUDIT-2J7", os: "Windows 11 Pro", make: "Lenovo", model: "ThinkPad E14", registered: "2026-09-01 10:22 IST" },
    webApps: [],
    netApps: [
      { name: "general-ledger", kind: "TCP · 8443" },
      { name: "reports-db", kind: "TCP · 1521" },
      { name: "access-review", kind: "TCP · 443" },
      { name: "policy-register", kind: "TCP · 443" },
      { name: "session-replay", kind: "TCP · 443" },
      { name: "audit-export", kind: "TCP · 443" },
    ],
    recent: [
      { app: "general-ledger", at: "10:31:14 IST" },
      { app: "access-review", at: "10:52:47 IST" },
      { app: "session-replay", at: "11:18:02 IST" },
    ],
  },
  {
    id: "ext-oem",
    name: "P. Nair",
    initials: "PN",
    handle: "p.nair",
    email: "p.nair@oem-support.in",
    role: "OEM Support",
    group: "third-party",
    tint: "mute",
    photo: "/people/ext-oem-256.webp",
    extra: true,
    external: true,
    device: { host: "LAPTOP-OEM-8N3", os: "Windows 11 Pro", make: "ASUS", model: "ExpertBook B1", registered: "2026-09-02 08:47 IST" },
    webApps: [],
    netApps: [
      { name: "plc-line-3", kind: "TCP · 102" },
      { name: "scada-hmi", kind: "RDP · 3389" },
      { name: "historian", kind: "TCP · 1433" },
      { name: "vendor-portal", kind: "TCP · 443" },
    ],
    recent: [
      { app: "plc-line-3", at: "14:02:19 IST" },
      { app: "scada-hmi", at: "14:09:53 IST" },
      { app: "historian", at: "14:16:31 IST" },
    ],
  },
  {
    id: "ext-dev",
    name: "J. Fernandes",
    initials: "JF",
    handle: "j.fernandes",
    email: "j.fernandes@devpartner.io",
    role: "Offshore Developer",
    group: "third-party",
    tint: "mute",
    photo: "/people/ext-dev-256.webp",
    extra: true,
    external: true,
    device: { host: "LAPTOP-DEV-7Q1", os: "Windows 11 Pro", make: "HP Inc.", model: "ProBook 440 G10", registered: "2026-08-28 19:35 IST" },
    webApps: [
      { logo: "bitbucket", name: "Bitbucket", kind: "OIDC" },
      { logo: "jira", name: "Jira", kind: "SAML" },
      { logo: "slack", name: "Slack", kind: "OIDC" },
    ],
    netApps: [{ name: "staging-api", kind: "TCP · 8080" }],
    recent: [
      { app: "staging-api", at: "07:12:44 IST" },
      { app: "Bitbucket", at: "07:20:09 IST" },
      { app: "Jira", at: "07:33:26 IST" },
    ],
  },
];

export const IZ_USER_BY_ID = Object.fromEntries(IZ_USERS.map((u) => [u.id, u])) as Record<string, IzUser>;

/* ---------- avatar ---------- */

type AvatarProps = {
  user: IzUser;
  /** rendered box in px */
  size?: number;
  className?: string;
};

/* The arch is the hero's doorway in miniature: a vertical slab with a
   half-round head, drawn once and reused at three rotations so the
   three avatars are siblings rather than three unrelated marks. */
const ARCH = "M20 44V30a12 12 0 0 1 24 0v14Z";

export function IzAvatar({ user, size = 36, className }: AvatarProps) {
  const base = `izav izav-${user.tint}${user.photo ? " izav-photo" : ""}`;
  return (
    <span
      className={className ? `${base} ${className}` : base}
      style={{ ["--izav-size" as string]: `${size}px` }}
      title={user.name}
    >
      <svg viewBox="0 0 64 64" aria-hidden="true" focusable="false">
        <rect className="izav-plate" x="0.5" y="0.5" width="63" height="63" rx="15" />
        <path className="izav-arch" d={ARCH} transform={`rotate(${user.tint === "ink" ? 180 : user.tint === "mute" ? 90 : 0} 32 32)`} />
      </svg>
      {user.photo ? (
        /* eslint-disable-next-line @next/next/no-img-element */
        /* NOT lazy: avatars render inside nested scroll containers (the
           console's own scrolling body), where a lazy image below the
           inner scroll position never enters the viewport and stays a
           blank box. Same trap as the logo marquee's clone row. */
        /* eslint-disable-next-line @next/next/no-img-element */
        <img className="izav-img" src={user.photo} alt="" decoding="async" />
      ) : (
        <span className="izav-mono">{user.initials}</span>
      )}
    </span>
  );
}
