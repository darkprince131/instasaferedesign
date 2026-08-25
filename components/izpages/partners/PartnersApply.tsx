"use client";

import { useEffect, useState } from "react";

import { IzFooterGrid } from "@/components/home2/IzFooterGrid";
import { IzNav } from "@/components/home2/IzNav";
import { izFontVars } from "@/lib/iz-fonts";

import { getAttributionData } from "@/components/consent/attribution";

import { TRACKS } from "./partners-data";
import { submitPartnerApplication } from "./partner-lead";

/* ============================================================
   /partners/apply — the application form, on its own route.

   It is a separate page because /partners is a sales argument and a
   form fold in the middle of one costs the argument its ending. The
   brief called this out as an open decision; this is that decision
   taken.

   The form asks four things beyond contact details, and no more: the
   track, the region, the accounts they already serve, and who they
   are. Everything else — margin, registration windows, coverage — is
   what the qualification call is for, and asking it here would filter
   out the partner who has not decided yet, which is most of them.

   Free-mail addresses are rejected on the same grounds as the demo
   form: a partner application from a gmail address is not a stricter
   standard, it is an address the partner agreement cannot be issued
   against.
   ============================================================ */

/* ============================================================
   THE PARTNER SIGNAL.

   Mirrors announceLead() in IzBookDemo, deliberately under a DIFFERENT
   event name. A partner application is not a sales conversion, and
   folding it into generate_lead would inflate the number the funnel
   report and every future Ads conversion are built on.

   Like the demo event it fires from the page rather than from a
   thank-you pageview: this form does not navigate — it POSTs with
   `mode: "no-cors"` and swaps in place — so Zoho's returnURL never
   fires and /thank-you-partner/ is never reached by this path. The page
   exists anyway, because the returnURL has to point at something real.

   No personal data goes into the dataLayer. Name, email and phone stay
   in the CRM POST; this carries only the marketing trail.
   ============================================================ */
function announcePartnerSignup() {
  try {
    const w = window as Window & { dataLayer?: unknown[] };
    w.dataLayer = w.dataLayer || [];
    const attr = getAttributionData();
    w.dataLayer.push({
      event: "partner_signup",
      first_utm_source: attr.first_utm_source || "(none)",
      last_utm_source: attr.last_utm_source || "(none)",
      first_landing_page: attr.first_landing_page || "(none)",
    });
  } catch {
    // Analytics must never break the confirmation the applicant is owed.
  }
}

type Theme = "dark" | "paper";
type FieldName = "firstname" | "lastname" | "company" | "email" | "phone" | "region" | "accounts";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/* Same list as the demo form, matched on the domain's label rather than
   as a substring, so "aolinsurance.co.in" is not caught by "aol". */
const FREE_DOMAINS = new Set([
  "gmail.com", "googlemail.com", "yahoo.com", "yahoo.in", "yahoo.co.in",
  "hotmail.com", "outlook.com", "live.com", "aol.com", "icloud.com",
  "proton.me", "protonmail.com", "rediffmail.com", "zoho.com", "mail.com",
]);

const EMPTY: Record<FieldName, string> = {
  firstname: "", lastname: "", company: "", email: "", phone: "", region: "", accounts: "",
};

function isBusinessEmail(v: string) {
  if (!EMAIL_RE.test(v)) return false;
  return !FREE_DOMAINS.has(v.split("@")[1].toLowerCase());
}

export function PartnersApply() {
  const [theme, setTheme] = useState<Theme>("paper");
  useEffect(() => {
    try {
      const t = localStorage.getItem("is-theme");
      setTheme(t === "dark" ? "dark" : "paper");
    } catch {}
  }, []);
  const onThemeChange = (t: Theme) => {
    setTheme(t);
    try {
      localStorage.setItem("is-theme", t);
    } catch {}
  };

  const [values, setValues] = useState(EMPTY);
  const [track, setTrack] = useState(TRACKS[0].id);
  const [invalid, setInvalid] = useState<Partial<Record<FieldName, boolean>>>({});
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [failed, setFailed] = useState(false);

  const set =
    (name: FieldName) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setValues((v) => ({ ...v, [name]: e.target.value }));
      setInvalid((s) => (s[name] ? { ...s, [name]: false } : s));
    };

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setFailed(false);

    const bad: Partial<Record<FieldName, boolean>> = {};
    if (values.firstname.trim() === "") bad.firstname = true;
    if (values.lastname.trim() === "") bad.lastname = true;
    if (values.company.trim() === "") bad.company = true;
    if (!isBusinessEmail(values.email.trim())) bad.email = true;
    if (values.region.trim() === "") bad.region = true;
    if (values.accounts.trim() === "") bad.accounts = true;

    if (Object.keys(bad).length > 0) {
      setInvalid(bad);
      document.getElementById(`ptra-${Object.keys(bad)[0]}`)?.focus();
      return;
    }

    setSending(true);
    const ok = await submitPartnerApplication({ ...values, track });
    setSending(false);
    if (ok) {
      setSent(true);
      announcePartnerSignup();
    } else setFailed(true);
  }

  return (
    <div className={`iz ${izFontVars}`} data-theme={theme} data-system="orange">
      <IzNav theme={theme} onThemeChange={onThemeChange} />

      <section className="ptra-stage iz-railed">
        <div className="iz-wrap ptra-split">
          <div className="ptra-copy">
            <p className="ptr-eyebrow">Partner program</p>
            <h1 className="ptra-h1">
              Tell us what you sell, and to whom.
            </h1>
            <p className="ptr-lede">
              Four fields beyond your details. We read it, and if your customer base fits we book
              thirty minutes to say so honestly — and if it does not, we say that instead of
              enrolling you into a portal you will never open.
            </p>
            <ol className="ptra-next">
              <li>We read the application and check the fit.</li>
              <li>A qualification call with the partner team, thirty minutes.</li>
              <li>Two enablement sessions, one commercial and one technical.</li>
              <li>Your first registered deal, with our SE on the customer call.</li>
            </ol>
            <p className="ptra-back">
              <a href="/partners">Back to the partner program</a>
            </p>
          </div>

          <div className="ptra-cardwrap">
            <div className="ptra-card">
              {sent ? (
                <div className="ptra-done" role="status">
                  <p className="ptra-doneh">Application received.</p>
                  <p>
                    The partner team reads these directly. You will hear from a person, not an
                    autoresponder sequence — and if the fit is wrong we will tell you that too.
                  </p>
                  <p className="ptra-back">
                    <a href="/book-a-demo">See the demo you would be running</a>
                  </p>
                </div>
              ) : (
                <form className="ptra-form" onSubmit={onSubmit} noValidate>
                  <fieldset className="ptra-tracks">
                    <legend>Which track?</legend>
                    <div className="ptra-trackrow">
                      {TRACKS.map((t) => (
                        <label
                          key={t.id}
                          className={`ptra-trackopt${t.id === track ? " is-on" : ""}`}
                        >
                          <input
                            type="radio"
                            name="track"
                            value={t.id}
                            checked={t.id === track}
                            onChange={() => setTrack(t.id)}
                          />
                          {t.name}
                        </label>
                      ))}
                    </div>
                  </fieldset>

                  <div className="ptra-row">
                    <div className={`ptra-field${invalid.firstname ? " is-invalid" : ""}`}>
                      <label htmlFor="ptra-firstname">First name</label>
                      <input
                        id="ptra-firstname"
                        name="firstname"
                        value={values.firstname}
                        onChange={set("firstname")}
                        autoComplete="given-name"
                      />
                      <span className="ptra-err">Enter your first name.</span>
                    </div>
                    <div className={`ptra-field${invalid.lastname ? " is-invalid" : ""}`}>
                      <label htmlFor="ptra-lastname">Last name</label>
                      <input
                        id="ptra-lastname"
                        name="lastname"
                        value={values.lastname}
                        onChange={set("lastname")}
                        autoComplete="family-name"
                      />
                      <span className="ptra-err">Enter your last name.</span>
                    </div>
                  </div>

                  <div className={`ptra-field${invalid.company ? " is-invalid" : ""}`}>
                    <label htmlFor="ptra-company">Company</label>
                    <input
                      id="ptra-company"
                      name="company"
                      value={values.company}
                      onChange={set("company")}
                      autoComplete="organization"
                    />
                    <span className="ptra-err">Enter your company name.</span>
                  </div>

                  <div className={`ptra-field${invalid.email ? " is-invalid" : ""}`}>
                    <label htmlFor="ptra-email">Work email</label>
                    <input
                      id="ptra-email"
                      name="email"
                      type="email"
                      value={values.email}
                      onChange={set("email")}
                      autoComplete="email"
                    />
                    <span className="ptra-err">
                      Use your company address — partner agreements are issued against a domain.
                    </span>
                  </div>

                  <div className="ptra-row">
                    <div className="ptra-field">
                      <label htmlFor="ptra-phone">
                        Phone <span className="ptra-opt">(optional)</span>
                      </label>
                      <input
                        id="ptra-phone"
                        name="phone"
                        value={values.phone}
                        onChange={set("phone")}
                        autoComplete="tel"
                      />
                    </div>
                    <div className={`ptra-field${invalid.region ? " is-invalid" : ""}`}>
                      <label htmlFor="ptra-region">Region you cover</label>
                      <input
                        id="ptra-region"
                        name="region"
                        value={values.region}
                        onChange={set("region")}
                        placeholder="e.g. West India; or India + GCC"
                      />
                      <span className="ptra-err">Tell us where you sell.</span>
                    </div>
                  </div>

                  <div className={`ptra-field${invalid.accounts ? " is-invalid" : ""}`}>
                    <label htmlFor="ptra-accounts">The accounts you already serve</label>
                    <textarea
                      id="ptra-accounts"
                      name="accounts"
                      rows={4}
                      value={values.accounts}
                      onChange={set("accounts")}
                      placeholder="e.g. Mid-size BFSI in Maharashtra, mostly network and endpoint refresh; two PSU accounts on tender cycles."
                    />
                    <span className="ptra-err">
                      This is the part we actually read — a line or two is enough.
                    </span>
                  </div>

                  <button className="ptra-submit" type="submit" disabled={sending}>
                    {sending ? "Sending…" : "Apply to partner"}
                  </button>

                  {failed && (
                    <p className="ptra-failed" role="alert">
                      That did not send. Mail{" "}
                      <a href="mailto:sales@instasafe.com">sales@instasafe.com</a> and it reaches
                      the same team.
                    </p>
                  )}
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <IzFooterGrid />
    </div>
  );
}
