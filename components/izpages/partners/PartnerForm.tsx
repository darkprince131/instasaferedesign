"use client";

import { useState } from "react";

import { getAttributionData, getGaClientId } from "@/components/consent/attribution";

import { TRACKS } from "./partners-data";
import { useHumanCheck } from "@/components/izdemo/HumanCheck";
import { newLeadId } from "@/components/izdemo/zoho-lead";

import { submitPartnerApplication } from "./partner-lead";

/* ============================================================
   PartnerForm — the application, as a section of /partners.

   It lived on its own route for a day. It is back on the page because
   the page's last argument and the thing that acts on that argument
   should not be a navigation apart: a partner convinced by the
   objection handler is convinced NOW, and sending them to a second URL
   spends that.

   The component owns no nav, no footer and no theme — it is a card
   dropped into whatever section wants it, which is what makes it a
   section rather than a page.

   It asks four things beyond contact details: the track, the region,
   the accounts they already serve, and who they are. Everything else —
   margin, registration windows, coverage — is what the qualification
   call is for, and asking it here would filter out the partner who has
   not decided yet, which is most of them.

   Free-mail addresses are rejected on the same grounds as the demo
   form: an application from a gmail address is not a stricter standard,
   it is an address a partner agreement cannot be issued against.
   ============================================================ */

/* ============================================================
   THE PARTNER SIGNAL.

   Mirrors announceLead() in IzBookDemo, deliberately under a DIFFERENT
   event name. A partner application is not a sales conversion, and
   folding it into generate_lead would inflate the number the funnel
   report and every future Ads conversion are built on.

   Like the demo event it fires from the form rather than from a
   thank-you pageview: this POSTs with `mode: "no-cors"` and swaps in
   place, so Zoho's returnURL never fires and /thank-you-partner/ is
   never reached by this path.

   No personal data goes into the dataLayer. Name, email and phone stay
   in the CRM POST; this carries only the marketing trail.

   Same widened shape as announceLead: all fifteen attribution fields,
   the `lead_id` join key, and the two reserved-name aliases GA4 requires
   (`attr_gclid` for gclid, `lead_form_name` for form_name). See the
   longer note in IzBookDemo.tsx for why the names are doubled.
   ============================================================ */
/* The form's stable name: GA4's lead_form_name, the form id/name Zoho
   PageSense binds its Form Analytics tracker to, and the suffix of the
   PageSense goal. One value so the three cannot drift. Changing it
   un-binds the PageSense tracker; treat it as an interface. */
const LEAD_FORM_NAME = "partner";

function announcePartnerSignup(leadId: string) {
  try {
    const w = window as Window & { dataLayer?: unknown[] };
    w.dataLayer = w.dataLayer || [];
    const attr = getAttributionData();
    w.dataLayer.push({
      event: "partner_signup",
      lead_id: leadId,
      form_name: LEAD_FORM_NAME,
      ...attr,
      attr_gclid: attr.gclid, // gclid is a reserved GA4 parameter name
      lead_form_name: LEAD_FORM_NAME, // form_name is reserved too
    });
  } catch {
    // Analytics must never break the confirmation the applicant is owed.
  }

  /* Zoho PageSense goal — same pattern and same reasoning as announceLead
     in IzBookDemo.tsx: this form never navigates, so a thank-you-page
     conversion rule can never fire. `trackEvent` matches the PageSense
     goal whose custom event name is form_submitted_partner (case-
     insensitive). Its own try, so neither push can cost the other. */
  try {
    const w = window as Window & { pagesense?: unknown[] };
    w.pagesense = w.pagesense || [];
    w.pagesense.push(["trackEvent", `form_submitted_${LEAD_FORM_NAME}`]);
  } catch {
    // Same rule as above.
  }
}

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

export function PartnerForm() {
  const [values, setValues] = useState(EMPTY);
  const [track, setTrack] = useState(TRACKS[0].id);
  const [invalid, setInvalid] = useState<Partial<Record<FieldName, boolean>>>({});
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [failed, setFailed] = useState(false);
  /* The honeypot, the render clock and the Turnstile token. `checkNode`
     goes in the form; `check.proof()` travels with the submit. */
  const [check, checkNode] = useHumanCheck();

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
    const leadId = newLeadId();
    const res = await submitPartnerApplication({ ...values, track }, check.proof(), {
      leadId,
      clientId: getGaClientId(),
    });
    setSending(false);
    if (res.ok) {
      setSent(true);
      announcePartnerSignup(leadId);
    } else {
      check.reset();
      if (res.error === "free_mail" || res.error === "bad_email") {
        setInvalid({ email: true });
        document.getElementById("ptra-email")?.focus();
      } else {
        setFailed(true);
      }
    }
  }

  if (sent) {
    return (
      <div className="ptra-card">
        <div className="ptra-done" role="status">
          <p className="ptra-doneh">Application received.</p>
          <p>
            The partner team reads these directly. You will hear from a person, not an autoresponder
            sequence. If the fit is wrong we will tell you that too.
          </p>
          <p className="ptra-back">
            <a data-cta="partner_form" href="/book-a-demo/">See the demo you would be running</a>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="ptra-card">
      <form
        className="ptra-form"
        id={`ptra-form-${LEAD_FORM_NAME}`}
        name={`ptra-form-${LEAD_FORM_NAME}`}
        onSubmit={onSubmit}
        noValidate
      >
        <fieldset className="ptra-tracks">
          <legend>Which track?</legend>
          <div className="ptra-trackrow">
            {TRACKS.map((t) => (
              <label key={t.id} className={`ptra-trackopt${t.id === track ? " is-on" : ""}`}>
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
            Use your company address. Partner agreements are issued against a domain.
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
            This is the part we actually read. A line or two is enough.
          </span>
        </div>

        {checkNode}

        <button className="ptra-submit" type="submit" disabled={sending}>
          {sending ? "Sending…" : "Apply to partner"}
        </button>

        {failed && (
          <p className="ptra-failed" role="alert">
            That did not send. Mail <a href="mailto:sales@instasafe.com">sales@instasafe.com</a> and
            it reaches the same team.
          </p>
        )}
      </form>
    </div>
  );
}
