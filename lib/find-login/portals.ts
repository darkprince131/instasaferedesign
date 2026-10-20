/**
 * FIND MY LOGIN — the client-safe half.
 *
 * Everything in this file ships in the browser bundle: the four product
 * portals (already public, already in the nav's Log in dropdown), the
 * consumer-mail list, and the string helpers. The customer domain →
 * tenant table is deliberately NOT here — it lives in ./tenants.ts
 * behind `server-only` and is only ever reachable one domain at a time
 * through /api/find-login. See the disclosure note in that file.
 */

export type ProductKey = "zta" | "i365" | "isa" | "ztna" | "my";

export interface Product {
  key: ProductKey;
  /** What the result screen calls it. */
  name: string;
  /** The default portal, used when a tenant has no URL of its own. */
  href: string;
}

/* The four portals from PRD 1. i365 and ISA share core.instasafe.com,
   which is not a mistake in this file: it is the thing Phase 2 is meant
   to separate.

   THESE ARE NOT OFFERED TO THE VISITOR. There used to be a "know which
   one you use?" chooser on the no-match screen, four cards with a
   "choose this if..." line each. It was removed on 2026-10-20: a person
   who cannot sign in has never been told whether their company bought
   ZTA or i365, so asking them to pick made the dead end longer and the
   decision harder. The map is kept because a MATCHED tenant still has
   to be named, and because tenants.ts falls back to a product default
   when a customer has no URL of its own. */
export const PRODUCTS: Record<ProductKey, Product> = {
  zta: { key: "zta", name: "InstaSafe ZTA", href: "https://app.instasafe.io/" },
  ztna: { key: "ztna", name: "InstaSafe ZTNA", href: "https://app.instasafe.io/" },
  i365: { key: "i365", name: "InstaSafe i365", href: "https://core.instasafe.com/" },
  isa: { key: "isa", name: "InstaSafe Secure Access", href: "https://core.instasafe.com/" },
  my: { key: "my", name: "myInstaSafe", href: "https://my.instasafe.net/login_form" },
};

/* ---------- what comes back from /api/find-login ---------- */

export type LookupOutcome =
  /** One tenant, one URL. */
  | { kind: "match"; product: ProductKey; productName: string; loginUrl: string }
  /** The domain is mapped to more than one deployment; the user picks. */
  | { kind: "multi"; options: { product: ProductKey; productName: string; loginUrl: string }[] }
  /** A customer we know, whose login URL we do not publish. */
  | { kind: "known_no_url"; product: ProductKey; productName: string }
  /** Not in the table — or flagged silent, which is indistinguishable on purpose. */
  | { kind: "no_match" }
  /** Too many lookups from this address. */
  | { kind: "rate_limited" };

/* ---------- email → domain ---------- */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const isEmail = (v: string) => EMAIL_RE.test(v.trim());

/* Consumer mail providers. The finder refuses to look these up: a free
   address is never the identity a tenant is provisioned against, and
   sending the lookup anyway would mean one shared domain resolving to
   one arbitrary customer. */
export const FREE_MAIL = new Set([
  "gmail.com", "googlemail.com", "yahoo.com", "yahoo.in", "yahoo.co.in",
  "yahoo.co.uk", "ymail.com", "hotmail.com", "hotmail.co.uk", "outlook.com",
  "outlook.in", "live.com", "msn.com", "aol.com", "icloud.com", "me.com",
  "proton.me", "protonmail.com", "rediffmail.com", "rediff.com",
  "zoho.com", "zohomail.in", "mail.com", "gmx.com", "yandex.com",
]);

/**
 * The domain the browser sends. Lower-cased, trimmed of the stray
 * punctuation people paste, and never accompanied by the local part —
 * the full email address does not leave the page, which is what makes
 * PRD §7.1's "the full email is not logged" true by construction rather
 * than by discipline on the server.
 */
export function domainOf(email: string): string {
  const at = email.trim().toLowerCase().lastIndexOf("@");
  if (at < 0) return "";
  return email.trim().toLowerCase().slice(at + 1).replace(/[.\s>]+$/, "");
}

export const isFreeMail = (domain: string) => FREE_MAIL.has(domain);

/* ---------- where the stuck visitor goes ---------- */

export const SUPPORT_EMAIL = "support@instasafe.com";
export const SUPPORT_PORTAL = "https://support.instasafe.com/portal/en/home";

/**
 * The portal link, tagged so this flow can be counted on the far side as
 * well as in GA4. `utm_content` carries the outcome the visitor was
 * looking at when they gave up, which is the number that says whether
 * the mapping table has a gap or the product does.
 */
export function supportPortalUrl(outcome: string): string {
  const q = new URLSearchParams({
    utm_source: "instasafe_website",
    utm_medium: "find_my_login",
    utm_campaign: "login_help",
    utm_content: outcome,
  });
  return `${SUPPORT_PORTAL}?${q.toString()}`;
}

/**
 * A mailto cannot carry UTM parameters, so the trail goes in the subject
 * instead: Zoho Desk can filter on "Find My Login" and the same count is
 * recoverable from the inbox, not only from GA4. The body is the template
 * a support engineer would otherwise have to ask for in the first reply.
 */
export function supportMailto(outcome: string): string {
  const subject = `Login help via Find My Login (${outcome})`;
  const body = [
    "Company name:",
    "Your IT helpdesk contact (name / ticket number):",
    "What you were trying to do:",
    "What happened instead (error message or screenshot):",
    "",
  ].join("\n");
  return `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
