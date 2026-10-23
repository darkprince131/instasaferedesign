import "server-only";

import { PRODUCTS, type LookupOutcome, type ProductKey } from "./portals";

/* ============================================================
   THE DOMAIN → TENANT TABLE. Server-only, on purpose.

   This file is the one piece of Find My Login that is not already
   public. Bundled into the browser it would be a downloadable list of
   which bank, utility and government body runs InstaSafe and at which
   hostname — PRD §11's reconnaissance risk, handed over in one request.
   `server-only` makes importing it from a client component a build
   error, and /api/find-login answers one domain at a time under a rate
   limit.

   Two further rules hold the disclosure line:

     1. The organisation's name is never returned. The result screen says
        "your organisation", names the PRODUCT, and shows the login URL.
        A tenant's own hostname is its own public DNS; the customer list
        is not.

     2. `silent: true` makes a customer answer exactly like an unknown
        domain — the IT-helpdesk screen, no product, no URL. Nothing is
        set today; it is the switch for the first BFSI or government
        customer that asks, and it has to exist before they ask.

   DATA OWNER: Customer Success / Sales Ops (PRD §6). Loaded 2026-10-16
   from "FindMyLogin WEBSITE Customer Domains". Churned customers get
   `status: "disabled"` and are kept, never deleted, so the mapping
   cannot quietly come back with a stale URL.
   ============================================================ */

interface Tenant {
  /** Internal label only. NEVER sent to the browser. */
  company: string;
  /** Work-email domains that resolve to this tenant. */
  domains: string[];
  product: ProductKey;
  /** The tenant's own portal. Absent where we hold no URL for it. */
  loginUrl?: string;
  /** Answer as if unknown. See rule 2 above. */
  silent?: boolean;
  status: "active" | "disabled";
}

const TENANTS: Tenant[] = [
  /* ---------- i365, private deployments ---------- */
  {
    company: "CDSL",
    domains: ["cdslindia.com"],
    product: "i365",
    loginUrl: "https://ra.cdslindia.com/signin",
    status: "active",
  },
  {
    /* The mapped domain is printlinkindia.com, not a gov.in address —
       taken as given from the source sheet. Worth a CS check: if staff
       sign in with @odisha.gov.in addresses, that domain needs adding or
       they land on the no-match screen. */
    company: "Odisha Secretariat",
    domains: ["printlinkindia.com"],
    product: "i365",
    loginUrl: "https://ztna.odisha.gov.in/",
    status: "active",
  },
  {
    company: "Power Grid",
    domains: ["powergrid.in"],
    product: "i365",
    loginUrl: "https://sanrakshak.powergrid.in/signin",
    status: "active",
  },

  /* ---------- ZTNA, private deployments ---------- */
  {
    company: "BNPM",
    domains: ["bnpmindia.com"],
    product: "ztna",
    loginUrl: "https://access.bnpmindia.com/",
    status: "active",
  },
  {
    company: "BSES BRPL",
    domains: ["relianceada.com"],
    product: "ztna",
    loginUrl: "https://brplmvo.bsesdelhi.com/",
    status: "active",
  },
  {
    company: "BSES BYPL",
    domains: ["reliancegroupindia.com"],
    product: "ztna",
    loginUrl: "https://byplmvo.bsesdelhi.com/",
    status: "active",
  },
  {
    company: "Elcom Systems",
    domains: ["elcomsystems.com"],
    product: "ztna",
    loginUrl: "https://access.elcomsystems.in/",
    status: "active",
  },
  {
    /* Source sheet maps Jana Bank's users to logix.in. Same CS check as
       Odisha: a staff domain of their own would need adding. */
    company: "Jana Bank",
    domains: ["logix.in"],
    product: "ztna",
    loginUrl: "https://instaconnect.jana.bank.in/",
    status: "active",
  },
  {
    company: "LIC",
    domains: ["licindia.com"],
    product: "ztna",
    loginUrl: "https://access.licindia.in/",
    status: "active",
  },
  {
    company: "NDMC",
    domains: ["ndmc.gov.in"],
    product: "ztna",
    loginUrl: "https://vpn.ndmc.gov.in/",
    status: "active",
  },
  {
    /* No URL in the source sheet. Answering "we know you, ask your IT
       team for the address" is the honest outcome — better than sending
       an NHPC employee to a product default that will not accept them. */
    company: "NHPC",
    domains: ["nhpc.nic.in"],
    product: "ztna",
    status: "active",
  },

  /* ---------- ISA, main core cloud ---------- */
  {
    company: "Aye Finance",
    domains: ["ayefin.com"],
    product: "isa",
    loginUrl: "https://ayefin.instasafe.com/",
    status: "active",
  },

  /* ---------- ZTA ---------- */
  {
    company: "Spandana Sphoorty",
    domains: ["spandanasphoorty.com"],
    product: "zta",
    loginUrl: "https://ssfl.app.instasafe.io/",
    status: "active",
  },
  {
    /* Added 2026-10-23. The <tenant>.app.instasafe.io hostname is what
       makes this ZTA rather than ZTNA, the same read as Spandana above.
       Only wns.com is mapped: a company this size often has regional or
       acquired domains, and each one its staff actually sign in with
       needs adding here or those people land on the no-match screen. */
    company: "WNS",
    domains: ["wns.com"],
    product: "zta",
    loginUrl: "https://wns.app.instasafe.io/",
    status: "active",
  },
];

/** domain → every active tenant on it. One domain may hold two products. */
const INDEX = new Map<string, Tenant[]>();
for (const t of TENANTS) {
  if (t.status !== "active") continue;
  for (const d of t.domains) {
    const key = d.toLowerCase();
    INDEX.set(key, [...(INDEX.get(key) ?? []), t]);
  }
}

/** How many domains CS has mapped — the only aggregate the API exposes. */
export const MAPPED_DOMAIN_COUNT = INDEX.size;

/**
 * Resolve a domain, falling back to its parent where no exact row exists
 * (PRD FR-02): mail.acme.co.in → acme.co.in. Only our own curated keys
 * can match, so dropping labels cannot produce a wrong tenant — the
 * worst case is dropping down to a public suffix nobody has mapped.
 */
function find(domain: string): Tenant[] {
  const parts = domain.split(".").filter(Boolean);
  for (let i = 0; i + 2 <= parts.length; i++) {
    const hit = INDEX.get(parts.slice(i).join("."));
    if (hit) return hit;
  }
  return [];
}

const shape = (t: Tenant) => ({
  product: t.product,
  productName: PRODUCTS[t.product].name,
  loginUrl: t.loginUrl ?? PRODUCTS[t.product].href,
});

/** The whole lookup. Takes a bare domain, returns what the page shows. */
export function lookupDomain(domain: string): LookupOutcome {
  const hits = find(domain);
  /* A silent customer is answered as an unknown domain, and the check
     comes before everything else so no branch below can leak it. */
  if (hits.length === 0 || hits.some((t) => t.silent)) return { kind: "no_match" };

  if (hits.length > 1) {
    return { kind: "multi", options: hits.map(shape) };
  }

  const t = hits[0];
  if (!t.loginUrl) {
    return { kind: "known_no_url", product: t.product, productName: PRODUCTS[t.product].name };
  }
  return { kind: "match", ...shape(t) };
}
