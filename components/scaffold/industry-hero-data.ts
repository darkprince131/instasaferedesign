/* ============================================================
   industry-hero-data.ts — per-industry configuration for the
   full-bleed scaffold hero (IzIndustryHero).

   One record per industry page that has a traced hero plate in
   public/industries/hero/. All eleven industry pages have one.
   Any industry page NOT listed here falls back to the default
   `.izsc-hero` plus a static regulatory strip, so adding a plate is a
   one-record change with no component edits.

   THE PLATE IS A TRACED SVG (2026-09-04)
   --------------------------------------
   Each `plate` names a white-ink line drawing on TRANSPARENT ground,
   baked from the tracer's output by lib/scripts/bake-plates.mjs. The
   section paints `field` behind it, which is the whole recolour: one
   set of plates, any field colour, identical on paper and dark. The
   plate carries no grid of its own any more, so the CSS overlay grid
   runs at one pitch for every page.

   `pw` / `ph` are the plate's viewBox size. They go on the <img> as
   width/height so the browser knows the ratio before the file lands,
   and they are what the band's cover-crop scales against.

   HOW MUCH OF THE PLATE SHOWS
   ---------------------------
   The band is height-bound (industry-hero.css `.izih-plate`), not
   ratio-bound: the plate is cover-fitted and anchored to the bottom
   edge, so the SKY is what gets cropped, never the ground line. The
   default band is 46svh. `band` overrides it for the two tall-format
   plates (nbfc 2:1, fintech/insurance 2.33:1) whose towers start at
   6–15 % of the height and would otherwise be cut at the waist; a few
   extra svh keeps the crop in the crown, where the top fade dissolves
   it. Measured ink extents per plate are in the bake-day notes: bright
   ink starts 17–37 % down on the 3:1 plates and every plate keeps an
   ~8 % blank ground margin at the bottom, which is what the downward
   half of the parallax travel eats.

   `focus` is the horizontal anchor for the phone crop, as a percentage
   of the plate width. At phone width the band shows roughly a third of
   the plate, so this picks WHICH third. Default 50 %.

   `field` is the flat colour behind the plate. These hexes were sampled
   from the earlier JPEG plates' top rows and are kept as-is so the
   pages don't shift colour with the swap.

   NO VANITY NUMBERS. Client mandate: no endpoint counts, user counts
   or customer counts anywhere in this file. Proof items are capability
   and compliance facts only.
   ============================================================ */

import type { ArtKey } from "./cityart/specs";

export interface IndustryHero {
  /** Which generated skyline fills the plate. See cityart/specs.ts.
      Optional: CityArt is parked behind a flag, and the five verticals
      added 2026-09-06 have a traced plate but no city spec. */
  art?: ArtKey;
  /** Basename of the traced plate under /industries/hero/ (`.svg`). */
  plate: string;
  /** The plate's viewBox width and height. */
  pw: number;
  ph: number;
  /** Band height override (any CSS length; default 46svh). See the
      header note on how much of the plate shows. */
  band?: string;
  /** Horizontal crop anchor for the phone band, in % of plate width.
      Default 50. */
  focus?: number;
  /** Flat field colour behind and around the plate. Fixed in both themes. */
  field: string;
  /** Warm hue (maroon / wine / brown / rust). On paper the hero uses
      the deep tone and a white primary CTA for these — see
      IzIndustryHero's defaults. */
  warm?: boolean;
  eyebrow: string;
  h1: string;
  sub: string;
  /** Marquee proof items. Capability/compliance facts only. */
  proof: string[];
}

export const INDUSTRY_HERO: Record<string, IndustryHero> = {
  "/industries/nbfc": {
    art: "nbfc",
    plate: "nbfc",
    warm: true,
    focus: 42,
    pw: 1774,
    ph: 887,
    field: "#5C071C",
    eyebrow: "NBFC & Digital Lending",
    h1: "The vault is only as strong as its access.",
    sub: "RBI-aligned Zero Trust access for lending systems, vendors, and field teams. Every session is verified, recorded and time-bound.",
    proof: [
      "RBI Master Directions (NBFC)",
      "DPDP Act",
      "ISO 27001",
      "Vendor access time-boxed",
      "MFA everywhere",
    ],
  },

  "/industries/fintech": {
    art: "fintech",
    plate: "fintech",
    focus: 48,
    pw: 1914,
    ph: 822,
    field: "#034752",
    eyebrow: "Fintech",
    h1: "Move money fast. Move access faster.",
    sub: "Zero Trust access for payment infrastructure and engineering. Recorded sessions meet NPCI and PCI DSS expectations.",
    proof: [
      "RBI as applicable",
      "NPCI ecosystem",
      "PCI DSS",
      "DPDP Act",
      "SOC 2 expectations",
    ],
  },

  "/industries/insurance": {
    art: "insurance",
    plate: "insurance",
    focus: 46,
    pw: 1913,
    ph: 822,
    field: "#32015E",
    eyebrow: "Insurance",
    h1: "Every policy covered. Every session too.",
    sub: "IRDAI-aligned access governance over policy data, TPAs, and agent networks. Every request is verified.",
    proof: [
      "IRDAI guidelines",
      "DPDP Act",
      "ISO 27001",
      "TPA access governed",
      "Least privilege",
    ],
  },

  "/industries/it-ites": {
    art: "it-ites",
    plate: "it-ites",
    focus: 52,
    pw: 2172,
    ph: 724,
    field: "#1B3B85",
    eyebrow: "IT / ITES",
    h1: "Client trust, proven one project at a time.",
    sub: "Isolated client partitions and audit-ready trails, with no cross-client access. The model your auditors expect.",
    proof: [
      "Client-contractual controls",
      "ISO 27001",
      "SOC 2 expectations",
      "DPDP Act",
    ],
  },

  "/industries/manufacturing": {
    art: "manufacturing",
    plate: "manufacturing",
    warm: true,
    focus: 62,
    pw: 2172,
    ph: 724,
    field: "#7D250A",
    eyebrow: "Manufacturing",
    h1: "OEM access without the open door.",
    sub: "Time-boxed, just-in-time vendor access to the one machine that needs it. OT and IT stay segmented, and sessions are recorded.",
    proof: [
      "DPDP Act",
      "ISO 27001",
      "Customer-contract IP protections",
      "OT / IT segmented",
      "Sessions recorded",
    ],
  },

  "/industries/government-psu": {
    art: "government-psu",
    plate: "government",
    focus: 53,
    pw: 2172,
    ph: 724,
    field: "#131F35",
    eyebrow: "Government & PSU",
    h1: "Sovereign systems. Verified access.",
    sub: "CERT-In aligned Zero Trust for citizen systems and PSU infrastructure, with sovereign deployment and complete audit trails.",
    proof: [
      "NIST SP 800-207",
      "CERT-In directions",
      "DPDP Act",
      "Sovereign deployment",
      "Audit trails",
    ],
  },

  "/industries/education": {
    art: "education",
    plate: "education",
    focus: 45,
    pw: 2172,
    ph: 724,
    field: "#123F2B",
    eyebrow: "Education",
    h1: "One campus. One access policy.",
    sub: "DPDP-ready access for LMS, exam systems, and campus-scale populations. Everyone is verified on every login.",
    proof: [
      "DPDP Act",
      "Minors’ data in scope",
      "Campus-scale access",
      "Exam-grade isolation",
      "BYOD governed",
    ],
  },

  "/industries/energy-utilities": {
    art: "energy-utilities",
    plate: "energy",
    focus: 38,
    pw: 2172,
    ph: 724,
    field: "#074757",
    eyebrow: "Energy & Utilities",
    h1: "The grid stays governed.",
    sub: "CEA-aligned access control for grid operations. Plants stay segmented, vendor sessions are just-in-time, and every action is recorded.",
    proof: [
      "CEA guidelines",
      "CERT-In directions",
      "ISO 27001",
      "Vendor JIT access",
      "Every action recorded",
    ],
  },

  "/industries/healthcare-pharma": {
    art: "healthcare-pharma",
    plate: "healthcare",
    warm: true,
    focus: 40,
    pw: 2172,
    ph: 724,
    field: "#5F1420",
    eyebrow: "Healthcare & Pharma",
    h1: "The most sensitive data. The most fragmented access.",
    sub: "Clinicians, researchers, CROs, device vendors, TPAs: least-privilege access with the audit trail health data demands.",
    /* The GxP line Vol3 carries in this page's regulatory strip is NOT
       here: the content master flags it "[Legal review — especially any
       GxP phrasing]", and an unreviewed compliance claim does not belong
       in the loudest strip on the page. Logged in
       docs/industries-legal-followups.md. */
    proof: [
      "DPDP Act · health data",
      "HIPAA where applicable",
      "Least privilege",
      "Vendor access recorded",
      "Audit trails",
    ],
  },
  "/industries/banking": {
    art: "banking",
    plate: "banking",
    warm: true,
    focus: 44,
    pw: 2172,
    ph: 724,
    field: "#4A2F01",
    eyebrow: "Banking & Financial Services",
    h1: "The regulator assumes breach. Your access model should too.",
    sub: "Answer RBI’s cyber security framework, vendor-oversight clauses, and audit calendars with access control that generates its own evidence.",
    proof: [
      "RBI Cyber Security Framework",
      "RBI IT Outsourcing Directions",
      "DPDP Act",
      "PCI DSS",
      "ISO 27001",
    ],
  },

  "/industries/bpo": {
    art: "bpo",
    plate: "bpo",
    warm: true,
    focus: 42,
    pw: 2172,
    ph: 724,
    field: "#5F0C36",
    eyebrow: "BPO / Contact Centres",
    h1: "The floor went home. The controls have to follow.",
    sub: "WFH seats with the containment clients demand: voice-friendly, watermarked, attributed, and provable.",
    proof: [
      "Client-contractual controls",
      "PCI DSS",
      "DPDP Act",
      "Per-seat attribution",
    ],
  },
  /* ------------------------------------------------------------------
     The five verticals, plated 2026-09-06. Same tracer, same bake, so
     they behave like the eleven: white ink on a flat field, cropped to
     the band from the bottom edge.

     COPY IS THE PAGE'S OWN. h1/sub/eyebrow are lifted verbatim from
     industries-data.tsx, which is where they were written and reviewed;
     the hero record does not get a second, competing headline.

     `proof` IS THE REGULATORY STRIP. Adding a record here retires the
     page's standalone strip (IndustryPage renders one or the other), so
     each list below is that page's `reg` array unchanged.

     FIELD COLOURS — two swaps off the brief. Khaki for logistics landed
     8 dE from banking's brown-gold and cherry for retail landed 5.5 dE
     from healthcare's maroon, close enough to read as the same page in
     a nav flyout. Logistics took gunmetal slate (steel yard, containers)
     and retail took a brighter cherry instead; the whole sixteen-plate
     set now separates by at least 12 dE. Aubergine, cobalt and moss are
     the brief's.

     No `band` overrides: logistics traces 2.29:1 and the other four
     3.1-3.2:1, both inside the range the default 46svh band was cut for.
     Blank ground below the ink was trimmed at bake time to the ~8 % the
     parallax eats.
     ------------------------------------------------------------------ */

  "/industries/logistics": {
    plate: "logistics",
    /* Cropped at bake time to the left two-thirds of the row (viewBox
       "60 368 1220 371"): the tracer's canvas put a 200-unit-tall strip
       on an 891-tall plate, and at full width the dock wall came out
       half the height of every other plate's skyline. The crop keeps
       gatehouse → gantry → the fourteen-door dock wall, which is the
       part that reads as logistics.

       `focus` only bites on the phone crop here: at desktop the cropped
       plate is narrower than the band, so the whole row shows whatever
       this says. 18 % puts the gantry and the container stack in the
       phone window, because a close crop of the dock wall alone is just
       corrugation. */
    focus: 18,
    pw: 1220,
    ph: 371,
    field: "#33404A",
    eyebrow: "Logistics & Supply Chain",
    h1: "One server let every warehouse in. It also answered the whole internet.",
    sub: "Warehouses, franchise sites and a Linux-heavy estate reach every enterprise application through one governed door, and the exposed host comes off the public network.",
    proof: ["DPDP Act", "CERT-In directions", "ISO 27001", "Customer-contract security clauses"],
  },

  "/industries/real-estate": {
    plate: "real-estate",
    focus: 44,
    pw: 2172,
    ph: 724,
    field: "#3B1F4E",
    eyebrow: "Real Estate & Construction",
    h1: "Almost nobody in this business works at a desk.",
    sub: "SAP and the design package reached from whichever site the day happens to be on, with a session that survives the walk between buildings and contractors who lose it when the project ends.",
    proof: ["DPDP Act", "ISO 27001", "Design-IP and licence obligations", "Contractor-contract controls"],
  },

  "/industries/retail": {
    plate: "retail",
    warm: true,
    focus: 46,
    pw: 2172,
    ph: 683,
    field: "#7A0F26",
    eyebrow: "Retail",
    h1: "The estate grows faster than the team that has to secure it.",
    sub: "Stores, warehouses and head office reach POS back ends, inventory and ERP through one access model: cloud and on-premise, one console, one log.",
    proof: ["PCI DSS where card data is in scope", "DPDP Act", "ISO 27001"],
  },

  "/industries/saas": {
    plate: "saas",
    focus: 50,
    pw: 2172,
    ph: 724,
    field: "#0F3D6B",
    eyebrow: "SaaS & Digital Native",
    h1: "Your product is multi-tenant. Your access model is still a network.",
    sub: "Production, staging and the toolchain governed by identity and device instead of by who is inside the VPN, with no concentrator sitting in the path.",
    proof: ["ISO 27001", "SOC 2 expectations", "DPDP Act", "Customer-contract security clauses"],
  },

  "/industries/b2b-ecommerce": {
    plate: "b2b-ecommerce",
    focus: 42,
    pw: 2172,
    ph: 697,
    field: "#2F4A1F",
    eyebrow: "B2B E-commerce",
    h1: "Your pricing is the product. The portal is where it leaks.",
    sub: "Buyer and vendor portals, the ERP behind them, and a field sales team on tablets: each scoped to exactly what they are entitled to see, with nothing reachable behind it.",
    proof: ["DPDP Act", "ISO 27001", "PCI DSS where card data is in scope", "Partner-contract security clauses"],
  },
};
