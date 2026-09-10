/* ============================================================
   zoho-lead.ts — the browser half of a lead submission.

   IT NO LONGER TALKS TO THE CRM. It posts to /api/lead on this site,
   which screens the submission and forwards it. The endpoint, the two
   Zoho identity tokens and the hidden defaults live in
   lib/lead/zoho-forms.ts, which is `server-only` — importing it from a
   client component is a build error.

   ------------------------------------------------------------
   WHY IT MOVED.

   This file used to POST straight to crm.zoho.com with the forms'
   tokens, which meant the tokens shipped in the JavaScript bundle of
   every page carrying a form. From ~24 Aug 2026 a bot network read them
   out and POSTed junk directly to Zoho for a week — 65 junk leads, and
   for the partner form a Channel Partners org and a Contact per junk
   lead as well. Nothing in this file could have stopped that, because
   the site was never in the path.

   The proxy puts the site back in the path and takes the tokens out of
   the browser. The remaining half of the fix is Zoho-side: rotate the
   forms once the old site is replaced, so the harvested pair dies. See
   app/api/lead/route.ts and docs/analytics/zoho-partner-form-spec.md.

   ------------------------------------------------------------
   WHAT THIS FILE STILL OWNS.

   The fifteen attribution fields, because they are read from that
   visitor's own cookies and the server has no way to reconstruct them.
   They are assembled here, sent as a plain object, and re-checked
   against the LEADCF key shape on the server before anything reaches
   the CRM.

   ------------------------------------------------------------
   ONE THING THAT GOT BETTER.

   The old POST used `mode: "no-cors"` because Zoho returns no CORS
   headers, so the response was opaque and this function had to resolve
   true whenever the request merely LEFT the browser — a Zoho-side
   failure looked identical to success. /api/lead is same-origin, so a
   real answer comes back and a failed lead can now say so.
   ============================================================ */

import { getAttributionData } from "@/components/consent/attribution";

/* ============================================================
   ATTRIBUTION FIELDS.

   Zoho's "Website Demo Form" was extended on 20 Aug 2026 with fifteen
   optional custom fields; the LEADCF numbers below are that mapping and
   they are not guessable — get them from zoho-form-patch.md, or from
   Setup > Developer Space > Webforms, before changing one.

   All fifteen are optional in Zoho, so a submit carrying none of them
   still creates exactly the lead it creates today. That is the whole
   safety argument: the attribution is a passenger, never a
   precondition. Anything that throws while assembling it is swallowed —
   a lost UTM is an annoyance, a lost lead is revenue.
   ============================================================ */
const ATTR_FIELDS = {
  first_utm_source: "LEADCF156",
  first_utm_medium: "LEADCF157",
  first_utm_campaign: "LEADCF158",
  first_landing_page: "LEADCF164", // URL type — value must be a bare origin+path
  first_referrer: "LEADCF165", // URL type
  last_utm_source: "LEADCF159",
  last_utm_medium: "LEADCF160",
  last_utm_campaign: "LEADCF161",
  last_utm_term: "LEADCF162",
  last_utm_content: "LEADCF163",
  last_referrer: "LEADCF166", // URL type
  gclid: "LEADCF168",
  pages_count: "LEADCF58", // integer type — digits only
  conversion_page: "LEADCF167", // URL type
} as const;

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** The attribution trail, already mapped to its Zoho column names. */
export function attributionFields(): Record<string, string> {
  const out: Record<string, string> = {};
  try {
    const attr = getAttributionData();
    const add = (key: string, value: string | number | null) => {
      if (value === null || value === undefined || value === "") return;
      out[key] = String(value).slice(0, 255);
    };

    (Object.keys(ATTR_FIELDS) as (keyof typeof ATTR_FIELDS)[]).forEach((key) =>
      add(ATTR_FIELDS[key], attr[key] as string | number | null)
    );

    /* First Touch Date is a Zoho datetime, which arrives as four
       separate inputs rather than one ISO string — the web form renders
       a date box plus hour/minute/AM-PM selects and posts them under the
       same field name with suffixes. Send all four or none; a date with
       no time is rejected by the field. */
    if (attr.first_touch_ts) {
      const d = new Date(attr.first_touch_ts);
      const hour12 = d.getHours() % 12 || 12;
      add("LEADCF57", `${MONTHS[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`);
      add("LEADCF57hour", `0${hour12}`.slice(-2));
      add("LEADCF57minute", `0${d.getMinutes()}`.slice(-2));
      add("LEADCF57ampm", d.getHours() >= 12 ? "PM" : "AM");
    }
  } catch {
    // Never block the lead submit on attribution.
  }
  return out;
}

/** Which Zoho form this submission is for. Resolved server-side. */
export type FormId = "demo" | "partner";

/** The contact fields every form on this site collects. */
export type ZohoLead = {
  firstname: string;
  lastname: string;
  company: string;
  email: string;
  phone: string;
  /** Lands in Requirement Notes (LEADCF21) on every form. */
  notes: string;
};

/**
 * What the anti-bot checks need from the form, collected by
 * components/izdemo/HumanCheck.tsx and passed straight through.
 */
export type HumanProof = {
  /** The honeypot input's value. Empty for a human. */
  trap: string;
  /** Date.now() from when the form mounted. */
  renderedAt: number;
  /** Cloudflare Turnstile token, or "" when the widget is not configured. */
  turnstileToken: string;
};

export type LeadResult = { ok: true } | { ok: false; error: string };

/**
 * The join keys, generated by the caller at submit time.
 *
 * `leadId` is a UUID minted client-side and sent to BOTH Zoho
 * (LEADCF170, "Web Lead ID") and the GA4 dataLayer, so a GA4 conversion
 * row and a Zoho lead row can be reconciled to the same submission.
 * `clientId` is the GA4 `_ga` client id (see getGaClientId), stored on
 * the lead (LEADCF171, "GA Client ID") so a later server-side
 * Measurement Protocol hit lands on the same GA4 user.
 *
 * Both are optional: a submit carrying neither creates the same lead it
 * always did. They ride in the attribution object because the proxy
 * already forwards any LEADCF-shaped key, and both fields match its
 * allow pattern.
 */
export type LeadMeta = { leadId?: string; clientId?: string };

/** A UUID for one submission, sent to both GA4 and Zoho as the join key.
    Falls back to a time+random id on browsers without crypto.randomUUID
    (pre-15.4 Safari); collision resistance is what matters here, not
    cryptographic quality, so the fallback is adequate. */
export function newLeadId(): string {
  try {
    if (typeof crypto !== "undefined" && crypto.randomUUID) return crypto.randomUUID();
  } catch {
    /* fall through to the manual id */
  }
  return `${Date.now()}-${Math.random().toString(16).slice(2)}-${Math.random().toString(16).slice(2)}`;
}

const META_FIELDS = {
  leadId: "LEADCF170", // Web Lead ID
  clientId: "LEADCF171", // GA Client ID
} as const;

export async function submitLead(
  form: FormId,
  lead: ZohoLead,
  proof: HumanProof,
  meta?: LeadMeta
): Promise<LeadResult> {
  try {
    const attribution = attributionFields();
    if (meta?.leadId) attribution[META_FIELDS.leadId] = meta.leadId.slice(0, 255);
    if (meta?.clientId) attribution[META_FIELDS.clientId] = meta.clientId.slice(0, 255);
    /* TRAILING SLASH, deliberately. next.config.ts sets
       `trailingSlash: true` for the whole app and that applies to route
       handlers too — posting to "/api/lead" answers 308 to "/api/lead/"
       and costs a second round trip on every single lead. */
    const res = await fetch("/api/lead/", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        form,
        firstname: lead.firstname.trim(),
        lastname: lead.lastname.trim(),
        company: lead.company.trim(),
        email: lead.email.trim(),
        phone: lead.phone.trim(),
        notes: lead.notes.trim(),
        /* The honeypot travels under a name a bot wants to fill. */
        website: proof.trap,
        renderedAt: proof.renderedAt,
        turnstileToken: proof.turnstileToken,
        attribution,
      }),
    });

    const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
    if (res.ok && json.ok) return { ok: true };
    return { ok: false, error: json.error ?? "submit_failed" };
  } catch (err) {
    console.error("[lead] submit failed:", err);
    return { ok: false, error: "network" };
  }
}

/** Kept so /book-a-demo and anything else importing it are untouched. */
export type DemoLead = ZohoLead;

export function submitDemoLead(
  lead: DemoLead,
  proof: HumanProof,
  meta?: LeadMeta
): Promise<LeadResult> {
  return submitLead("demo", lead, proof, meta);
}
