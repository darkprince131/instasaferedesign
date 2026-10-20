import { NextRequest, NextResponse } from "next/server";

import {
  FORMS,
  ZOHO_ENDPOINT,
  isFormId,
  tokenReport,
  usingFallbackTokens,
} from "@/lib/lead/zoho-forms";
import { rateLimited, screen } from "@/lib/lead/spam";

/* ============================================================
   /api/lead — the only door to the CRM.

   THE PROBLEM THIS SOLVES. Both site forms used to POST straight to
   `crm.zoho.com/crm/WebToLeadForm` from the browser, which meant the
   forms' identity tokens had to be in the client bundle. From ~24 Aug
   2026 a bot network read them out and POSTed junk directly to Zoho for
   a week — 65 junk leads, plus 13 Channel Partners orgs and 13 Contacts
   the partner workflow created from them. The site was never involved,
   so nothing done in the site's own form code could have stopped it.

   Now the browser posts here, this route decides, and only this route
   knows the tokens. Everything below is a check a bot cannot skip by
   choosing a different client.

   ------------------------------------------------------------
   THIS IS HALF A FIX UNTIL THE TOKENS ARE ROTATED.

   The harvested pair still works. A bot that already has it can still
   post to Zoho directly and never see this file. The order, from
   docs/analytics/zoho-partner-form-spec.md, is: ship this, replace the
   old site, THEN rotate the Zoho forms. Rotating first breaks the live
   old site's forms, which are still taking real leads.

   Zoho's own "Junk Lead Firewall" workflow is what covers the gap in
   the meantime, and stays useful afterwards for anything arriving by a
   route this file never sees.

   ------------------------------------------------------------
   WHAT IT DELIBERATELY DOES NOT DO.

   No IP blocking. The wave came from Tor exit nodes; a blocklist would
   be stale before it shipped and would refuse real visitors on shared
   exits. No email-domain existence check either — the bots used real
   harvested corporate domains, so a DNS lookup passes them and only
   adds a network call to the path of every genuine lead.
   ============================================================ */

/* This route holds per-process rate-limit state and must never be
   prerendered or cached. */
export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const TURNSTILE_VERIFY = "https://challenges.cloudflare.com/turnstile/v0/siteverify";

/** The contact fields every form on this site collects. */
type LeadFields = {
  firstname: string;
  lastname: string;
  company: string;
  email: string;
  phone: string;
  notes: string;
};

/* Attribution arrives already mapped to LEADCF columns by the client —
   it is the one part of the payload the browser is the only place that
   can assemble, because it lives in that visitor's cookies. It is
   passed through with a hard cap on how much of it there can be, so a
   bot cannot use it as a free-text channel into the CRM. */
const MAX_ATTR_KEYS = 24;
const ATTR_KEY_RE = /^LEADCF\d{1,4}(hour|minute|ampm)?$/;

function str(v: unknown, max = 255): string {
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

/**
 * The client's IP, read as the LAST entry of X-Forwarded-For.
 *
 * THIS USED TO TAKE THE FIRST ENTRY, and that made the rate limit in
 * lib/lead/spam.ts free to bypass. Caddy's `reverse_proxy` APPENDS the
 * peer address to whatever X-Forwarded-For arrived, and deploy/Caddyfile
 * sets no `trusted_proxies` and does not overwrite the header. So a
 * caller who sends `X-Forwarded-For: 1.2.3.4` reaches this app as
 * "1.2.3.4, <their real IP>": the first entry is whatever the caller
 * typed, and keying the limiter on it gave a spammer a fresh budget on
 * every request by changing one header. The last entry is the one Caddy
 * itself wrote, and it stays correct if Caddy is later configured to
 * overwrite rather than append. Found in the review of the Find My Login
 * lookup, 20 Oct 2026; app/api/find-login/route.ts reads it the same way.
 *
 * This holds only while Caddy is the ONLY proxy in front of the app. Put
 * a CDN ahead of it and the last entry becomes Caddy's own address, at
 * which point every visitor shares one bucket and the limit refuses the
 * whole site after five leads — set `trusted_proxies` and revisit this
 * then.
 */
function clientIp(req: NextRequest): string {
  const xff = req.headers.get("x-forwarded-for");
  if (xff) {
    const hops = xff.split(",").map((h) => h.trim()).filter(Boolean);
    if (hops.length > 0) return hops[hops.length - 1]!;
  }
  return req.headers.get("x-real-ip")?.trim() || "unknown";
}

/**
 * Verify a Turnstile token with Cloudflare.
 *
 * Returns true when there is no secret configured — the widget is not
 * set up yet, and failing every lead closed because an env var is
 * missing would be a far worse outage than the spam. Once
 * TURNSTILE_SECRET_KEY is set this becomes a hard gate.
 */
async function turnstileOk(token: string, ip: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true;
  if (!token) return false;

  try {
    const body = new URLSearchParams({ secret, response: token, remoteip: ip });
    const res = await fetch(TURNSTILE_VERIFY, {
      method: "POST",
      body,
      /* Cloudflare is fast and this sits in front of a human waiting on
         a spinner. If it is down, do not hold the lead hostage. */
      signal: AbortSignal.timeout(5000),
    });
    const json = (await res.json()) as { success?: boolean };
    return json.success === true;
  } catch (err) {
    /* Verification itself failed — network, timeout, Cloudflare outage.
       Let the lead through: everything else in `screen()` still applied,
       and a real enquiry lost is worse than a bot admitted. */
    console.warn("[lead] turnstile verify unavailable, allowing:", err);
    return true;
  }
}

export async function POST(req: NextRequest) {
  const ip = clientIp(req);

  let payload: Record<string, unknown>;
  try {
    payload = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: "bad_request" }, { status: 400 });
  }

  const formId = payload.form;
  if (!isFormId(formId)) {
    return NextResponse.json({ ok: false, error: "unknown_form" }, { status: 400 });
  }
  const cfg = FORMS[formId];

  if (rateLimited(ip)) {
    console.warn(`[${cfg.label}] rate limited ${ip}`);
    return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 });
  }

  const lead: LeadFields = {
    firstname: str(payload.firstname, 80),
    lastname: str(payload.lastname, 80),
    company: str(payload.company, 120),
    email: str(payload.email, 160),
    phone: str(payload.phone, 40),
    notes: str(payload.notes, 2000),
  };

  /* PHONE IS OPTIONAL, and the UI has always said so — the field is
     labelled "Phone (optional)" on both forms. This check used to also
     require `lead.phone`, so every prospect who trusted that label got a
     400 missing_fields and was told to email sales instead. On a B2B
     demo form a phone number is a nice-to-have, not a gate; requiring it
     silently cost real leads (audited 10 Sep 2026). Add it back here
     only if the label changes to match. */
  if (!lead.firstname || !lead.lastname || !lead.company || !lead.email) {
    return NextResponse.json({ ok: false, error: "missing_fields" }, { status: 400 });
  }

  const verdict = screen({
    trap: str(payload.website, 200),
    renderedAt: Number(payload.renderedAt),
    email: lead.email,
    company: lead.company,
    rejectFreeMail: cfg.rejectFreeMail,
  });

  if (verdict) {
    /* Logged, not silent: the point of the codes is that the next wave
       can be read off the log rather than reconstructed from the CRM. No
       name, no phone — the domain or company that tripped it is enough
       to recognise a pattern. */
    console.warn(`[${cfg.label}] rejected ${verdict.code} (${verdict.detail}) from ${ip}`);

    /* A rejected bot is told the same thing a successful visitor is. A
       precise error is a free oracle for tuning the next attempt, and the
       one case a human can actually hit — a stale form — is worth its own
       message. */
    if (verdict.code === "stale" || verdict.code === "no_timestamp") {
      return NextResponse.json({ ok: false, error: "stale_form" }, { status: 400 });
    }
    if (verdict.code === "free_mail" || verdict.code === "bad_email") {
      return NextResponse.json({ ok: false, error: verdict.code }, { status: 400 });
    }
    return NextResponse.json({ ok: true }, { status: 200 });
  }

  if (!(await turnstileOk(str(payload.turnstileToken, 4000), ip))) {
    console.warn(`[${cfg.label}] turnstile failed from ${ip}`);
    return NextResponse.json({ ok: false, error: "challenge_failed" }, { status: 403 });
  }

  /* A token that is somehow blank must never reach Zoho: it would be
     answered with the same 302 a real lead gets and the lead would
     simply not exist. envToken() in zoho-forms.ts should make this
     impossible; this is here because the cost of being wrong about that
     is invisible. */
  if (!cfg.xnQsjsdp || !cfg.xmIwtLD) {
    console.error(`[${cfg.label}] BLANK ZOHO TOKEN - refusing to post. Check the ZOHO_* env vars.`);
    return NextResponse.json({ ok: false, error: "crm_misconfigured" }, { status: 500 });
  }

  /* ---- forward to Zoho ------------------------------------------- */
  const body = new URLSearchParams();
  body.append("First Name", lead.firstname);
  body.append("Last Name", lead.lastname);
  body.append("Email", lead.email);
  body.append("Mobile", lead.phone);
  body.append("Company", lead.company);
  body.append("LEADCF21", lead.notes);
  body.append("actionType", "TGVhZHM=");
  body.append("returnURL", cfg.returnURL);
  body.append("xnQsjsdp", cfg.xnQsjsdp);
  body.append("zc_gad", "");
  body.append("xmIwtLD", cfg.xmIwtLD);

  for (const [key, value] of Object.entries(cfg.hidden ?? {})) {
    body.append(key, value);
  }

  const attr = payload.attribution;
  if (attr && typeof attr === "object") {
    let n = 0;
    for (const [key, value] of Object.entries(attr as Record<string, unknown>)) {
      if (n >= MAX_ATTR_KEYS) break;
      if (!ATTR_KEY_RE.test(key)) continue;
      const v = str(value);
      if (!v) continue;
      body.append(key, v);
      n++;
    }
  }

  /* Outside a production build nothing is sent, so filling a form while
     working on the page cannot put junk in the CRM. Same guarantee the
     client module gave before this route existed. */
  if (process.env.NODE_ENV !== "production") {
    console.info(`[${cfg.label}] dev build — lead not sent:`, Object.fromEntries(body));
    return NextResponse.json({ ok: true, dev: true });
  }

  /* ZOHO'S ANSWER DOES NOT TELL YOU IF THE LEAD WAS CREATED.

     Measured 31 Aug 2026: POSTing sixty-four zeroes as both tokens gets
     `302 Location: <returnURL>`, byte-for-byte the response a valid
     submission gets. There is no body, no code, no header that differs.
     So the check below can only catch transport failures — a 4xx/5xx, a
     timeout, DNS — and can NEVER catch a dead or wrong token.

     That is why `GET /api/lead/` reports which token SOURCE each form is
     using: it is the only way to find out before the leads stop
     arriving. Do not add a cleverer success test here; there is nothing
     in the response to test. */
  try {
    const res = await fetch(ZOHO_ENDPOINT, {
      method: "POST",
      headers: { "content-type": "application/x-www-form-urlencoded" },
      body,
      redirect: "manual",
      signal: AbortSignal.timeout(10_000),
    });

    /* returnURL makes Zoho answer 302 on success, which `redirect:
       "manual"` surfaces as a 3xx rather than following it to
       instasafe.com. Both 2xx and 3xx mean the lead was accepted. */
    if (res.status >= 400) {
      console.error(`[${cfg.label}] zoho answered ${res.status}`);
      return NextResponse.json({ ok: false, error: "crm_error" }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error(`[${cfg.label}] zoho post failed:`, err);
    return NextResponse.json({ ok: false, error: "crm_unreachable" }, { status: 502 });
  }
}

/* ============================================================
   GET /api/lead/ — which configuration is actually live.

   It used to answer 405, which was tidy and useless. Zoho cannot tell
   us whether a token works (see the note above the forward), so the
   only defence against a mistyped env var is being able to ask the
   running server what it picked up. Without this, a wrong
   ZOHO_PARTNER_XMIWTLD is invisible until the day the old forms are
   deactivated, and then every partner application vanishes while the
   visitor is told it worked.

   WHAT IT DISCLOSES: for each form, whether its tokens came from the
   environment or the hardcoded fallback, and eight characters of the
   SHA-256 of each. No token, and nothing reversible into one — to
   compare, hash the token you expect and look at the first eight
   characters. It also says whether the Turnstile secret is set, which
   is the check people skip because a rendered widget looks like proof.

   AFTER A ROTATION DEPLOY, this is the one call to make:

     curl https://instasafe.com/api/lead/

   Every form should read "env". Any "fallback" or "mixed" means a
   variable did not arrive, and that form is one deactivation away from
   losing leads in silence.
   ============================================================ */
export function GET() {
  const forms = tokenReport();
  return NextResponse.json(
    {
      ok: true,
      forms,
      turnstile: process.env.TURNSTILE_SECRET_KEY ? "verifying" : "off",
      warning: usingFallbackTokens()
        ? "one or more forms are on hardcoded fallback tokens - set the ZOHO_* env vars"
        : undefined,
    },
    { status: 200 }
  );
}
