import "server-only";

/* ============================================================
   zoho-forms.ts — the CRM tokens, on the server side of the wall.

   These two pairs used to sit in components/izdemo/zoho-lead.ts, which
   is a client module, so they shipped in the JavaScript bundle of every
   page that could open a form. That is how they were harvested: a bot
   network read them out of the bundle and POSTed straight to Zoho's
   `WebToLeadForm` endpoint for a week, bypassing the site entirely.

   `server-only` makes importing this from a client component a BUILD
   error rather than a leak nobody notices. If you need a form's identity
   in the browser, you need it for the wrong reason — the browser posts
   to /api/lead and the server decides what goes to Zoho.

   ------------------------------------------------------------
   ENV FIRST, CONSTANTS AS FALLBACK.

   The literals below are the values live in Zoho today. They are kept as
   a fallback on purpose: making the forms depend on env vars that do not
   exist yet would mean the next deploy silently breaks every lead on the
   site. Set the four vars in .env.local (and on the app box) and they
   win; until then nothing changes.

   AFTER TOKEN ROTATION the literals become wrong and dangerous — delete
   them in the same commit that sets the env vars, so there is no stale
   pair for a mistake to fall back to.

   TOKENS SURVIVE FORM EDITS. Saving a form in Zoho makes the SERVED
   embed code carry freshly generated tokens, but previously issued ones
   stay valid — verified 26 Aug 2026 by editing the partner form and
   posting with the original pair. A routine edit needs no change here.
   ============================================================ */

export const ZOHO_ENDPOINT = "https://crm.zoho.com/crm/WebToLeadForm";

export type ZohoFormConfig = {
  xnQsjsdp: string;
  xmIwtLD: string;
  /** Where Zoho would redirect a real form POST. Inert — we never follow it. */
  returnURL: string;
  /** Hidden defaults. The served HTML is bypassed, so these must be explicit. */
  hidden?: Record<string, string>;
  /** Reject free-mail addresses for this form. */
  rejectFreeMail: boolean;
  /** Prefix for this form's server log lines. */
  label: string;
};

export const FORMS: Record<string, ZohoFormConfig> = {
  demo: {
    xnQsjsdp:
      process.env.ZOHO_DEMO_XNQSJSDP ??
      "3fa7b0dc086e3ff23622b0a2272e55d83b2e8787ffa8c69c437001e8ba8bd648",
    xmIwtLD:
      process.env.ZOHO_DEMO_XMIWTLD ??
      "93c53bf2d6b9e06f0350ec667672f4a08c35e20848edd36b602377da378f5ee1",
    returnURL: "https://instasafe.com/thank-you-demo/",
    /* NO Form_Type (LEADCF169) HERE, deliberately. The field is on the
       partner form's definition, not the demo form's, and Zoho silently
       drops a column a form does not declare. Add "Form Type = Demo" to
       the demo web form in Zoho first, then send it — not before, or it
       looks like it is working while recording nothing. */
    rejectFreeMail: true,
    label: "book-a-demo",
  },

  /* "Website Partner Form", id 1379240000131983001, created 25 Aug 2026.
     Lead Source and Form Type are what the "Partner Signup Routing"
     workflow keys on: it sets the lead's stage to Try Again (0%) and runs
     the Deluge function that creates the Channel Partners org and its
     Contact. Send the wrong Form Type and the routing silently does not
     happen. */
  partner: {
    xnQsjsdp:
      process.env.ZOHO_PARTNER_XNQSJSDP ??
      "d6edd282ccc1169512df59281ccb3b329cf1f58ab0b926241325061b05764edc",
    xmIwtLD:
      process.env.ZOHO_PARTNER_XMIWTLD ??
      "34c942bcb946a7f7b5a333a70f3c3ed2e6db1c3f50331d3f6c0584de9d6ddbfe7ef49dd9e5934d42f85154c8cb14b256",
    returnURL: "https://instasafe.com/thank-you-partner/",
    hidden: {
      "Lead Source": "Channel Partner",
      /* "Channel Partners" (plural) also exists in the CRM but is an
         INACTIVE picklist value. The active one is singular. */
      LEADCF169: "Partner",
    },
    rejectFreeMail: true,
    label: "partners/apply",
  },
};

export type FormId = keyof typeof FORMS;

export function isFormId(v: unknown): v is FormId {
  return typeof v === "string" && Object.prototype.hasOwnProperty.call(FORMS, v);
}
