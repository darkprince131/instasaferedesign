"use client";

import { useRef, useState } from "react";

import { track } from "@/lib/analytics";
import {
  SUPPORT_EMAIL,
  domainOf,
  isEmail,
  isFreeMail,
  supportMailto,
  supportPortalUrl,
  type LookupOutcome,
  type ProductKey,
} from "@/lib/find-login/portals";

import "./findlogin.css";

/* ============================================================
   IzLoginFinder — the one widget, in two places.

   An employee of a customer whose ZTNA login stopped working searches
   "InstaSafe login", lands on this site, and books a demo, because the
   demo form is the only door the site offers. That submission reaches a
   sales CRM, costs an SDR a call, and never helps the person: their
   credentials come from their own company's IT helpdesk and their login
   page is on their own company's domain, not on ours.

   So the site answers the question instead. One field, the work email.
   The domain is extracted IN THE BROWSER and only the domain is sent,
   so the address itself never crosses the wire (see
   app/api/find-login/route.ts).

   Two variants, one behaviour:

     page    /login, the standalone destination search and the nav point at
     inline  inside the /book-a-demo card, under "Already a user", where
             the visitor who was about to file a false lead already is

   The widget never gates anything. A visitor who ignores it carries on
   to the form exactly as before; see docs/find-my-login.md for why that
   matters more than capture rate.

   WHAT THIS DELIBERATELY CANNOT DO. It matches a DOMAIN, not a person,
   so anyone who knows a customer's email domain can learn that the
   customer runs InstaSafe and at which hostname. Rate limiting and the
   withheld company name narrow that; they do not close it. Closing it
   needs per-user data from every tenant, which does not exist yet, or
   mailing the link to the address instead of showing it. Both are
   Phase 2 in docs/find-my-login.md.
   ============================================================ */

type Variant = "page" | "inline";

type State =
  | { phase: "idle" }
  | { phase: "working" }
  | { phase: "free_mail"; domain: string }
  | { phase: "bad_email" }
  | { phase: "failed" }
  | { phase: "done"; domain: string; outcome: LookupOutcome };

function Arrow() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M2 8h11m0 0L9 4m4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* ---------- the two ways out, shown under every outcome ----------
   Ordered IT helpdesk first, then us. That order is the whole point:
   the helpdesk can reset a password and unlock an account, and we
   cannot. `outcome` rides along as utm_content and as the GA4
   parameter, so the report says which screen people gave up on. */
function StuckRail({ outcome, hint }: { outcome: string; hint?: string }) {
  const click = (channel: "email" | "portal") =>
    track("support_ticket_click", {
      support_channel: channel,
      support_source: "find_my_login",
      login_outcome: outcome,
    });

  return (
    <div className="izfl-stuck">
      <p className="izfl-stuck-h">Still cannot get in?</p>
      <p>
        {hint ??
          "Passwords, OTP and MFA resets, locked accounts and new device approvals are handled by your own company's IT helpdesk. They issue your InstaSafe access, so they can restore it."}
      </p>
      <p className="izfl-stuck-sub">
        Spoken to your IT team and still stuck? Raise a ticket and our support engineers will work it through with them.
      </p>
      <div className="izfl-stuck-acts">
        <a className="izfl-btn izfl-btn-ghost" href={supportMailto(outcome)} onClick={() => click("email")}>
          Email {SUPPORT_EMAIL}
        </a>
        <a
          className="izfl-btn izfl-btn-ghost"
          href={supportPortalUrl(outcome)}
          target="_blank"
          rel="noreferrer"
          onClick={() => click("portal")}
        >
          Open the support portal
          <Arrow />
        </a>
      </div>
    </div>
  );
}

/* ---------- the dead end, made useful ----------
   Shown when the domain is not mapped, and when the lookup itself is
   unreachable. There used to be a product chooser here: four cards
   asking the visitor to pick between ZTA, ZTNA, i365 and myInstaSafe.
   It was removed on 2026-10-20 because it asked the one question this
   person provably cannot answer, and sending them to a portal that will
   not accept them is worse than sending them nowhere.

   What is left is the true answer, given weight instead of words: their
   own IT team holds the account, and if that fails, our support team.
   The accent bar and the type scale are doing the work the four cards
   were doing badly. */
function NoMatch({ domain }: { domain?: string }) {
  return (
    <div className="izfl-notice">
      <p className="izfl-notice-h">Your access is managed by your own IT team.</p>
      <p className="izfl-notice-p">
        {domain ? (
          <>
            We could not match <b>{domain}</b> to a login page.
          </>
        ) : (
          <>We could not reach the lookup just now.</>
        )}{" "}
        Your organisation may sign in on an address of its own, or use a different email domain
        internally. Your IT helpdesk will know which, and they manage your access either way.
      </p>
    </div>
  );
}

/* THE DESTINATION IS NOT PRINTED. The hostname used to sit in mono type
   under the button, on the reasoning that a login portal is a thing
   people are told to be suspicious of, so showing where they are going
   is a courtesy. In practice it put a customer's access hostname on
   screen for anyone who got this far, which is the one thing this
   feature is supposed to hand out sparingly: it can be read over a
   shoulder, screenshotted, or scraped off a rendered page without ever
   clicking. The button carries the same address and does the same
   thing, so nothing is lost but the copy-and-keep.

   The href is still in the markup, because this has to stay an ordinary
   link — keyboard, middle-click, "open in new tab" and screen readers
   all depend on it. Anyone reading the page source still sees it. This
   removes the casual read, not the determined one. */
function GoButton({ href, product, outcome }: { href: string; product: ProductKey; outcome: string }) {
  return (
    <a
      className="izfl-btn izfl-btn-pri"
      href={href}
      onClick={() => track("redirect_click", { login_product: product, login_outcome: outcome })}
    >
      Go to your login page
      <Arrow />
    </a>
  );
}

export function IzLoginFinder({ variant = "page" }: { variant?: Variant } = {}) {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<State>({ phase: "idle" });
  const inputRef = useRef<HTMLInputElement>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const value = email.trim();

    if (!isEmail(value)) {
      setState({ phase: "bad_email" });
      inputRef.current?.focus();
      return;
    }

    const domain = domainOf(value);
    track("find_login_submit", { login_variant: variant });

    /* Screened here, so a personal address is never looked up and never
       leaves the page at all (PRD FR-06). */
    if (isFreeMail(domain)) {
      setState({ phase: "free_mail", domain });
      track("result_personal_email", { login_variant: variant });
      return;
    }

    setState({ phase: "working" });
    try {
      /* TRAILING SLASH, deliberately. next.config.ts sets
         `trailingSlash: true`, which applies to route handlers too:
         posting to "/api/find-login" answers 308 to "/api/find-login/"
         and costs every lookup a second round trip. Same note as
         components/izdemo/zoho-lead.ts. */
      const res = await fetch("/api/find-login/", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ domain }),
      });
      const body = (await res.json()) as { kind?: string };
      /* ONLY THE SHAPES THIS COMPONENT RENDERS. The route also answers
         `forbidden` (the origin gate in lib/find-login/abuse.ts), and a
         proxy or an error page can return something else entirely. An
         unrecognised kind used to fall through every branch below and
         render an empty box, which is the one outcome worse than a dead
         end: it looks broken and offers nothing. Anything unknown goes
         to the degraded screen, which still carries the IT-helpdesk
         answer and the support routes. */
      const KNOWN = ["match", "multi", "known_no_url", "no_match", "rate_limited"];
      if (!body.kind || !KNOWN.includes(body.kind)) throw new Error("unexpected lookup response");
      const outcome = body as LookupOutcome;
      setState({ phase: "done", domain, outcome });

      const event =
        outcome.kind === "match"
          ? "result_match"
          : outcome.kind === "multi"
            ? "result_multi"
            : outcome.kind === "known_no_url"
              ? "result_known_no_url"
              : outcome.kind === "rate_limited"
                ? "result_rate_limited"
                : "result_no_match";
      track(event, {
        login_variant: variant,
        ...(outcome.kind === "match" || outcome.kind === "known_no_url"
          ? { login_product: outcome.product }
          : null),
        /* THE MAPPING-GAP REPORT, for free. An unmatched domain is the
           one case where the domain itself is the finding: it is the
           list CS has to add (PRD FR-13). Company data, never an
           address, and sent only when the lookup failed. */
        ...(outcome.kind === "no_match" ? { email_domain: domain } : null),
      });
      if (outcome.kind !== "match") {
        track("it_helpdesk_shown", { login_variant: variant, login_outcome: outcome.kind });
      }
    } catch {
      /* Availability clause of PRD 7.2. The degraded mode used to be the
         product chooser; it is now the same IT-helpdesk answer the
         no-match screen gives, because that answer is true whether the
         lookup is down or the domain is simply unmapped. */
      setState({ phase: "failed" });
      track("result_no_match", { login_variant: variant, login_outcome: "lookup_failed" });
    }
  }

  function reset() {
    setState({ phase: "idle" });
    setEmail("");
    inputRef.current?.focus();
  }

  const working = state.phase === "working";
  const invalid = state.phase === "bad_email" || state.phase === "free_mail";

  return (
    <div className={`izfl izfl--${variant}`}>
      {state.phase !== "done" ? (
        <form className="izfl-form" onSubmit={onSubmit} noValidate>
          <label className="izfl-label" htmlFor={`izfl-email-${variant}`}>
            Your work email
          </label>
          <p className="izfl-sub" id={`izfl-hint-${variant}`}>
            We read only the part after the @ to find your company&apos;s login page. The address itself is not stored or sent anywhere.
          </p>
          <div className={`izfl-row${invalid ? " is-invalid" : ""}`}>
            <input
              ref={inputRef}
              id={`izfl-email-${variant}`}
              name="work_email"
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder="you@yourcompany.com"
              value={email}
              aria-describedby={`izfl-hint-${variant}`}
              aria-invalid={invalid ? true : undefined}
              onChange={(ev) => {
                setEmail(ev.target.value);
                if (invalid) setState({ phase: "idle" });
              }}
            />
            <button type="submit" className="izfl-btn izfl-btn-pri" disabled={working}>
              {working ? "Checking" : "Find my login"}
              {!working && <Arrow />}
            </button>
          </div>

          <div className="izfl-live" role="status" aria-live="polite">
            {state.phase === "bad_email" && (
              <p className="izfl-err">Enter a full email address, for example you@yourcompany.com.</p>
            )}
            {state.phase === "free_mail" && (
              <p className="izfl-err">
                That looks like a personal address. Company logins are issued against your work email, so use the address your office gave you.
              </p>
            )}
          </div>

          {state.phase === "failed" && (
            <>
              <NoMatch />
              <StuckRail outcome="lookup_failed" />
            </>
          )}
        </form>
      ) : (
        <div className="izfl-result" role="status" aria-live="polite">
          {state.outcome.kind === "match" && (
            <>
              <p className="izfl-res-eyebrow">Login found</p>
              <h3 className="izfl-res-h">Your organisation uses {state.outcome.productName}.</h3>
              <p className="izfl-res-p">
                Sign in with the username and password your IT team issued you. If your company gave you an InstaSafe app for your laptop or
                phone, open that first.
              </p>
              <GoButton href={state.outcome.loginUrl} product={state.outcome.product} outcome="match" />
              <StuckRail outcome="match" />
            </>
          )}

          {state.outcome.kind === "multi" && (
            <>
              <p className="izfl-res-eyebrow">Two possible logins</p>
              <h3 className="izfl-res-h">Your organisation runs more than one InstaSafe deployment.</h3>
              <p className="izfl-res-p">
                Pick the one your IT team set you up on. If you are not sure, try the first and ask them if it does not accept you.
              </p>
              <div className="izfl-multi">
                {state.outcome.options.map((o) => (
                  <a
                    key={o.loginUrl}
                    className="izfl-pick"
                    href={o.loginUrl}
                    onClick={() => track("redirect_click", { login_product: o.product, login_outcome: "multi" })}
                  >
                    <b>{o.productName}</b>
                    {/* Same rule as GoButton: the card is the thing you
                        click, not a printed address. */}
                    <em>
                      Go to this login
                      <Arrow />
                    </em>
                  </a>
                ))}
              </div>
              <StuckRail outcome="multi" />
            </>
          )}

          {state.outcome.kind === "known_no_url" && (
            <>
              <p className="izfl-res-eyebrow">Your organisation is an InstaSafe customer</p>
              <h3 className="izfl-res-h">We do not publish your login address.</h3>
              <p className="izfl-res-p">
                Your organisation runs {state.outcome.productName} on an address of its own rather than ours. Your IT helpdesk has that link, and
                it is usually in your joining or VPN instructions.
              </p>
              <StuckRail
                outcome="known_no_url"
                hint="Ask your IT helpdesk for the access link. They also handle passwords, OTP and MFA resets, locked accounts and new device approvals."
              />
            </>
          )}

          {state.outcome.kind === "no_match" && (
            <>
              <NoMatch domain={state.domain} />
              <StuckRail outcome="no_match" />
            </>
          )}

          {state.outcome.kind === "rate_limited" && (
            <>
              <p className="izfl-res-eyebrow">Too many checks</p>
              <h3 className="izfl-res-h">Wait a minute and try again.</h3>
              <p className="izfl-res-p">
                We limit how many lookups one network can run, so this page cannot be used to collect information about our customers. If you are
                a genuine user and this keeps happening, raise a ticket and we will send you the link.
              </p>
              <StuckRail outcome="rate_limited" />
            </>
          )}

          <button type="button" className="izfl-toggle" onClick={reset}>
            Check a different email address
          </button>
        </div>
      )}
    </div>
  );
}
