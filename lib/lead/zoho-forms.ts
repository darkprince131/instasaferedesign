import "server-only";

import { createHash } from "node:crypto";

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

   AND THIS IS NOT A STYLE POINT. Zoho answers 302 to the returnURL
   whether the token is valid or complete nonsense — measured 31 Aug
   2026 by POSTing sixty-four zeroes as both tokens and getting exactly
   the response a real lead gets. So NOTHING downstream can tell a dead
   token from a live one. If one of the four env vars is missing or
   misspelt, that form silently falls back to the old pair, keeps
   "working" right up until the old forms are deactivated, and then
   loses every lead while still telling the visitor it worked.

   `tokenReport()` below exists for exactly that: it says which SOURCE
   each token came from, and a hash prefix to check it is the pair you
   meant, without printing a token anywhere.

   TOKENS SURVIVE FORM EDITS. Saving a form in Zoho makes the SERVED
   embed code carry freshly generated tokens, but previously issued ones
   stay valid — verified 26 Aug 2026 by editing the partner form and
   posting with the original pair. A routine edit needs no change here.
   ============================================================ */

export const ZOHO_ENDPOINT = "https://crm.zoho.com/crm/WebToLeadForm";

/* ------------------------------------------------------------
   AN EMPTY ENV VAR IS NOT A SET ENV VAR.

   This used to read `process.env.X ?? "literal"`. `??` falls back only
   on null and undefined, so a line like

     ZOHO_DEMO_XNQSJSDP=

   in .env.local — exactly what you get from pasting a four-line
   template and filling in three of them — produced an EMPTY token,
   posted it to Zoho, and got the usual 302 back. Silent lead loss, and
   `tokenReport()` compounded it by using a truthiness test and cheerily
   reporting "fallback" for a form that was in fact sending "".

   Both now go through here, so what is reported and what is sent can
   never disagree. Whitespace is trimmed for the same reason: a trailing
   space on a pasted token is invisible and fatal.
   ------------------------------------------------------------ */
function envToken(name: string): string | undefined {
  const v = process.env[name];
  if (typeof v !== "string") return undefined;
  const trimmed = v.trim();
  return trimmed === "" ? undefined : trimmed;
}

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
      envToken("ZOHO_DEMO_XNQSJSDP") ??
      "3fa7b0dc086e3ff23622b0a2272e55d83b2e8787ffa8c69c437001e8ba8bd648",
    xmIwtLD:
      envToken("ZOHO_DEMO_XMIWTLD") ??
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
      envToken("ZOHO_PARTNER_XNQSJSDP") ??
      "d6edd282ccc1169512df59281ccb3b329cf1f58ab0b926241325061b05764edc",
    xmIwtLD:
      envToken("ZOHO_PARTNER_XMIWTLD") ??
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

/* Whether each token came from the environment or from the literal
   fallback above. Computed once, at module load, from the same
   expressions FORMS uses. */
const SOURCES: Record<string, { xnQsjsdp: string; xmIwtLD: string }> = {
  demo: {
    xnQsjsdp: envToken("ZOHO_DEMO_XNQSJSDP") ? "env" : "fallback",
    xmIwtLD: envToken("ZOHO_DEMO_XMIWTLD") ? "env" : "fallback",
  },
  partner: {
    xnQsjsdp: envToken("ZOHO_PARTNER_XNQSJSDP") ? "env" : "fallback",
    xmIwtLD: envToken("ZOHO_PARTNER_XMIWTLD") ? "env" : "fallback",
  },
};

/** Eight hex characters of SHA-256. Enough to confirm which pair is in
    use by comparing against the same hash of the token you expect;
    useless to anyone who does not already have the token. */
function fingerprint(v: string): string {
  return createHash("sha256").update(v).digest("hex").slice(0, 8);
}

export type TokenReport = {
  form: string;
  /** "env" when both halves came from the environment. */
  source: "env" | "fallback" | "mixed";
  xnQsjsdp: string;
  xmIwtLD: string;
};

/**
 * What is actually in use, safe to expose. No token values, only their
 * source and a one-way fingerprint — see the rotation note above for
 * why this is worth having at all.
 */
export function tokenReport(): TokenReport[] {
  return Object.entries(FORMS).map(([id, cfg]) => {
    const src = SOURCES[id]!;
    const source =
      src.xnQsjsdp === src.xmIwtLD ? (src.xnQsjsdp as "env" | "fallback") : "mixed";
    return {
      form: id,
      source,
      xnQsjsdp: fingerprint(cfg.xnQsjsdp),
      xmIwtLD: fingerprint(cfg.xmIwtLD),
    };
  });
}

/** True when any form is still on a hardcoded token. */
export function usingFallbackTokens(): boolean {
  return tokenReport().some((r) => r.source !== "env");
}

export type FormId = keyof typeof FORMS;

export function isFormId(v: unknown): v is FormId {
  return typeof v === "string" && Object.prototype.hasOwnProperty.call(FORMS, v);
}
