"use client";

import { useEffect, useState } from "react";
import { IzNav } from "@/components/home2/IzNav";
import { IzFooterGrid } from "@/components/home2/IzFooterGrid";
import { izFontVars } from "@/lib/iz-fonts";
import { IzLoginFinder } from "@/components/izlogin/IzLoginFinder";
import { supportPortalUrl } from "@/lib/find-login/portals";
import { IzDemoScene } from "./IzDemoScene";
import { useHumanCheck } from "./HumanCheck";
import { submitDemoLead, newLeadId } from "./zoho-lead";
import { getAttributionData, getGaClientId } from "@/components/consent/attribution";
import { track } from "@/lib/analytics";

/* ============================================================
   /book-a-demo — the access request.

   The page argues one thing and asks for one thing. On the left, an
   isometric room where the traffic runs device → junction → server and
   the control plane sits BESIDE that path issuing decisions; on the
   right, the form.

   There used to be a four-gate status rail above the fields —
   identity, organisation, work email, context — that resolved as the
   visitor typed. It was removed on purpose: it cost about 64px of card
   height, which was the difference between the form fitting in one
   viewport and not. A device that comments on the form is worth less
   than a form the visitor can see the end of.

   Free-mail addresses are rejected on the email field deliberately.
   Demo environments are provisioned against a company domain, so a
   gmail address is not a stricter lead standard, it is an address the
   provisioning step cannot use.

   Theme boilerplate matches IzResourceCenter / IzBlogPage exactly,
   including the shared `is-theme` storage key.
   ============================================================ */

type Theme = "dark" | "paper";
type FieldName = "firstname" | "lastname" | "company" | "email" | "phone" | "notes";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
/* Consumer mail providers. Matched on the domain's label, not as a
   substring of the whole address, so "aolinsurance.co.in" is not caught
   by "aol". */
const FREE_DOMAINS = new Set([
  "gmail.com", "googlemail.com", "yahoo.com", "yahoo.in", "yahoo.co.in",
  "hotmail.com", "outlook.com", "live.com", "aol.com", "icloud.com",
  "proton.me", "protonmail.com", "rediffmail.com", "zoho.com", "mail.com",
]);

const STEPS = [
  {
    n: "01",
    h: "We respond within one working day",
    p: "A solutions engineer — not an SDR script — reads your context and comes prepared for your environment.",
  },
  {
    n: "02",
    h: "A 45-minute walkthrough, mapped to you",
    p: "Live product against your use case: your app types, your identity provider, your device posture requirements, your auditor's questions.",
  },
  {
    n: "03",
    h: "Optional pilot in your own environment",
    p: "If it fits, we scope a pilot on your infrastructure — your gateways, your directory, your policies.",
  },
];

/* Capability facts, not customer counts. Every one of these is a
   property of the platform that can be demonstrated on the call. */
const FACTS = ["Since 2012", "25 device checks", "7 application types", "7 SIEM formats", "202 event types"];

const EMPTY: Record<FieldName, string> = {
  firstname: "", lastname: "", company: "", email: "", phone: "", notes: "",
};

/* ============================================================
   WHO IS ASKING.

   A large share of what arrives through this form is not a buyer. It is
   an employee of an existing customer whose ZTNA login stopped working,
   who searched "InstaSafe login" and landed here. Those submissions went
   into the sales CRM as leads, cost an SDR a call each, and still did
   not help the person, because their credentials are issued by their
   own company's IT helpdesk, not by us.

   So the form asks first. The answer is required and nothing is
   preselected, so the choice is a decision rather than a default left
   alone. "Already use InstaSafe" swaps the fields for the helpdesk
   notice and a ticket route to support@ — that path never calls
   /api/lead, so it never reaches Zoho CRM at all.

   The values are an analytics interface (`inquiry_type` on the
   dataLayer); rename them and the GA4 dimension splits in two.
   ============================================================ */
type InquiryType = "new_visitor" | "existing_customer";

const INQUIRY: { value: InquiryType; h: string; p: string; pContact?: string }[] = [
  { value: "new_visitor", h: "New to InstaSafe", p: "Book a tailored demo", pContact: "Sales, media or partnerships" },
  { value: "existing_customer", h: "Already a user", p: "Login or access help" },
];

const SUPPORT_EMAIL = "support@instasafe.com";
/* A ticket template, so the ticket that lands in Zoho Desk carries what
   the support engineer would otherwise have to ask for first. */
const SUPPORT_MAILTO =
  `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent("Support request: existing InstaSafe user")}` +
  `&body=${encodeURIComponent(
    "Company name:\nYour IT helpdesk contact (name / ticket number):\nWhat you were trying to do:\nWhat happened instead (error message or screenshot):\n"
  )}`;

function isBusinessEmail(v: string) {
  if (!EMAIL_RE.test(v)) return false;
  return !FREE_DOMAINS.has(v.split("@")[1].toLowerCase());
}

function Tick() {
  return (
    <svg viewBox="0 0 10 10" fill="none" aria-hidden="true">
      <path
        d="M1.5 5.5 4 8l4.5-6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* ============================================================
   THE CONVERSION SIGNAL.

   The GTM container was written expecting a pageview of
   /thank-you-demo to mean "lead booked" — the shape the old WordPress
   form had, where the browser POSTed a real form and Zoho redirected to
   its returnURL. This form does not navigate: it fetches with
   `mode: "no-cors"` and swaps to the granted state in place, so that
   pageview never happens and there is no /thank-you-demo route in this
   app to happen on. Left alone, generate_lead — the key event the whole
   funnel report and every future Ads conversion hangs off — would
   simply never fire.

   So the page says so itself. GTM must fire the GA4 generate_lead tag
   (and, once Ads are live, the conversion tag) on a CUSTOM EVENT named
   `demo_lead_submitted`, not on a thank-you pageview.

   No personal data goes into the dataLayer: names, email and phone stay
   in the CRM POST. This carries only the marketing trail, which the
   container can also read from window.InstaSafeAttribution, and which
   is empty by design for a visitor who refused marketing consent.

   ALL FIFTEEN attribution fields ride along now, not three. GA4 has a
   registered custom dimension for each, so the container maps them
   straight through — a YouTube lead and a LinkedIn lead are no longer
   indistinguishable the moment the lead is created. Two names are
   deliberately doubled because GA4 reserves the obvious ones:
   `gclid` is rejected as an event parameter, so it is also sent as
   `attr_gclid`; `form_name` collides with GA4's enhanced-measurement
   form events, so the value GA4 reads is `lead_form_name`. The plain
   keys stay for anything else on the dataLayer that already reads them.
   `lead_id` is the UUID also written to Zoho (LEADCF170), the key that
   lets a GA4 row and a CRM row be reconciled. None of these are PII.
   ============================================================ */
function announceLead(leadId: string, formName: string) {
  try {
    const w = window as Window & { dataLayer?: unknown[] };
    w.dataLayer = w.dataLayer || [];
    const attr = getAttributionData();
    w.dataLayer.push({
      event: "demo_lead_submitted",
      lead_id: leadId,
      form_name: formName,
      ...attr,
      attr_gclid: attr.gclid, // gclid is a reserved GA4 parameter name
      lead_form_name: formName, // form_name is reserved too
    });
  } catch {
    // Analytics must never break the confirmation the visitor is owed.
  }

  /* ZOHO PAGESENSE GOAL. This form never navigates, so a PageSense
     conversion rule waiting for a thank-you page can never fire — both
     Form Analytics trackers recorded zero conversions for three years
     because of it. The goal is pushed instead, from this same success
     branch, so it cannot disagree with the GA4 event above.

     The command is verified against PageSense's own dispatcher, not
     guessed: `trackEvent` routes to custom-event goals (type 6) and
     matches the name CASE-INSENSITIVELY against the goal's
     `custom_event_name`. So the goal in the PageSense UI must be named
     exactly form_submitted_book_a_demo / form_submitted_contact.

     Safe before PageSense loads, and if it never loads: the queue is a
     plain array that PageSense drains on arrival (after which it swaps in
     its own push), and nobody drains it otherwise. Its own try, so a
     PageSense failure cannot cost the GA4 event and vice versa. */
  try {
    const w = window as Window & { pagesense?: unknown[] };
    w.pagesense = w.pagesense || [];
    w.pagesense.push(["trackEvent", `form_submitted_${formName}`]);
  } catch {
    // Same rule as above.
  }
}

/* ---------- the contact page's channels and offices ----------
   /contact-us renders this page in its `contact` variant: same room,
   same form (a contact message is a lead the same team answers), the
   aside carrying where to write instead of what happens next. */
const CHANNELS = [
  { n: "SALES", h: "sales@instasafe.com", href: "mailto:sales@instasafe.com", p: "A walkthrough, a quote against your estate, a pilot. This is the address the form reaches." },
  { n: "MARKETING", h: "marketing@instasafe.com", href: "mailto:marketing@instasafe.com", p: "Media, interviews, events, sponsorships and any marketing collaboration." },
  { n: "SUPPORT", h: "support.instasafe.com", href: "https://support.instasafe.com/", p: "Existing customers raise tickets in the support portal. Phone: +91 844 844 8548." },
  { n: "CAREERS", h: "careers@instasafe.com", href: "mailto:careers@instasafe.com", p: "Open roles are on the careers page; applications and questions come here." },
];
/* The four Indian locations are the ones /about-us asserts: Bengaluru is
   the headquarters, Bhubaneswar the second office, Mumbai and Delhi the
   regional presences. Only Bengaluru's postal address is published, so
   the others carry what they are instead of an address invented to fill
   the line. */
/* An office carries `map` only when its postal address is published and
   precise enough that Maps resolves to the building rather than to the
   locality · Mumbai and Delhi have no published address, so they
   get no pin rather than a pin that lands on the wrong side of the city. */
const mapsHref = (q: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

const OFFICES: { n: string; h: string; p: string; map?: string }[] = [
  /* Matches the verified Google Business Profile and the registrar
     filings exactly, down to the floor. Changing it here without changing
     app/layout.tsx and the Business Profile together reintroduces the
     mismatch it was fixed for. */
  {
    n: "IN",
    h: "Bengaluru",
    p: "Headquarters. InstaSafe Technologies, 2nd Floor, 194, Akruti Chambers, Paramahansa Yoganand Road, Stage 2, Hoysala Nagar, Indiranagar, Bengaluru, Karnataka 560038",
    map: mapsHref("InstaSafe Technologies, Akruti Chambers, Paramahansa Yoganand Road, Indiranagar, Bengaluru, Karnataka 560038"),
  },
  {
    n: "IN",
    h: "Bhubaneswar",
    p: "Second office, covering the eastern region. InstaSafe Technologies, Suite No. 531, DLF Cyber City, Chandaka Industrial Estate, Patia, Bhubaneswar, Odisha 751024",
    map: mapsHref("DLF Cyber City, Chandaka Industrial Estate, Patia, Bhubaneswar, Odisha 751024"),
  },
  { n: "IN", h: "Mumbai · Delhi", p: "Regional presence for the western and northern markets." },
  {
    n: "US",
    h: "Walnut, California",
    p: "InstaSafe Inc, 340 S Lemon Ave, #1364 Walnut, CA 91789, United States. +1 (408) 400-3673",
    map: mapsHref("340 S Lemon Ave, Walnut, CA 91789, United States"),
  },
  {
    n: "DE",
    h: "Urbar, Germany",
    p: "InstaSafe Inc, Alte Strasse 6, 56182 Urbar, Germany",
    map: mapsHref("Alte Strasse 6, 56182 Urbar, Germany"),
  },
];

/* One list, rendered in both variants. The heading is the map link when
   there is an address to drop a pin on, plain text when there is not. */
function OfficeList() {
  return (
    <ol className="izdm-steps izdm-steps--keyed">
      {OFFICES.map((o) => (
        <li key={o.h} className="izdm-step">
          <span className="izdm-stepnum">{o.n}</span>
          <div>
            <h3>
              {o.map ? (
                <a className="izdm-link" href={o.map} target="_blank" rel="noreferrer">
                  {o.h}
                </a>
              ) : (
                o.h
              )}
            </h3>
            <p>{o.p}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

function ContactAside() {
  return (
    <>
      <p className="izdm-secnote">Where to write</p>
      {/* `--keyed`: the demo variant's first column holds a step number
          and 44px is plenty; here it holds a word, and MARKETING ran
          straight into the address beside it. */}
      <ol className="izdm-steps izdm-steps--keyed">
        {CHANNELS.map((c) => (
          <li key={c.n} className="izdm-step">
            <span className="izdm-stepnum">{c.n}</span>
            <div>
              <h3>
                <a className="izdm-link" href={c.href} {...(c.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}>
                  {c.h}
                </a>
              </h3>
              <p>{c.p}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className="izdm-secnote izdm-secnote--gap">Our offices</p>
      <OfficeList />
    </>
  );
}

export function IzBookDemo({ variant = "demo" }: { variant?: "demo" | "contact" } = {}) {
  const contact = variant === "contact";
  /* The variant's stable name. It is the `lead_form_name` GA4 reads, the
     form's id/name that Zoho PageSense binds its Form Analytics tracker
     to, and the suffix of the PageSense goal — one value, so the three can
     never disagree. Both variants render identical field markup, so this
     is the ONLY thing that tells the two trackers apart. Changing it
     un-binds the PageSense trackers; treat it as an interface. */
  const leadFormName = contact ? "contact" : "book_a_demo";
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

  const [inquiry, setInquiry] = useState<InquiryType | null>(null);
  const [inquiryMissing, setInquiryMissing] = useState(false);
  const chooseInquiry = (v: InquiryType) => {
    setInquiryMissing(false);
    if (v === inquiry) return;
    setInquiry(v);
    track("inquiry_type_selected", { inquiry_type: v, lead_form_name: leadFormName });
  };

  const [values, setValues] = useState(EMPTY);
  const [invalid, setInvalid] = useState<Partial<Record<FieldName, boolean>>>({});
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [failed, setFailed] = useState(false);
  /* The honeypot, the render clock and the Turnstile token. `check.node`
     goes in the form; `check.proof()` travels with the submit. */
  const [check, checkNode] = useHumanCheck();

  const set = (name: FieldName) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setValues((v) => ({ ...v, [name]: e.target.value }));
    setInvalid((s) => (s[name] ? { ...s, [name]: false } : s));
  };

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setFailed(false);

    /* The choice comes first. An existing user never gets here (their
       branch has no submit), so this only catches "chose nothing". */
    if (inquiry !== "new_visitor") {
      setInquiryMissing(true);
      document.getElementById("izdm-inq-new_visitor")?.focus();
      return;
    }

    const bad: Partial<Record<FieldName, boolean>> = {};
    if (values.firstname.trim() === "") bad.firstname = true;
    if (values.lastname.trim() === "") bad.lastname = true;
    if (values.company.trim() === "") bad.company = true;
    if (!isBusinessEmail(values.email.trim())) bad.email = true;
    if (values.notes.trim() === "") bad.notes = true;

    if (Object.keys(bad).length > 0) {
      setInvalid(bad);
      const first = Object.keys(bad)[0];
      document.getElementById(`izdm-${first}`)?.focus();
      return;
    }

    setSending(true);
    const leadId = newLeadId();
    const res = await submitDemoLead(values, check.proof(), {
      leadId,
      clientId: getGaClientId(),
    });
    setSending(false);
    if (res.ok) {
      setSent(true);
      announceLead(leadId, leadFormName);
    } else {
      /* A rejected challenge or a stale form is worth a retry with a
         fresh token; anything else is the generic failure with the
         sales@ fallback the form already shows. */
      check.reset();
      if (res.error === "free_mail" || res.error === "bad_email") {
        setInvalid({ email: true });
        document.getElementById("izdm-email")?.focus();
      } else {
        setFailed(true);
      }
    }
  }

  return (
    <div className={`iz ${izFontVars}`} data-theme={theme} data-system="orange">
      <IzNav theme={theme} onThemeChange={onThemeChange} />

      {/* ---------- stage ----------
          Three parts on a two-column, two-row grid:

            row 1 col 1  the headline
            row 2 spans  the room — full-bleed, starts BELOW the headline
            col 2 spans  the card — top-aligned with the headline

          That geometry is the whole layout argument. The card and the
          headline start on the same line, so the form is the first
          thing at eye level. The room begins where the type ends, so
          nothing is ever set over the drawing — the object cluster is
          ~730px tall and there is no arrangement where a three-line
          headline and the devices are not on top of each other. And
          because the room is its own grid row rather than a layer
          behind everything, the split is automatic at any type size. */}
      <section className="izdm-stage iz-railed">
        <div className="iz-wrap izdm-split">
          <div className="izdm-copy">
            <p className="izdm-eyebrow">{contact ? "Contact us" : "Book a demo"}</p>
            {contact ? (
              <>
                <h1 className="izdm-h1">
                  Talk to the <em>team</em>.
                </h1>
                <p className="izdm-lede">
                  Sales, support, media, partnerships — pick the channel, or send the form. A
                  person answers within one working day.
                </p>
              </>
            ) : (
              <>
                <h1 className="izdm-h1">
                  See InstaSafe ZTNA running against <em>your</em> use case.
                </h1>
                <p className="izdm-lede">
                  Forty-five minutes with a solutions engineer — your applications, your identity
                  stack, your compliance questions. Not a slide deck.
                </p>
              </>
            )}
          </div>

          <div className="izdm-roomslot">
            <IzDemoScene />
            <div className="izdm-scrim" aria-hidden="true" />
          </div>

          <div className="izdm-cardwrap">
            <div className="izdm-card">
              <div className="izdm-cardhead">
                <span className="izdm-tag">{contact ? "Contact request" : "Access request — demo environment"}</span>
                <span className="izdm-livedot" aria-hidden="true" />
              </div>

              {sent ? (
                <div className="izdm-granted" role="status">
                  <span className="izdm-badge">
                    <Tick />
                    Access granted
                  </span>
                  <p>
                    {contact
                      ? "Your message is in. The right person will reply within one working day."
                      : "Your demo request is in. A solutions engineer will reach you within one working day."}
                  </p>
                </div>
              ) : (<>
                {/* Outside the <form> on purpose: PageSense Form
                    Analytics binds to the form, and a support seeker
                    choosing their branch is not a lead starting it. */}
                <fieldset
                  className={`izdm-inq${inquiryMissing ? " is-invalid" : ""}`}
                  aria-describedby={inquiryMissing ? "izdm-inq-err" : undefined}
                >
                  <legend>Which describes you?</legend>
                  {/* THE SIGNPOST, above the choice rather than inside
                      the second option. The people this is for arrived
                      from a search for "InstaSafe login" and read the
                      page looking for a login box, not for a radio
                      group; one plain sentence in their own words is
                      what gets them to notice the branch exists. A
                      buyer skips a line of small type for free, which
                      is why it is a line and not a banner. */}
                  <p className="izdm-inq-note">
                    Trying to sign in to your company&apos;s InstaSafe?{" "}
                    <a className="izdm-link" href="/login/">
                      Find your login page
                    </a>
                    .
                  </p>
                  <div className="izdm-inq-opts">
                    {INQUIRY.map((o) => (
                      <label key={o.value} className="izdm-inq-opt" htmlFor={`izdm-inq-${o.value}`}>
                        <input
                          id={`izdm-inq-${o.value}`}
                          type="radio"
                          name="inquiry_type"
                          value={o.value}
                          required
                          checked={inquiry === o.value}
                          onChange={() => chooseInquiry(o.value)}
                        />
                        <span className="izdm-inq-mark" aria-hidden="true" />
                        <span className="izdm-inq-txt">
                          <strong>{o.h}</strong>
                          <span>{contact && o.pContact ? o.pContact : o.p}</span>
                        </span>
                      </label>
                    ))}
                  </div>
                  {inquiryMissing && (
                    <p id="izdm-inq-err" className="izdm-err is-shown" role="alert">
                      Pick one so we can send you to the right team.
                    </p>
                  )}
                </fieldset>

                {inquiry === "existing_customer" ? (
                  <div className="izdm-help" role="region" aria-live="polite" aria-label="Help for existing InstaSafe users">
                    <p className="izdm-help-h">Your IT team holds the keys</p>
                    <p>
                      InstaSafe ZTNA credentials and access permissions are managed directly by your
                      company&apos;s internal IT helpdesk. Please contact your organisation&apos;s IT
                      department for password resets or login access.
                    </p>
                    {/* THE LOOKUP, where the false lead was about to be
                        filed. Telling someone "contact your IT team" is
                        true and still leaves them where they started:
                        they came here because they could not find their
                        login page. So the branch now answers that first
                        and keeps the ticket routes underneath it.

                        One widget, shared with /login, so the copy and
                        the GA4 events cannot drift between the two
                        places this flow exists. Its own outcomes carry
                        the support@ and portal links (tagged
                        utm_medium=find_my_login), which is why the big
                        "Raise a ticket" button that used to sit here is
                        gone and only the small line below remains. */}
                    <IzLoginFinder variant="inline" />
                    {/* The route for someone who will not type anything.
                        Small type on purpose: the lookup above is the
                        better answer for almost everyone, and a ticket
                        that says only "I cannot log in" costs the
                        support engineer a round trip to find out which
                        portal the person belongs to. */}
                    <p className="izdm-help-alt">
                      Rather not type your email? Write to{" "}
                      <a className="izdm-link" href={SUPPORT_MAILTO}
                        onClick={() => track("support_ticket_click", { support_channel: "email", support_source: "demo_form", lead_form_name: leadFormName })}
                      >
                        {SUPPORT_EMAIL}
                      </a>{" "}
                      or open the{" "}
                      <a
                        className="izdm-link"
                        href={supportPortalUrl("demo_form")}
                        target="_blank"
                        rel="noreferrer"
                        onClick={() => track("support_ticket_click", { support_channel: "portal", support_source: "demo_form", lead_form_name: leadFormName })}
                      >
                        support portal
                      </a>
                      .
                    </p>
                    {/* The one existing-customer request that IS sales:
                        an admin adding seats or modules. Pointed at
                        sales@ rather than back into the lead form, so the
                        form stays a new-business signal. */}
                    <p className="izdm-help-alt izdm-help-admin">
                      Run InstaSafe for your company and want more users or modules? Write to{" "}
                      <a
                        className="izdm-link"
                        href="mailto:sales@instasafe.com?subject=Expanding%20our%20InstaSafe%20deployment"
                        onClick={() => track("support_ticket_click", { support_channel: "sales_expansion", lead_form_name: leadFormName })}
                      >
                        sales@instasafe.com
                      </a>
                      .
                    </p>
                  </div>
                ) : (
                <form
                  className="izdm-form"
                  id={`izdm-form-${leadFormName}`}
                  name={`izdm-form-${leadFormName}`}
                  onSubmit={onSubmit}
                  noValidate
                >
                  <div className="izdm-row">
                    <div className={`izdm-field${invalid.firstname ? " is-invalid" : ""}`}>
                      <label htmlFor="izdm-firstname">First name</label>
                      <input
                        id="izdm-firstname"
                        name="firstname"
                        type="text"
                        autoComplete="given-name"
                        placeholder="Sophia"
                        value={values.firstname}
                        onChange={set("firstname")}
                        aria-invalid={invalid.firstname ? true : undefined}
                      />
                      <span className="izdm-err">Enter your first name.</span>
                    </div>
                    <div className={`izdm-field${invalid.lastname ? " is-invalid" : ""}`}>
                      <label htmlFor="izdm-lastname">Last name</label>
                      <input
                        id="izdm-lastname"
                        name="lastname"
                        type="text"
                        autoComplete="family-name"
                        placeholder="Sharma"
                        value={values.lastname}
                        onChange={set("lastname")}
                        aria-invalid={invalid.lastname ? true : undefined}
                      />
                      <span className="izdm-err">Enter your last name.</span>
                    </div>
                  </div>

                  <div className="izdm-row is-single">
                    <div className={`izdm-field${invalid.company ? " is-invalid" : ""}`}>
                      <label htmlFor="izdm-company">Company</label>
                      <input
                        id="izdm-company"
                        name="company"
                        type="text"
                        autoComplete="organization"
                        placeholder="Acme Financial Services"
                        value={values.company}
                        onChange={set("company")}
                        aria-invalid={invalid.company ? true : undefined}
                      />
                      <span className="izdm-err">Enter your company name.</span>
                    </div>
                  </div>

                  <div className="izdm-row is-single">
                    <div className={`izdm-field${invalid.email ? " is-invalid" : ""}`}>
                      <label htmlFor="izdm-email">Work email</label>
                      <input
                        id="izdm-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="sophia@acme.com"
                        value={values.email}
                        onChange={set("email")}
                        aria-invalid={invalid.email ? true : undefined}
                      />
                      <span className="izdm-err">
                        Use your work email address — demo environments are provisioned
                        against your company domain.
                      </span>
                    </div>
                  </div>

                  <div className="izdm-row is-single">
                    <div className="izdm-field">
                      <label htmlFor="izdm-phone">
                        Phone <span className="izdm-opt">(optional)</span>
                      </label>
                      <input
                        id="izdm-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        placeholder="+91 98XXX XXXXX"
                        value={values.phone}
                        onChange={set("phone")}
                      />
                    </div>
                  </div>

                  <div className="izdm-row is-single">
                    <div className={`izdm-field${invalid.notes ? " is-invalid" : ""}`}>
                      <label htmlFor="izdm-notes">{contact ? "What can we help with?" : "What are you trying to solve?"}</label>
                      <textarea
                        id="izdm-notes"
                        name="notes"
                        placeholder="e.g. Replacing VPN for 400 remote users; RBI compliance audit in Q4; need device posture checks on BYOD."
                        value={values.notes}
                        onChange={set("notes")}
                        aria-invalid={invalid.notes ? true : undefined}
                      />
                      <span className="izdm-err">
                        One line of context is enough — it decides which engineer you get.
                      </span>
                    </div>
                  </div>

                  <p className="izdm-consent">
                    By submitting, you agree to the processing of personal data per our{" "}
                    <a className="izdm-link" href="/privacy-policy/">
                      Privacy Policy
                    </a>
                    .
                  </p>

                  {checkNode}

                  <button type="submit" className="izdm-submit" disabled={sending}>
                    {sending ? (contact ? "Sending…" : "Booking…") : contact ? "Send message" : "Book your demo"}
                    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path
                        d="M2 8h11m0 0L9 4m4 4-4 4"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>

                  {failed && (
                    <p className="izdm-formerr" role="alert">
                      That did not go through. Email{" "}
                      <a className="izdm-link" href="mailto:sales@instasafe.com">
                        sales@instasafe.com
                      </a>{" "}
                      and we will pick it up from there.
                    </p>
                  )}
                </form>
                )}
              </>)}
            </div>

            {/* ---------- what happens next ----------
                This used to be its own band under the stage, which left
                the column below the card empty — a tall stripe of room
                with nothing standing in it, which is the one place the
                drawing looked like wallpaper rather than a space. It
                reads better here anyway: "what happens next" is the
                answer to the question the submit button raises, so it
                belongs directly under the submit button. */}
            <aside className="izdm-aside">{contact ? <ContactAside /> : (<>
              <p className="izdm-secnote">What happens next</p>
              <ol className="izdm-steps">
                {STEPS.map((s) => (
                  <li key={s.n} className="izdm-step">
                    <span className="izdm-stepnum">{s.n}</span>
                    <div>
                      <h3>{s.h}</h3>
                      <p>{s.p}</p>
                    </div>
                  </li>
                ))}
              </ol>

              <p className="izdm-secnote izdm-secnote--gap">On the call</p>
              <div className="izdm-assurance">
                <strong>Your traffic never transits our cloud.</strong> InstaSafe&apos;s
                control plane decides; your data plane carries. Ask us to prove it on the
                call — the drawing on this page is the architecture, not a metaphor for it.
              </div>
              <ul className="izdm-facts">
                {FACTS.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>

              {/* The demo aside used to end at the facts, which left the
                  page with no physical address at all. Same list as
                  /contact-us, so the two can never drift apart. */}
              <p className="izdm-secnote izdm-secnote--gap">Our offices</p>
              <OfficeList />
            </>)}</aside>
          </div>
        </div>
      </section>

      <IzFooterGrid />
    </div>
  );
}
