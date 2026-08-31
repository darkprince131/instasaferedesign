/* ============================================================
   spam.ts — the checks a lead has to survive, server-side.

   WHY THIS EXISTS, AND WHAT IT CANNOT DO ON ITS OWN.

   From ~24 Aug 2026 a bot network POSTed junk directly to Zoho's
   `WebToLeadForm` endpoint using the forms' public tokens, peaking at
   33/day on 28 Aug. It never touched this site. Submitter IPs were Tor
   exit nodes — so no IP block helps — and the email domains were real
   corporate domains, harvested, so "verify the domain exists" does not
   help either. The one usable tell was the company field: a single
   random word followed by " LLC".

   Everything in this file therefore only matters TOGETHER WITH TOKEN
   ROTATION. While the harvested tokens still work, a bot bypasses this
   file entirely by posting to Zoho directly. The sequence, from
   docs/analytics/zoho-partner-form-spec.md, is: ship this proxy, replace
   the old site, THEN rotate the Zoho forms so the harvested tokens die.
   Rotating earlier breaks the live old site's forms.

   The Zoho-side "Junk Lead Firewall" workflow (live 30 Aug) is the belt
   to this file's braces and quarantines rather than deletes. Keep both:
   this one stops junk reaching the CRM, that one catches whatever gets
   in by a route this file never sees.
   ============================================================ */

/** What a check says about a submission. `null` means it passed. */
export type SpamVerdict = { code: string; detail: string } | null;

/* ------------------------------------------------------------
   1. THE BOT FINGERPRINT

   `^[A-Za-z]{3,15} LLC$` — one random word plus " LLC" — is the exact
   pattern the 30 Aug cleanup found across all 65 junk leads, and it is
   the same expression the Zoho firewall matches on. Keep the two in
   step: if this is loosened, loosen Zoho's too, or a submission passes
   here and is quarantined there for reasons nobody can see from the
   site.

   A real company called "Whitmore LLC" would be caught. That is why the
   Zoho side QUARANTINES instead of deleting — but the proxy has to
   refuse, so this stays as tight as the observed pattern and no tighter.
   ------------------------------------------------------------ */
const BOT_COMPANY = /^[A-Za-z]{3,15} LLC$/;

/* ------------------------------------------------------------
   2. DISPOSABLE AND TEMP-MAIL DOMAINS

   The spec asks for "a maintained list, not the 30 hardcoded in Zoho".
   A genuinely maintained list means fetching one at build or request
   time, which puts a third-party network call in the path of every lead
   — the one request on this site that must not fail for an outside
   reason. This is a static list of the families that actually appear in
   disposable-mail abuse, several times the size of Zoho's, matched on
   the registrable domain so subdomain tricks (`foo.mailinator.com`) are
   covered.

   REFRESHING IT: the upstream everyone uses is
   disposable-email-domains/disposable_email_blocklist.conf on GitHub.
   Diff it in occasionally and paste the new families here. Do not wire
   it up as a live fetch.
   ------------------------------------------------------------ */
const DISPOSABLE = new Set([
  "0-mail.com", "10minutemail.com", "10minutemail.net", "20minutemail.com",
  "33mail.com", "throwawaymail.com", "trashmail.com", "trashmail.de",
  "trashmail.net", "wegwerfmail.de", "spambog.com", "spam4.me",
  "mailinator.com", "mailinator.net", "mailinator2.com", "notmailinator.com",
  "reallymymail.com", "sogetthis.com", "suremail.info", "veryrealemail.com",
  "binkmail.com", "bobmail.info", "chammy.info", "devnullmail.com",
  "yopmail.com", "yopmail.fr", "yopmail.net", "cool.fr.nf", "jetable.fr.nf",
  "nospam.ze.tc", "nomail.xl.cx", "mega.zik.dj", "speed.1s.fr", "courriel.fr.nf",
  "moncourrier.fr.nf", "monemail.fr.nf", "monmail.fr.nf",
  "temp-mail.org", "temp-mail.io", "tempmail.com", "tempmail.net",
  "tempmailo.com", "tempr.email", "tempmailaddress.com", "tmpmail.org",
  "tmpmail.net", "tmails.net", "tmail.ws", "minuteinbox.com",
  "guerrillamail.com", "guerrillamail.net", "guerrillamail.org",
  "guerrillamail.biz", "guerrillamail.de", "guerrillamailblock.com",
  "sharklasers.com", "grr.la", "spam4.me",
  "getnada.com", "nada.email", "getairmail.com", "inboxbear.com",
  "emailondeck.com", "fakeinbox.com", "fakemailgenerator.com",
  "dispostable.com", "mailnesia.com", "mailcatch.com", "mintemail.com",
  "mytrashmail.com", "mailexpire.com", "mailnull.com", "spamgourmet.com",
  "incognitomail.org", "anonbox.net", "anonymbox.com",
  "maildrop.cc", "harakirimail.com", "mailsac.com", "inboxkitten.com",
  "moakt.com", "mohmal.com", "linshiyouxiang.net", "1secmail.com",
  "1secmail.net", "1secmail.org", "kzccv.com", "qiott.com", "vusra.com",
  "wuuvo.com", "icznn.com", "ezztt.com",
  "burnermail.io", "throwawaymail.pw", "mailbox52.ga", "byom.de",
  "discard.email", "discardmail.com", "spamex.com", "spamfree24.org",
  "trbvm.com", "cs.email", "mailde.de", "einrot.com", "cuvox.de",
  "dayrep.com", "armyspy.com", "fleckens.hu", "gustr.com", "jourrapide.com",
  "rhyta.com", "superrito.com", "teleworm.us",
]);

/* ------------------------------------------------------------
   3. FREE-MAIL

   Not spam — plenty of real enquiries come from a personal address —
   which is why this is opt-in per form. The partner form asks for it
   because a partner agreement cannot be issued against a gmail address,
   and both site forms already say so in their own client-side
   validation. This is the same list, enforced where a bot cannot skip
   it.
   ------------------------------------------------------------ */
const FREE_MAIL = new Set([
  "gmail.com", "googlemail.com", "yahoo.com", "yahoo.in", "yahoo.co.in",
  "yahoo.co.uk", "ymail.com", "rocketmail.com", "hotmail.com", "hotmail.co.uk",
  "outlook.com", "live.com", "msn.com", "aol.com", "icloud.com", "me.com",
  "mac.com", "protonmail.com", "proton.me", "pm.me", "zoho.com", "zohomail.com",
  "gmx.com", "gmx.net", "mail.com", "yandex.com", "yandex.ru", "rediffmail.com",
  "hotmail.fr", "hotmail.it", "web.de", "qq.com", "163.com", "126.com",
]);

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** The part after the @, lowercased. Empty string if there isn't one. */
export function emailDomain(email: string): string {
  const at = email.lastIndexOf("@");
  return at === -1 ? "" : email.slice(at + 1).trim().toLowerCase();
}

/** True when the domain is, or sits under, a known disposable-mail host. */
function isDisposable(domain: string): boolean {
  if (DISPOSABLE.has(domain)) return true;
  /* `foo.mailinator.com` and friends — walk up the labels rather than
     doing a substring match, which would flag `temp-mail.org.uk`. */
  const parts = domain.split(".");
  for (let i = 1; i < parts.length - 1; i++) {
    if (DISPOSABLE.has(parts.slice(i).join("."))) return true;
  }
  return false;
}

export function isFreeMail(domain: string): boolean {
  return FREE_MAIL.has(domain);
}

/* ------------------------------------------------------------
   4. THE HONEYPOT AND THE CLOCK

   MIN_FILL_MS is deliberately low. It is not a measure of how long a
   thoughtful person takes; it is the floor below which nothing human
   can have happened, and setting it high punishes someone who pastes
   their details from a password manager. Four seconds clears every
   scripted submit and no real one.

   MAX_FILL_MS rejects a stale timestamp being replayed. A form open for
   over two hours is almost certainly a captured payload, and the honest
   case — a tab left open all afternoon — gets a plain "please reload"
   rather than a spam verdict, which is why it has its own code.
   ------------------------------------------------------------ */
const MIN_FILL_MS = 4_000;
const MAX_FILL_MS = 2 * 60 * 60 * 1000;

export type SubmissionMeta = {
  /** The honeypot input. Any content at all means a bot filled it. */
  trap: string;
  /** Date.now() from when the form was rendered, as sent by the client. */
  renderedAt: number;
  email: string;
  company: string;
  /** Reject free-mail addresses — true for the partner form. */
  rejectFreeMail: boolean;
};

/**
 * Run every check that does not need the network. Returns the first
 * failure, or null when the submission looks human.
 *
 * Order matters only for what gets logged: the cheapest and most certain
 * checks run first so a bot's verdict names the thing that actually
 * caught it.
 */
export function screen(meta: SubmissionMeta): SpamVerdict {
  if (meta.trap.trim() !== "") {
    return { code: "honeypot", detail: "hidden field was filled" };
  }

  const elapsed = Date.now() - meta.renderedAt;
  if (!Number.isFinite(meta.renderedAt) || meta.renderedAt <= 0) {
    return { code: "no_timestamp", detail: "form render time missing" };
  }
  if (elapsed < MIN_FILL_MS) {
    return { code: "too_fast", detail: `submitted in ${elapsed}ms` };
  }
  if (elapsed > MAX_FILL_MS) {
    return { code: "stale", detail: `form was ${Math.round(elapsed / 60000)}m old` };
  }

  const email = meta.email.trim();
  if (!EMAIL_RE.test(email)) {
    return { code: "bad_email", detail: "not an email address" };
  }

  const domain = emailDomain(email);
  if (isDisposable(domain)) {
    return { code: "disposable", detail: domain };
  }
  if (meta.rejectFreeMail && isFreeMail(domain)) {
    return { code: "free_mail", detail: domain };
  }

  if (BOT_COMPANY.test(meta.company.trim())) {
    return { code: "bot_company", detail: meta.company.trim() };
  }

  return null;
}

/* ------------------------------------------------------------
   5. RATE LIMIT

   In-memory and per-IP. The app runs as ONE pm2 process behind Caddy,
   so a module-level map is genuinely process-wide state; if it is ever
   scaled to a cluster this becomes per-worker and the effective limit
   multiplies by the worker count. It also resets on every deploy, which
   is fine — this is a speed bump, not an access control.
   ------------------------------------------------------------ */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

export function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);

  /* Keep the map from growing without bound on a long-lived process:
     every call, drop one expired bucket. */
  if (hits.size > 5000) {
    for (const [key, times] of hits) {
      if (times.every((t) => now - t >= WINDOW_MS)) hits.delete(key);
      if (hits.size <= 4000) break;
    }
  }

  return recent.length > MAX_PER_WINDOW;
}
