/* ============================================================
   zoho-lead.ts — the only place that talks to the CRM.

   The payload is carried over verbatim from the live WordPress page's
   Zoho WebToLeadForm, field names and hashes included. `LEADCF21` is
   the custom field the "what are you trying to solve?" answer lands in;
   do not rename it here without renaming it in Zoho first.

   ---------------------------------------------------------------
   WHY no-cors, AND WHAT THAT COSTS.

   crm.zoho.com/crm/WebToLeadForm does not return CORS headers. A normal
   fetch would have the response blocked and the promise rejected even
   though the lead was created — the worst possible outcome, because the
   visitor is told it failed after it worked. `mode: "no-cors"` delivers
   the POST and hands back an opaque response instead. The lead is
   created; we simply cannot read the confirmation.

   So this function resolves true whenever the request left the browser.
   That is the same guarantee the old page had (it POSTed a real form
   and let Zoho redirect), not a regression. Genuine failures — offline,
   DNS, blocked by an extension — still reject and surface as false, and
   the form shows the sales@ fallback.

   ---------------------------------------------------------------
   DEV SAFETY. Outside a production build the POST is skipped and the
   payload is logged instead, so that filling the form while working on
   the page cannot put junk leads in the CRM. Nothing needs configuring
   for production: `NODE_ENV` is "production" in `next build` output.
   ============================================================ */

import { getAttributionData } from "@/components/consent/attribution";

const ENDPOINT = "https://crm.zoho.com/crm/WebToLeadForm";

/* ============================================================
   ATTRIBUTION FIELDS.

   Zoho's "Website Demo Form" was extended on 20 Aug 2026 with fifteen
   optional custom fields; the LEADCF numbers below are that mapping and
   they are not guessable — get them from zoho-form-patch.md, or from
   Setup > Developer Space > Webforms, before changing one.

   All fifteen are optional in Zoho, so a submit that carries none of
   them still creates exactly the lead it creates today. That is the
   whole safety argument for appending them to the existing POST rather
   than building a second request: the attribution is a passenger, never
   a precondition. Anything that throws while assembling it is swallowed
   below — a lost UTM is an annoyance, a lost lead is revenue.
   ============================================================ */
/* Exported so the partner application posts the same trail. One
   attribution function, two lead shapes — a second copy would drift the
   day someone adds a field to only one of them. */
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

export function appendAttribution(body: FormData) {
  try {
    const attr = getAttributionData();
    const add = (key: string, value: string | number | null) => {
      if (value === null || value === undefined || value === "") return;
      body.append(key, String(value).slice(0, 255));
    };

    (Object.keys(ATTR_FIELDS) as (keyof typeof ATTR_FIELDS)[]).forEach((key) =>
      add(ATTR_FIELDS[key], attr[key] as string | number | null)
    );

    /* First Touch Date is a Zoho datetime, which arrives as four separate
       inputs rather than one ISO string — the web form renders a date box
       plus hour/minute/AM-PM selects and posts them under the same field
       name with suffixes. Send all four or none; a date with no time is
       rejected by the field. */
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
}

/* ============================================================
   ONE POST SHAPE, MANY FORMS.

   Zoho identifies a web form by two hashed tokens, and every form has
   its own pair plus its own hidden defaults. Everything else about the
   request — the endpoint, the contact fields, the attribution
   passengers, the no-cors constraint, the dev-build skip — is identical
   across forms, and was copied once already before this config existed.

   TOKENS SURVIVE FORM EDITS. Saving a form in Zoho makes the SERVED
   embed code carry freshly generated tokens, which looks alarming next
   to a pair hardcoded here — but previously issued tokens stay valid.
   Verified 26 Aug 2026 by editing the partner form and then posting
   with the original pair: the lead and its downstream records were
   still created. So a routine form edit does not require a code change.
   If a POST ever starts failing silently, re-read the current pair from
   the served form before assuming anything else.

   HIDDEN DEFAULTS ARE NOT AUTOMATIC. A form's hidden inputs live in the
   HTML Zoho serves; this code never fetches that HTML, so they are not
   applied server-side. Anything the form declares as a hidden default
   has to be sent explicitly in `hidden` below — confirmed the hard way
   in Zoho's own round-trip test on 25 Aug 2026.
   ============================================================ */
export type ZohoFormConfig = {
  /** The form's two hashed identity tokens, from its served HTML. */
  xnQsjsdp: string;
  xmIwtLD: string;
  /** Where Zoho would redirect a real form POST. Inert here — see the no-cors note above. */
  returnURL: string;
  /** Hidden defaults, sent explicitly because the served HTML is bypassed. */
  hidden?: Record<string, string>;
  /** Prefix for this form's console lines in a dev build. */
  label: string;
};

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

export const DEMO_FORM: ZohoFormConfig = {
  xnQsjsdp: "3fa7b0dc086e3ff23622b0a2272e55d83b2e8787ffa8c69c437001e8ba8bd648",
  xmIwtLD: "93c53bf2d6b9e06f0350ec667672f4a08c35e20848edd36b602377da378f5ee1",
  returnURL: "https://instasafe.com/thank-you-demo/",
  /* NO Form_Type (LEADCF169) HERE, deliberately. The field exists on the
     partner form's definition, not the demo form's, and Zoho silently
     drops a column a form does not declare. Add "Form Type = Demo" to
     the demo web form in Zoho first, then send it here — not before, or
     it looks like it is working when nothing is being recorded. */
  label: "book-a-demo",
};

/* Created in Zoho on 25 Aug 2026 as "Website Partner Form"
   (id 1379240000131983001). Lead Source and Form Type are what the
   "Partner Signup Routing" workflow keys on: it sets the lead's stage to
   Try Again (0%) and creates a Channel Partners record on arrival. Send
   the wrong Form Type and the routing silently does not happen. */
export const PARTNER_FORM: ZohoFormConfig = {
  xnQsjsdp: "d6edd282ccc1169512df59281ccb3b329cf1f58ab0b926241325061b05764edc",
  xmIwtLD:
    "34c942bcb946a7f7b5a333a70f3c3ed2e6db1c3f50331d3f6c0584de9d6ddbfe7ef49dd9e5934d42f85154c8cb14b256",
  returnURL: "https://instasafe.com/thank-you-partner/",
  hidden: {
    "Lead Source": "Channel Partner",
    /* "Channel Partners" (plural) also exists in the CRM but is an
       inactive picklist value. The active one is singular. */
    LEADCF169: "Partner",
  },
  label: "partners/apply",
};

/**
 * Post one lead to Zoho against one form's configuration.
 *
 * Resolves true whenever the request left the browser — see the no-cors
 * discussion at the top of this file. Genuine failures (offline, DNS,
 * blocked by an extension) still reject and surface as false.
 */
export async function submitLead(cfg: ZohoFormConfig, lead: ZohoLead): Promise<boolean> {
  const body = new FormData();
  body.append("First Name", lead.firstname.trim());
  body.append("Last Name", lead.lastname.trim());
  body.append("Email", lead.email.trim());
  body.append("Mobile", lead.phone.trim());
  body.append("Company", lead.company.trim());
  body.append("LEADCF21", lead.notes.trim());
  body.append("actionType", "TGVhZHM=");
  body.append("returnURL", cfg.returnURL);
  body.append("xnQsjsdp", cfg.xnQsjsdp);
  body.append("zc_gad", "");
  body.append("xmIwtLD", cfg.xmIwtLD);

  for (const [key, value] of Object.entries(cfg.hidden ?? {})) {
    body.append(key, value);
  }

  appendAttribution(body);

  if (process.env.NODE_ENV !== "production") {
    console.info(`[${cfg.label}] dev build — lead not sent:`, lead, Object.fromEntries(body));
    await new Promise((r) => setTimeout(r, 600));
    return true;
  }

  try {
    await fetch(ENDPOINT, { method: "POST", mode: "no-cors", body });
    return true;
  } catch (err) {
    console.error(`[${cfg.label}] lead submit failed:`, err);
    return false;
  }
}

/** Kept so /book-a-demo and anything else importing it are untouched. */
export type DemoLead = ZohoLead;

export function submitDemoLead(lead: DemoLead): Promise<boolean> {
  return submitLead(DEMO_FORM, lead);
}
