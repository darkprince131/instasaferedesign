/* ============================================================
   The line-art plate library — 34 traced isometric blueprint scenes.

   Source: user-generated rasters traced to SVG (trace_illus.py), baked
   by lib/scripts/bake-lineart.mjs into public/lineart/<slug>.svg. Each
   entry here is the plate's viewBox (the box LineArt reserves before
   the file arrives, so nothing shifts) and its alt text.

   `use` is a placement note, not a binding: where the plate is wired
   today, or the page it was drawn for if it is still on the shelf. The
   catalogue at /dev/lineart shows every plate in both themes.

   Two rules carried over from the outcomes system:
     · the plate depicts the NOUN a section is about, not a process;
     · never the same plate twice inside one cluster (the 14 solution
       pages are one cluster, the 16 industry pages another).
   ============================================================ */

/* CACHE BUSTER. next.config serves everything under public/*.svg with
   `max-age=2592000`, and these files are not content-hashed, so a
   re-baked plate would keep showing a returning visitor the old drawing
   for up to thirty days. LineArt appends this to the request, so a new
   revision is a new URL. BUMP IT whenever public/lineart/*.svg changes.

   r2 · 2026-09-07 — compass glyph removed from 17 plates, 26 recropped
   to their ink. */
export const PLATE_REV = "r2";

export type Plate = {
  w: number;
  h: number;
  alt: string;
  /** where it is used, or what it was drawn for */
  use: string;
};

export const PLATES = {
  /* ---------- general ---------- */
  "access-corridor-city": {
    w: 1672,
    h: 941,
    alt: "One lit corridor across a night city, from a person on the street to a single office door, checked ALLOW, DEVICE OK and MFA PASS along the way",
    use: "/solutions/hybrid-work · outcomes",
  },
  "armoured-porch": {
    w: 1243,
    h: 897,
    alt: "A brick building marked EST. 2004 · UNMODIFIED with a modern security porch bolted onto its front door",
    use: "/solutions/legacy-apps · plain answer",
  },
  "browser-chassis": {
    w: 1497,
    h: 915,
    alt: "A browser window opened to show the machinery inside it: clipboard valve, download gate, devtools lock, watermark plate, MFA ignition and a policy dial",
    use: "/solutions/vdi-alternative · outcomes",
  },
  "browser-only-doorway": {
    w: 1035,
    h: 857,
    alt: "A person walking through a doorway shaped like a browser window at https://access.granted, discarded installer boxes beside it",
    use: "/industries/real-estate · outcomes",
  },
  "door-not-keys": {
    w: 1379,
    h: 906,
    alt: "An entrance with one open, lit door beside a wall board of unused keys",
    use: "/solutions/mergers-acquisitions · outcomes",
  },
  "glass-session-room": {
    w: 1046,
    h: 866,
    alt: "A person working inside a glass room, a camera cube above them and a panel of session controls beside it: RECORD, WATERMARK, CLIPBOARD, DOWNLOAD",
    use: "/solutions/compliance · outcomes; /clientless-remote-access · outcomes",
  },
  "know-have-are": {
    w: 1672,
    h: 941,
    alt: "Three panels: KNOW, a passphrase; HAVE, a phone and a hardware key; ARE, a fingerprint",
    use: "shelf · multi-factor authentication",
  },
  "master-switch": {
    w: 1517,
    h: 941,
    alt: "One access breaker switch wired to fifteen systems, every one reading STATUS: REVOKED",
    use: "shelf · offboarding, identity",
  },
  "named-cards-vault": {
    w: 1672,
    h: 941,
    alt: "A queue of named request cards feeding a sealed database vault; a SHARED_ADMIN card rejected into the bin",
    use: "/solutions/database-access · outcomes",
  },
  "password-tangle": {
    w: 1293,
    h: 877,
    alt: "A person dragging a giant tangled ball of keys and password notes",
    use: "shelf · single sign-on",
  },
  "phish-dead-end": {
    w: 1422,
    h: 897,
    alt: "A hooded figure with a stolen key card at a restricted door; the second factor is missing and the door stays shut",
    use: "shelf · multi-factor authentication",
  },
  "platform-cutaway-tower": {
    w: 1137,
    h: 941,
    alt: "A four-storey building cut open, floors labelled IDENTITY, DEVICE, NETWORK and APPLICATION, with one orange lift running through every floor",
    use: "/what-is-zero-trust · outcomes",
  },
  "plug-rail": {
    w: 1650,
    h: 754,
    alt: "A power rail with sockets labelled DIRECTORY, IDP, SIEM, CLOUD, DB and APPS, and a hand plugging one in",
    use: "/craft-a-zero-trust-strategy · outcomes",
  },
  "request-corridor": {
    w: 1340,
    h: 831,
    alt: "A corridor of checkpoint arches — DIRECTORY, PASSWORD+MFA, DEVICE, CONTEXT, CONNECT — in front of one lit doorway",
    use: "/solutions/legacy-apps · outcomes",
  },
  "seven-shelves": {
    w: 581,
    h: 1433,
    alt: "A tall glass cabinet with seven shelves: FQDN, WEB, RDP, SSH, VNC, DB and WFS",
    use: "shelf · application access (portrait)",
  },
  "six-dial-control": {
    w: 1313,
    h: 777,
    alt: "A wall control panel of six dials — CLIPBOARD, WATERMARK, NET FILTER, APP FILTER, BROWSER, TIMEOUT — with a hand turning one",
    use: "shelf · endpoint controls",
  },
  "three-principles": {
    w: 1536,
    h: 857,
    alt: "Three framed plates: VERIFY EXPLICITLY, a request under a magnifier; LEAST PRIVILEGE, a wall of lockers with one open; ASSUME BREACH, a ship with one sealed bulkhead",
    use: "/solutions/compliance · plain answer",
  },
  "two-corridors": {
    w: 1672,
    h: 941,
    alt: "Two office towers side by side: VPN, with open access and lateral movement across every floor; ZTNA, with a single checkpoint and isolated access to each floor",
    use: "/solutions/vpn-alternative · outcomes",
  },
  "vault-grade-gate": {
    w: 1531,
    h: 885,
    alt: "A vault door with a hardware key reader, a recording camera and reel, and an access-window clock; SESSION 0042 · RECORDED on the floor plate",
    use: "/industries/banking · outcomes",
  },
  "work-in-bubble": {
    w: 1217,
    h: 830,
    alt: "A complete office sealed inside a bubble sitting on a personal phone",
    use: "/solutions/hybrid-work · plain answer",
  },

  /* ---------- industry ---------- */
  "dark-city": {
    w: 1672,
    h: 941,
    alt: "A night city scanned by drones that report NO RESPONSE; one lit window answers only its own visitor",
    use: "/industries/logistics · outcomes",
  },
  "dark-pipeline": {
    w: 1412,
    h: 879,
    alt: "A factory pipeline from GIT through CI, STAGE and PROD, sealed from the outside; the external scan finds nothing",
    use: "/solutions/devops-security · plain answer",
  },
  "hdr-bpo": {
    w: 1488,
    h: 921,
    alt: "A central secure exchange feeding rows of work-from-home seats",
    use: "/industries/bpo · outcomes",
  },
  "hdr-education": {
    w: 1448,
    h: 1086,
    alt: "A campus with the learning management system as its central nerve, sealed assessment rooms and two-factor entry",
    use: "/industries/education · outcomes",
  },
  "hdr-energy": {
    w: 1448,
    h: 1086,
    alt: "Three field substations with remote terminal units and protection relays, each reached only through a governed data tunnel with session recording on",
    use: "/industries/energy-utilities · outcomes",
  },
  "hdr-fintech": {
    w: 1655,
    h: 885,
    alt: "A payment deployment pipeline sealed from the outside — EXTERNAL SCAN: NO VISIBILITY, NO ACCESS — with PCI DSS due diligence at the gate",
    use: "/industries/fintech · outcomes",
  },
  "hdr-government": {
    w: 1448,
    h: 1086,
    alt: "A colonnade of policy pillars every entity passes before access is granted, marked NIST 800-207 and CERT-In",
    use: "/industries/government-psu · outcomes",
  },
  "hdr-healthcare": {
    w: 1672,
    h: 941,
    alt: "A hospital cut open: ambulance bay, ward floors, EHR terminals, device vendor access, an imaging service bay and a records vault at the deepest trust zone",
    use: "/industries/healthcare-pharma · outcomes",
  },
  "hdr-insurance": {
    w: 1672,
    h: 941,
    alt: "A policy fabric: a ring of checkpoints around consent, purpose, residency, vendors and disposal, with one governed access thread running through",
    use: "/industries/insurance · outcomes",
  },
  "hdr-itites": {
    w: 1657,
    h: 808,
    alt: "Isolated client project partitions inside one standardised audit environment: zero cross-client access, immutable workpaper logs",
    use: "/industries/it-ites · outcomes",
  },
  "hdr-manufacturing": {
    w: 1672,
    h: 941,
    alt: "A plant where the control panel is the only access point; OEM and utility support reach the maintenance bay by just-in-time access with auto-expiry",
    use: "/industries/manufacturing · outcomes",
  },
  "hdr-nbfc": {
    w: 1672,
    h: 941,
    alt: "A bank vault and teller network with a sealed third-party vendor access zone: session recording on, no internet, no direct database access, RBI and PCI DSS at the door",
    use: "/industries/nbfc · outcomes",
  },
  "mfa-everywhere": {
    w: 1413,
    h: 717,
    alt: "A phone MFA prompt at the centre, wired to every entry point around it, RADIUS included",
    use: "shelf · multi-factor authentication",
  },
  "one-front-desk": {
    w: 1374,
    h: 863,
    alt: "A single reception desk marked ACCESS CONTROL in front of a city of data-centre, AWS, Azure, SaaS and Oracle towers",
    use: "/solutions/secure-cloud-access · plain answer",
  },
} satisfies Record<string, Plate>;

export type PlateSlug = keyof typeof PLATES;
export const PLATE_SLUGS = Object.keys(PLATES) as PlateSlug[];
