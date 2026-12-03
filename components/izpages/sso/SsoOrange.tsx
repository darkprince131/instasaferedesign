"use client";

import { useEffect, useState } from "react";
import { IzNav } from "@/components/home2/IzNav";
import { IzFooterGrid } from "@/components/home2/IzFooterGrid";
import { ChatFaq } from "@/components/home2/ChatFaq";
import { IzRelatedRail } from "@/components/home2/IzRelatedRail";
import { IzSectionIndex } from "@/components/home2/IzSectionIndex";
import { IzSideNav, type SideNavItem } from "@/components/home2/IzSideNav";
import { SSO_FAQ } from "./sso-faq";
import { IZ_FX } from "@/components/iz-fx/fx.config";
import { Magnetic } from "@/components/v2/Magnetic";
import { useSectionReveals } from "@/components/home2/useIzMotion";
import { ListChecks, LockKey, UsersThree } from "@phosphor-icons/react";
import { IzAnswerStrip } from "@/components/home2/IzAnswerStrip";
import { AnswerSso } from "@/components/izanswer/AnswerSso";
import { IzOutcomes } from "@/components/izpages/pro/IzOutcomes";
import { SsoLogin } from "@/components/izoutcomes/artifacts/SsoLogin";
import { SsoWindowStack } from "@/components/izpages/sso/SsoWindowStack";
import { SsoProtocolSlider } from "@/components/izpages/sso/SsoProtocolSlider";
import { IzAgentCards } from "@/components/izpages/pro/IzAgentCards";
import { AggregateStack } from "@/components/home2/AggregateStack";
import { IzIntegrationGrid } from "@/components/home2/IzIntegrationGrid";
import type { AgentCard } from "@/components/izpages/pro/sections.config";
import { OneLoginRace } from "./OneLoginRace";
import "./oneloginrace.css";
import { IzQuickScan, type Spec } from "@/components/izpages/pro/IzQuickScan";
import "@/components/izpages/pro/quickscan.css";
import { IzFinalCta } from "@/components/home2/IzFinalCta";
/* `.izcta-*` lives in izfootergrid.css — the CTA panel and the lattice
   footer share one sheet. Without this the panel renders unstyled. */
import "@/components/home2/izfootergrid.css";
import { SsoFlowDiagram } from "./SsoFlowDiagram";
import { PasswordFatigueIz } from "./PasswordFatigueIz";
import { SsoHeroCells, SsoHeroScene } from "./SsoScenes";

/* ============================================================
   SsoOrange — v3 of the orange `.iz` SSO pilot page, rebuilt on
   the structural-grid system (izgrid.css) with corrected
   interaction placement:

   - HERO is fully static (no NodalField, no OneLoginRace) — fast,
     LCP/INP-friendly, message carried by copy + a static still-frame
     visual. `.iz-sec--railed` gives it the dashed-rail structure.
   - The ONE signature interactive is PasswordFatigueIz, placed at
     fold 2 where a scroller is already holding the question "why
     does password sprawl actually hurt?"
   - OneLoginRace has moved to its own page. What is left here is the
     still frame — 01:47 vs 0:09 — and a link. Nothing needed to
     understand or buy this page runs an animation clock.
   - Section variants alternate (railed → band → railed → open →
     cells → railed → open → band) so no two adjacent sections read
     the same, per the anti-monotony brief.
   ============================================================ */

type Theme = "dark" | "paper";
type DesignSystem = "orange" | "teal" | "violet" | "blue";

/* The contents, shared by the under-hero index and the sticky rail so
   the two can never disagree about what this page contains. Order is
   the page's own order; `quickscan` is the one the index highlights. */
const ANCHORS: SideNavItem[] = [
  { id: "password-problem", label: "The problem" },
  { id: "what", label: "What is SSO" },
  { id: "benefits", label: "Benefits" },
  { id: "use-cases", label: "Use cases" },
  { id: "included", label: "Capabilities" },
  { id: "applications", label: "Applications" },
  { id: "full-trail", label: "The record" },
  { id: "one-dashboard", label: "The portal" },
  { id: "race", label: "Sign-in simulator" },
  { id: "platform", label: "Platform" },
  { id: "quickscan", label: "Specifications" },
  { id: "faq", label: "FAQ" },
];

const Arrow = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

/* The three risks that come with a password per app. They sit under
   the fatigue simulator, which is the thing that makes them felt
   rather than read — the cards are the verdict, not the argument.

   NO INDEX NUMBERS. These used to carry 01 / 02 / 03 kickers, which
   is the pattern docs/no-index-numbers-rule.md exists to stop: a
   two-digit counter next to a heading that itself starts with a
   figure reads as one number. The kicker is now the category. */
const PROBLEMS = [
  {
    k: "Stolen passwords",
    t: "One reused password reaches many apps",
    d: "People reuse, and attackers count on it. A credential leaked from somewhere else becomes a sign-in attempt everywhere, and every extra password is one more that can be phished, reused or bought.",
  },
  {
    k: "Offboarding",
    t: "Leavers keep accounts nobody remembered",
    d: "Every application has its own account to close, and offboarding becomes a checklist of consoles someone has to remember exists. One missed console is a live login for someone who has already left.",
  },
  {
    k: "Visibility",
    t: "No single record of who opened what",
    d: "Without one sign-in point, “which applications did this person use last quarter?” means pulling logs out of every application separately — and it is a question that does eventually get asked.",
  },
];

/* Slot 4 · Benefits. Deliberately NOT boxed cards: the page already
   runs a bento above and a related-pages rail below, and a third grid
   of outlined boxes between them would read as the same section three
   times. These are three columns on the page's own ground, each
   opened by an accent hairline. */
const BENEFITS = [
  {
    k: "Security",
    t: "Shrink the password problem to one",
    d: "Protect a single sign-in with MFA and a device check instead of dozens of separate passwords you cannot see. Password reuse stops mattering when there is only one password left to reuse.",
  },
  {
    k: "Lifecycle",
    t: "Onboard and offboard by group",
    d: "Add a joiner to a group and the applications they are entitled to appear. Disable a leaver once and they cannot sign in to any of them.",
  },
  {
    k: "Audit",
    t: "Answer access questions with a report",
    d: "Every application sign-in is one line in one log, so “who opened what, when, and from where” is an export rather than an investigation.",
  },
];

/* Slot 5 · Use cases. Four situations, in the order they get asked
   about. Each one carries a three-fact strip and a link, and the
   layout alternates the strip left and right so four of them do not
   read as one long column.

   WHAT IS NOT HERE: applications with no SAML or OIDC support. SSO on
   this page means a signed assertion the application trusts, and an
   application that cannot read one does not get single sign-on from
   us — it gets secure access, which is a different claim and lives on
   the legacy-apps page. Saying otherwise is the one thing on this
   page a buyer could catch us on. */
const USE_CASES = [
  {
    eyebrow: "Keep your identity provider",
    title: "SSO behind Microsoft Entra ID, Okta or Google",
    body: [
      "Your identity provider carries on signing users in. InstaSafe integrates with it and onboards your users from there, then adds the device check and the Zero Trust access decision before any application opens. Nobody migrates, and no app integration is rebuilt.",
      "If you have no identity provider, InstaSafe can be one. The same page covers both: InstaSafe as the provider, or InstaSafe as a service provider behind yours.",
    ],
    facts: [
      ["Modes", "Identity provider, or service provider behind yours"],
      ["Integrates with", "Entra ID · Okta · Google Workspace · ADFS and other SAML providers"],
      ["Adds", "Device check · Zero Trust access decision"],
    ],
    cta: ["Identity provider SSO vs service provider SSO", "/blog/identity-provider-sso-vs-service-provider-sso/"],
  },
  {
    eyebrow: "Private apps",
    title: "SSO for internal apps that are not on the internet",
    body: [
      "Internal web apps, on-premises systems and admin consoles sit behind InstaSafe Zero Trust access, so they have no public address to attack. The ones that speak SAML 2.0 or OpenID Connect get true single sign-on through the gateway: the user is already signed in, and the application is handed a signed assertion rather than a login page.",
      "Older systems that speak neither get secure access rather than SSO — they are reachable through the same portal and the same policy, and they still ask for their own login. We say which is which rather than letting the word cover both.",
    ],
    facts: [
      ["Exposure", "No inbound connections, no public address"],
      ["Single sign-on", "Apps that speak SAML 2.0 or OpenID Connect"],
      ["Path", "Through InstaSafe Zero Trust access only"],
    ],
    cta: ["Legacy application access", "/solutions/legacy-apps/"],
  },
  {
    eyebrow: "Desktop and network gear",
    title: "One identity at the Windows desktop and the router console",
    body: [
      "On domain-joined Windows devices the morning's domain sign-in carries into the InstaSafe portal over Kerberos, so the day starts with no second prompt. Remote laptops get there the same way, because Always-On brings the tunnel up before anyone signs in. macOS and Entra-joined devices are supported too.",
      "Routers, switches and firewalls cannot do single sign-on at all. They can check administrators against InstaSafe over RADIUS or TACACS+, with the same account, the same groups and the same MFA — which is the useful half of the claim, stated accurately.",
    ],
    facts: [
      ["Desktop SSO", "Kerberos on domain-joined Windows; macOS and Entra-joined too"],
      ["Remote users", "Always-On brings the tunnel up before sign-in"],
      ["Network devices", "RADIUS · TACACS+, same account and MFA"],
    ],
    cta: ["How Always-On connectivity works", "/zero-trust-features/always-on/"],
  },
  {
    eyebrow: "Joiners and leavers",
    title: "Remove a leaver's access in one action",
    body: [
      "Add a joiner to a group in the directory you already maintain and their applications appear in the portal. Disable a leaver once and they can no longer sign in to any connected application.",
      "Private applications behind InstaSafe go further than a standard SSO integration can: the connection is cut immediately, so a session already open on the far side of the gateway stops there rather than running on until a token expires.",
    ],
    facts: [
      ["Joiner", "Add to a group in your directory"],
      ["Leaver", "Disable once; sign-in refused everywhere"],
      ["Open sessions", "Connections to private apps cut immediately"],
    ],
    /* straight to the glossary entry's anchor: the bare slug is a
       301 to exactly this, so linking the slug just adds a hop */
    cta: ["What is user provisioning and deprovisioning?", "/glossary/#what-is-user-provisioning-and-deprovisioning"],
  },
];

/* Slot 7 · Platform. Single sign-on answers WHO; these four answer
   what that user may then reach, from which device, over which path.
   Rendered on IzRelatedRail rather than a fourth card grid, because
   this section is four links to four product pages and that is what
   the rail is. */
const PLATFORM_LINKS = [
  {
    kind: "platform" as const,
    title: "Zero Trust Network Access",
    href: "/zero-trust-network-access/",
    desc: "Private apps take no inbound connections. A user reaches them only after the sign-in and the policy check pass.",
  },
  {
    kind: "platform" as const,
    title: "Device posture check",
    href: "/zero-trust-features/device-posture-check/",
    desc: "The device is checked against your rules before it connects, and a failing device is refused even with a valid sign-in.",
  },
  {
    kind: "platform" as const,
    title: "Contextual access",
    href: "/platform/contextual-access/",
    desc: "Location, time, device and role narrow what a signed-in user may open, evaluated on every request.",
  },
  {
    kind: "platform" as const,
    title: "Secure Enterprise Browser",
    href: "/secure-enterprise-browser/",
    desc: "For sensitive web apps, block copy-paste, downloads and screen recording after the user has signed in.",
  },
];

/* The three control claims, as animated cards on the 00an shell.
   Tone is not decoration — it is the verdict each mock reaches, and
   the wash under the card is tinted to match it. */
const SSO_CARDS: AgentCard[] = [
  {
    id: "mfa",
    title: ["MFA at the door,", "not a second door"],
    body: "The single login carries the strong factors — 6 methods, and which ones are required is decided by the group.",
    mock: "mfa",
    tone: "allow",
    aria:
      "A sign-in that collects multi-factor authentication on the same screen, with the required factors chosen by the group the user belongs to.",
  },
  {
    id: "bind",
    title: ["The password was right.", "The laptop was not."],
    body: "Optionally require an approved device even with perfect credentials.",
    mock: "bind",
    tone: "deny",
    aria: "A sign-in with valid credentials refused because the device is not bound to the user.",
  },
  {
    id: "offboard",
    /* PRECISION, not a smaller claim. This used to read "every
       application, every device and every session already open",
       which is more than a standard SAML integration can do — an app
       that already holds a session normally keeps it until it
       expires. What IS ours is the gateway: connections to private
       apps are cut on the spot. That is the sharper claim anyway,
       because identity-only products cannot make it. */
    title: ["One revoke,", "and the connection drops"],
    body: "One action refuses the leaver a sign-in everywhere, and cuts the live connection to every private app behind the gateway.",
    mock: "offboard",
    tone: "warn",
    fade: true,
    aria:
      "An administrator revoking access once, removing four applications and cutting two live connections immediately.",
  },
];


/* Quick scan — the block the content master (Vol 1 · /platform/sso) and
   the storyboard both list for this page and the build had dropped.

   Rows are the master's five, expanded to the grouped shape the sibling
   pages use, and every value is a fact this page or the site already
   states — no new claims. The master's sixth row is `Pricing
   $[X]/user/month [PLACEHOLDER]`; per-user pricing is not published
   anywhere on this site, so it is deliberately absent rather than
   carried over as a placeholder. */
const SSO_SPECS: Spec[] = [
  { group: "Protocols", label: "SSO protocols", value: "SAML 2.0 (IdP- and SP-initiated), OpenID Connect on OAuth 2.0" },
  { group: "Protocols", label: "Desktop SSO", value: "Kerberos — domain-joined Windows, macOS and Entra-joined devices" },
  { group: "Protocols", label: "Applications", value: "Any SAML 2.0 or OIDC application; 800+ already set up" },
  {
    group: "Protocols",
    label: "Not single sign-on",
    value: "RADIUS and TACACS+ carry the same identity and MFA to network gear that cannot do SSO",
  },
  { group: "Identity", label: "IdP role", value: "Native IdP, or SP behind the identity provider you already run" },
  {
    group: "Identity",
    label: "Integrates with",
    value: "Microsoft Entra ID (Azure AD), Okta, Google Workspace, ADFS and other SAML providers",
  },
  { group: "Identity", label: "Directories", value: "Active Directory, LDAP, Microsoft Entra ID, Google Workspace" },
  { group: "Identity", label: "Access control", value: "Access follows group membership; onboard users from your provider" },
  { group: "Identity", label: "Deployment", value: "SaaS, or on-premises / private cloud in your own data centre" },
  { group: "Security", label: "MFA at sign-in", value: "Six methods; the required set is chosen per group, not per app" },
  { group: "Security", label: "Device trust", value: "Optional binding and posture check on the same sign-in" },
  {
    group: "Security",
    label: "Adaptive step-up",
    value: "On groups with a risk profile configured: another factor, a narrower session, or a refusal",
  },
  {
    group: "Security",
    label: "Revocation",
    value: "One action refuses sign-in everywhere; connections to private apps are cut immediately",
  },
  { group: "Audit", label: "Sign-in log", value: "User, time, app, device, location, result and the rule that applied" },
  { group: "Audit", label: "Export", value: "202 event types; SIEM export in 7 formats, among them CEF, LEEF and JSON" },
];

export function SsoOrange() {
  const [theme, setTheme] = useState<Theme>("paper");
  const [system, setSystem] = useState<DesignSystem>("orange");
  /* the race is opt-in and stays on this page — see the note at #race */
  const [raceOpen, setRaceOpen] = useState(false);

  // theme bootstrap — identical pattern to Home2 (key = is-theme)
  useEffect(() => {
    try {
      const t = (localStorage.getItem("is-theme") as Theme) || "paper";
      setTheme(t === "dark" ? "dark" : "paper");
    } catch {}
  }, []);
  const setT = (t: Theme) => {
    setTheme(t);
    try {
      localStorage.setItem("is-theme", t);
    } catch {}
  };

  // design-system bootstrap — identical pattern to Home2 (key = is-system)
  useEffect(() => {
    try {
      const s = localStorage.getItem("is-system") as DesignSystem | null;
      if (s === "orange" || s === "teal" || s === "violet" || s === "blue") setSystem(s);
    } catch {}
  }, []);

  useSectionReveals();

  const scrollToRace = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    document.getElementById("race")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="iz" data-theme={theme} data-system={system} data-fx={IZ_FX.backlight ? undefined : "off"}>
      <IzNav theme={theme} onThemeChange={setT} />

      {/* ---------------- HERO — static, no interaction ---------------- */}
      <section className="iz-hero izsso-hero iz-sec--railed">
        <span className="iz-cross iz-cross--tl" aria-hidden="true" />
        <span className="iz-cross iz-cross--tr" aria-hidden="true" />
        <span className="iz-cross iz-cross--bl" aria-hidden="true" />
        <span className="iz-cross iz-cross--br" aria-hidden="true" />
        <div className="iz-wrap izsso-hero-grid">
          <div className="izsso-hero-copy">
            <span className="iz-ey">Single sign-on</span>
            {/* THE HEADLINE NAMES THE CATEGORY, THEN THE DIFFERENCE.
                "Log in once. Get everything you're allowed." was a
                nice line that any SSO vendor could run. What Okta and
                Entra ID cannot say as easily is "private apps": the
                internal systems that have no public address, reached
                through our own gateway. "Private" is load-bearing and
                it is exactly true — those apps get a signed assertion
                through the gateway, not just a network path. The
                compound holds on one line until the phone breakpoint. */}
            <h1 className="iz-h1 izsso-h1">
              <em className="izsso-keep">Single sign-on</em> for cloud and private apps
            </h1>
            {/* PLAIN WORDS (user call, 26 Nov). "with one set of credentials"
                and "apps that never touch the internet" are accurate and are
                not how anyone says it. The claims are unchanged — one
                sign-in, MFA and device checked there, SaaS plus private apps
                plus the Windows desktop, one policy, works behind an existing
                IdP — in shorter sentences. */}
            <p className="iz-lead izsso-def">
              Single sign-on (SSO) lets people sign in once and open every app they are allowed to use.
            </p>
            <p className="izsso-edge">
              One sign-in, checked for MFA and a safe device. It opens your SaaS apps, your internal apps that are not
              on the internet, and the Windows desktop — under one policy. Already on Entra ID or Okta? InstaSafe
              works behind them.
            </p>
            <div className="iz-hero-cta">
              <Magnetic>
                <a data-cta="sso_orange" href="/book-a-demo/" className="iz-btn iz-btn-pri">
                  Book a demo <Arrow />
                </a>
              </Magnetic>
              {/* points at the race, which is the thing worth watching —
                  the old target was the copy section above it */}
              {/* The simulator now closes the capabilities section,
                  beside the portal it is a demonstration of, rather
                  than sitting on its own before any of them. The
                  anchor is unchanged, so this button still lands on
                  it. */}
              <a href="#race" className="iz-btn iz-btn-ghost" onClick={scrollToRace}>
                Try the sign-in simulator ↓
              </a>
            </div>
          </div>
          <div className="izsso-hero-visual">
            <SsoHeroScene />
          </div>
        </div>
      </section>

      {/* the four claims the hero picture makes, stated plainly */}
      <SsoHeroCells />

      {/* The contents, under the hero and not sticky, with the spec
          sheet pulled out as a shortcut. This page runs twelve
          sections before the checklist, and an evaluator comparing
          three products this afternoon should not have to scroll
          through the explanation to find out whether we answer their
          RFP. The rail below does the "where am I" job once they are
          already moving; this does the "where do I start" one. */}
      <IzSectionIndex items={ANCHORS} highlight="quickscan" />

      {/* The sticky rail this page never had — every sibling platform
          page carries it. */}
      <IzSideNav items={ANCHORS} />

      {/* ---------------- THE SIGNATURE — password fatigue (fold 2) ---------------- */}
      <section className="iz-section iz-sec--band" id="password-problem">
        <div className="iz-wrap">
          <div className="iz-reveal iz-headblock">
            <span className="iz-ey">The problem</span>
            <h2 className="iz-h2">
              Three risks that come with <em>a password per app</em>.
            </h2>
            <p className="iz-lead">
              Sign in to a few applications the old way first. The simulator below is the argument; the three cards
              under it are the verdict.
            </p>
          </div>
        </div>
        <div className="iz-reveal">
          <PasswordFatigueIz />
        </div>
        <div className="iz-wrap">
          <div className="iz-bento iz-reveal iz-block-top">
            {PROBLEMS.map((p) => (
              <div key={p.t} className="iz-bento-cell iz-fx-card c-sm">
                {/* the kicker is the category, never a counter — see
                    the note on PROBLEMS above */}
                <span className="iz-kicker">{p.k}</span>
                <h3>{p.t}</h3>
                <p>{p.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- PLAIN ANSWER ---------------- */}
      <section className="iz-section iz-sec--open" id="what">
        <div className="iz-wrap">
          <IzAnswerStrip
            variant="proof"
            eyebrow="Single sign-on"
            heading="What is SSO?"
            question="One login session,"
            emphasis="honoured"
            questionTail="by many applications."
            answer="Single sign-on (SSO) is an authentication method that lets a user sign in once to a trusted identity provider and then open many applications without signing in again. Each application trusts a signed message from the identity provider — usually a SAML assertion or an OpenID Connect token — instead of keeping its own password for that user."
            /* The four points are now HOW IT WORKS, step by step, plus
               the comparison people actually search for. The old four
               (Security / Operations / Experience / Visibility) were
               benefits, and benefits now have their own section below
               — which is where a reader looks for them, and is not
               what somebody asking "what is SSO" wants first. */
            points={[
              {
                title: "The user opens an app",
                body: "Salesforce, say. The application does not show a password box; it sends the user to the identity provider and waits to hear back.",
              },
              {
                title: "The identity provider signs them in",
                body: "One sign-in, carrying everything you require of it: the password, the second factor, and the check on the device it is being typed on.",
              },
              {
                title: "It sends the app a signed message",
                body: "Who the user is and which groups they belong to, signed so the application can verify it came from the provider and was not altered on the way.",
              },
              {
                title: "SSO vs MFA: the most-asked question",
                body: "SSO decides how often people sign in: once. MFA decides how strongly they prove who they are at that one sign-in. They are not alternatives — together they replace many weak logins with a single strong one.",
              },
            ]}
            ctas={[
              { label: "Book a demo", href: "/book-a-demo/", primary: true },
              { label: "Identity & Access", href: "/platform/iam/" },
            ]}
            long={[
              "Single sign-on means one login session, honoured by many applications. The user signs in to the identity provider; every application afterwards asks the provider whether this person is who they claim to be, and trusts the answer rather than asking for a password of its own.",
              "The next application in the morning skips the sign-in entirely, because the session already exists. That is the whole trick, and it is also why the one session is worth defending properly.",
            ]}
            slot={{ kind: "art", art: AnswerSso }}
            /* "1 login to defend · 1 action to offboard · 3 protocols"
               was a scorecard: two of the three were ones, which is a
               slogan set in numerals rather than a fact anyone can
               check. These three are checkable. */
            stats={[
              { n: "800+", label: "applications already set up" },
              { n: "3", label: "SSO protocols — SAML, OAuth, OIDC" },
              { n: "202", label: "event types in the sign-in log" },
            ]}
          />
        </div>
      </section>

      {/* ---------------- HOW SSO FLOWS ---------------- */}
      <section className="iz-section iz-sec--railed">
        <span className="iz-cross iz-cross--tl" aria-hidden="true" />
        <span className="iz-cross iz-cross--tr" aria-hidden="true" />
        <span className="iz-cross iz-cross--bl" aria-hidden="true" />
        <span className="iz-cross iz-cross--br" aria-hidden="true" />
        <div className="iz-wrap">
          <div className="iz-reveal iz-headblock center">
            <span className="iz-ey">How it flows</span>
            <h2 className="iz-h2">
              From your directory to every app — in <em>one token</em>.
            </h2>
          </div>
          <div className="iz-reveal">
            <SsoFlowDiagram />
          </div>
        </div>
      </section>

      {/* ---------------- BENEFITS ----------------
          The three things that change, for the reader who stops here.
          Borderless on purpose: the bento above and the rail below
          are both boxed, and a third outlined grid between them would
          make the middle of the page read as one repeated section. An
          accent hairline opens each column instead. */}
      <section className="iz-section iz-sec--open" id="benefits">
        <div className="iz-wrap">
          <div className="iz-reveal iz-headblock">
            <span className="iz-ey">Benefits</span>
            <h2 className="iz-h2">
              What changes with <em>single sign-on</em>.
            </h2>
            <p className="iz-lead">Dozens of logins become one, and that one is protected properly.</p>
          </div>
          <div className="izsso-ben iz-reveal iz-block-top">
            {BENEFITS.map((b) => (
              <div className="izsso-ben-col" key={b.k}>
                <span className="izsso-ben-k">{b.k}</span>
                <h3>{b.t}</h3>
                <p>{b.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- USE CASES ----------------
          Four situations, each with its three-fact strip and a link
          onward. The strip alternates side so four of them do not
          read as one long column, and there is no illustration: these
          are situations rather than screens, and drawing four new
          ones to fill the space is how a page gets slower without
          getting clearer. */}
      <section className="iz-section iz-sec--railed" id="use-cases">
        <span className="iz-cross iz-cross--tl" aria-hidden="true" />
        <span className="iz-cross iz-cross--tr" aria-hidden="true" />
        <span className="iz-cross iz-cross--bl" aria-hidden="true" />
        <span className="iz-cross iz-cross--br" aria-hidden="true" />
        <div className="iz-wrap">
          <div className="iz-reveal iz-headblock">
            <span className="iz-ey">Use cases</span>
            <h2 className="iz-h2">
              Where InstaSafe SSO <em>fits</em>.
            </h2>
            <p className="iz-lead">
              The four we are asked about most, from keeping the identity provider you already pay for to the leaver
              who still has a login somewhere.
            </p>
          </div>
          <div className="izsso-uc iz-block-top">
            {USE_CASES.map((u, i) => (
              <article className={`izsso-uc-row iz-reveal${i % 2 ? " is-flip" : ""}`} key={u.title}>
                <div className="izsso-uc-copy">
                  <span className="iz-ey">{u.eyebrow}</span>
                  <h3>{u.title}</h3>
                  {u.body.map((para) => (
                    <p key={para.slice(0, 32)}>{para}</p>
                  ))}
                </div>
                <div className="izsso-uc-side">
                  <dl className="izsso-uc-facts">
                    {u.facts.map(([k, v]) => (
                      <div key={k}>
                        <dt>{k}</dt>
                        <dd>{v}</dd>
                      </div>
                    ))}
                  </dl>
                  <a className="izsso-uc-cta" href={u.cta[1]}>
                    {u.cta[0]} <Arrow />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- WHAT SSO INCLUDES ----------------
          This was a grid of six equal cells, which made "SAML 2.0,
          OAuth, OpenID Connect" exactly as prominent as "one
          dashboard" — and the protocol line is the most load-bearing
          fact on the page for the reader who is actually evaluating.
          The six are now shown at the size each deserves: protocols
          as a track you can find your own entry in, the three control
          claims as animated cards that show the beat rather than
          asserting it, and the trail as the aggregate deck. "One
          dashboard" is the window stack immediately below. */}
      <section className="iz-section iz-sec--cells" id="included">
        <div className="iz-wrap">
          <div className="iz-reveal iz-headblock">
            <span className="iz-ey">Capabilities</span>
            <h2 className="iz-h2">
              What InstaSafe SSO <em>includes</em>.
            </h2>
            <p className="iz-lead">
              One login is the surface. Underneath it are the protocols your estate already speaks, the checks that
              login carries, and the record it leaves behind.
            </p>
            {/* THE LIST IS NOT ALL ONE THING, AND SAYING SO IS THE
                POINT. SAML, OIDC and Kerberos give true single
                sign-on: the user is not asked again. RADIUS, TACACS+
                and LDAP carry the same identity to places that cannot
                do SSO at all, and FIDO2 is a factor rather than a
                protocol for reaching apps. Lumping eight together
                under "8 protocols, one login" was the old claim, and
                an engineer reads straight through it. */}
            <p className="iz-lead izsso-cap-note">
              Three of these are single sign-on — SAML 2.0, OpenID Connect and Kerberos, where the application does
              not ask again. The rest carry the same identity, groups and MFA to the places that cannot do SSO at
              all.
            </p>
          </div>
          <div className="iz-reveal iz-block-top">
            <SsoProtocolSlider />
          </div>
        </div>
      </section>

      {/* ---------------- THE THREE CONTROL CLAIMS (00an) ----------------
          MFA, device binding and offboarding are each a claim that is
          easy to write and hard to believe, so each one gets the
          hover-played mock instead of a sentence. The washes are not
          decoration: mint says something was verified, pink says
          something was refused, peach says the product is acting. */}
      <IzAgentCards
        className="izsso-cards"
        items={SSO_CARDS}
        head={
          <>
            <h2 className="izac-title">
              MFA and a device check on <mark>the one sign-in</mark>.
            </h2>
            {/* "Hover any card to watch it happen" came off: it is an
                instruction a touch device cannot follow, and the cards
                have to say their piece without the cursor. What is
                left is the claim itself. */}
            <p className="izac-sub">
              Choose the factors each group must use — authenticator codes for plant staff, security keys for
              administrators — and optionally require an approved device as well. The factor is set on the group, so a
              new application never needs its own MFA setup.
            </p>
          </>
        }
      />

      {/* ---------------- WHICH APPLICATIONS ----------------
          The homepage SSO wall, reused. Same marquee of real logos,
          but the question above it changes: the homepage asks "what is
          SSO", and a reader who has got this far already knows. What
          they want now is whether their own application is on the
          list, so the copy answers that and the CTA goes to the full
          set of application pages rather than back to an SSO explainer. */}
      <section className="iz-section" id="applications">
        <div className="iz-wrap">
          <div className="iz-reveal">
            <IzIntegrationGrid
              copy={
                <>
                  <span className="iz-ey">Which applications</span>
                  <h2 className="iz-h2">
                    If it speaks SAML, <em>it is already on the list</em>.
                  </h2>
                  <p className="izig-body">
                    The logos moving alongside are the ones we are asked about most, not the limit of what we support.
                    Support is a protocol question rather than a catalogue question: anything that speaks SAML 2.0 or
                    OpenID Connect can sit behind this login, and more than 800 applications have already been set up
                    this way.
                  </p>
                  <p className="izig-body">
                    The ones with their own integration page are simply the ones where setup has a wrinkle worth
                    writing down — a non-standard assertion, a desktop client, a legacy console that never learned
                    SAML at all.
                  </p>
                  {/* Labels are <span>s so they become grid items — see the
                      note in izintegrationgrid.css. "800+" is exactly the
                      value that broke the old fixed 28px column. */}
                  <ul className="izig-facts">
                    <li>
                      <b>800+</b> <span>applications already set up</span>
                    </li>
                    <li>
                      <b>Any</b> <span>SAML 2.0 or OpenID Connect app works</span>
                    </li>
                    <li>
                      <b>1</b> <span>sign-in in front of every one</span>
                    </li>
                  </ul>
                  {/* CTA REMOVED — 2026-11-12 audit. "Every supported
                      application" pointed at
                      /solutions/idam-authentication-protocols/, another
                      of the 18 scaffold routes. The promise in the
                      label is one this page keeps better than that page
                      does: the protocol slider higher up IS the list.
                      Tracked in docs/cta-audit.md. */}
                </>
              }
            />
          </div>
        </div>
      </section>

      {/* ---------------- FULL TRAIL ----------------
          Deliberately NOT the live activity feed (00l). A streaming
          event list already appears elsewhere in the system and a
          second one here would read as the same component twice. The
          claim on this page is not "watch it happen live", it is
          "it was all written down and you can report on it" — which
          is what the aggregate deck says. */}
      <section className="iz-section iz-sec--open" id="full-trail">
        <div className="iz-wrap">
          {/* Two columns, because the deck is a fixed 560px card and a
              1200px wrap left it stranded against 640px of nothing. */}
          <div className="izsso-trail iz-reveal">
            <div className="iz-headblock">
              <span className="iz-ey">The record</span>
              <h2 className="iz-h2">
                A record of <em>every sign-in</em>.
              </h2>
              {/* One sentence that names the seven fields, in place of
                  a headline that listed four of them and a lead that
                  listed the rest again under three bullets. The event
                  count is not repeated here either: AggregateStack
                  carries "202 event types" as its own eyebrow, two
                  inches to the right. */}
              <p className="iz-lead">
                Each sign-in is logged with the user, time, application, device, location, result, and the policy
                rule that allowed or refused it. Report on it in the console, or send it to your SIEM in seven
                formats — among them CEF, LEEF and JSON.
              </p>
            </div>
            {/* NO LINK, ON PURPOSE — 2026-11-12 CTA audit.
                This pointed at /solutions/idam-reporting-and-analytics/,
                which is one of the 18 routes still rendering the
                generic scaffold (hero, a six-point grid, a CTA, and
                nothing else). It answers 200 and it is indexed, so it
                looks fine from a link checker — but sending a reader
                who has just been told what gets logged to a stub is
                worse than ending the section where it ends. Restore
                the link once that page is built; the entry is in
                docs/cta-audit.md. */}
            <AggregateStack href={null} />
          </div>
        </div>
      </section>

      {/* ---------------- ONE DASHBOARD — the window stack (00ai) ----------------
          The page has already said "one login" in words, in a flow
          diagram and in a stopwatch. This is the same claim shown as
          what it actually looks like on a screen: three login screens
          looping through forgot-password, or one portal where the only
          password of the day was typed at 08:59. */}
      <section className="iz-section iz-sec--railed" id="one-dashboard">
        <span className="iz-cross iz-cross--tl" aria-hidden="true" />
        <span className="iz-cross iz-cross--tr" aria-hidden="true" />
        <span className="iz-cross iz-cross--bl" aria-hidden="true" />
        <span className="iz-cross iz-cross--br" aria-hidden="true" />
        <div className="iz-wrap">
          <div className="iz-reveal iz-headblock">
            <span className="iz-ey">The portal</span>
            <h2 className="iz-h2">
              One portal for every app <em>a user is allowed</em>.
            </h2>
            <p className="iz-lead">
              After one sign-in, people see the applications their role gives them and open any of them with a click.
              Applications they are not allowed do not appear. Flip the switch to watch the same morning without it:
              three apps, three sign-ins, and a reset link somewhere in every one of them.
            </p>
          </div>
          <div className="iz-reveal">
            <SsoWindowStack />
          </div>
        </div>
      </section>

      {/* ---------------- ONE-LOGIN RACE — opt-in, lazy-mounted ---------------- */}
      <section className="iz-section iz-sec--open" id="race">
        <div className="iz-wrap">
          <div className="iz-reveal iz-headblock">
            <span className="iz-ey">Sign-in simulator</span>
            <h2 className="iz-h2">
              Run the same morning <em>twice</em>.
            </h2>
            <p className="iz-lead">
              Six applications with six passwords and a reset somewhere in the middle, then the same six after one
              InstaSafe sign-in. A simulation with example timings — no account needed, and nothing here talks to a
              live directory.
            </p>
          </div>
          {/* THE RACE RUNS HERE (user call, 2026-08-14 — reverting the
              move to its own page).

              The button used to navigate to
              /single-sign-on/login-race. On a phone that route change is
              invisible: the nav and the footer are identical, so the
              reader lands on a page with almost no content, does not
              register that they left, and reads the sparseness as the
              page being broken. That is a worse failure than the one the
              split was solving.

              The still frame and the button stay, because the original
              reasoning about the animation still holds — a 13-second
              loop does not belong unasked on the page that has to
              explain SSO. It now REVEALS the race in place instead of
              navigating, so the two numbers are still what earns the
              click and nothing moves until it is asked for. The
              standalone page is untouched and still linkable. */}
          <div className="iz-reveal">
            {raceOpen ? (
              <OneLoginRace />
            ) : (
              <div className="iz-gridcell izsso-race-still">
                <div className="izsso-race-row">
                  <div className="izsso-race-stat">
                    <span className="izsso-race-label">Without SSO</span>
                    <span className="izsso-race-num deny">01:47</span>
                  </div>
                  <span className="izsso-race-vs">vs</span>
                  <div className="izsso-race-stat">
                    <span className="izsso-race-label">With InstaSafe</span>
                    {/* same format on both sides: "01:47 vs 0:09" made
                        the two numbers look like different units */}
                    <span className="izsso-race-num allow">00:09</span>
                  </div>
                </div>
                <button
                  type="button"
                  className="iz-btn iz-btn-pri izsso-race-btn"
                  onClick={() => setRaceOpen(true)}
                >
                  Run the simulator <Arrow />
                </button>
                <p className="izsso-race-cap">Example timings</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ---------------- PLATFORM ----------------
          The benchmark's finding was that SSO on its own is a
          commodity — Entra ID includes it, Okta and Duo bundle it —
          and that what competitors cannot copy cheaply is the rest of
          the policy being the same policy. So it gets a section
          rather than a scattering of links.

          Rendered on IzRelatedRail because this IS a rail of four
          product pages; a fourth grid of hand-built cards would have
          been the same thing drawn again. */}
      <section className="iz-section iz-sec--open" id="platform">
        <div className="iz-wrap">
          <div className="iz-reveal iz-headblock">
            <span className="iz-ey">Platform</span>
            <h2 className="iz-h2">
              How SSO fits <em>the rest of the policy</em>.
            </h2>
            <p className="iz-lead">
              Single sign-on answers who the user is. The rest of InstaSafe decides what that user may reach, from
              which device, over which path — in the same access policy, not a second product.
            </p>
          </div>
          <div className="iz-reveal iz-block-top">
            <IzRelatedRail variant="cards" label="In the same policy" links={PLATFORM_LINKS} />
          </div>
        </div>
      </section>

      {/* ---------------- THREE OUTCOMES ----------------
          Now the shared IzOutcomes section, on the SsoLogin artifact
          (sprawl → one credential → every session). The hand-rolled
          three-column list it replaces carried no artifact, which is
          the one thing the three-outcomes rule requires. */}
      <div id="outcomes">
        <IzOutcomes
          side="left"
          tag="SSO outcomes"
          title={["One door.", "Everything", "behind it."]}
          accentFrom={1}
          sub="Fifty logins collapse into one, and that one is the login you can afford to defend properly."
          artifact={SsoLogin}
          outcomes={[
            {
              Icon: LockKey,
              title: "The password problem shrinks to one",
              body: "Defend one login properly instead of fifty badly. Reuse stops mattering when there is nothing left to reuse it across.",
            },
            {
              Icon: UsersThree,
              title: "Joiner-leaver in minutes",
              body: "Access follows group membership. Disabling the user is offboarding — refused everywhere at once, and cut immediately on the private apps behind the gateway.",
            },
            {
              Icon: ListChecks,
              title: "Access becomes auditable",
              body: "Every application login is one line in one log, so the audit question is a report rather than an investigation.",
            },
          ]}
        />
      </div>

      {/* ---------------- QUICK SCAN ----------------
          Mandated by the content master ("a Plain answer section for
          readers new to the concept + a Quick scan spec block for
          experts — both are mandatory on every product page") and
          listed in the storyboard; this page had shipped without it.
          Placed after the outcomes and before the FAQ, which is where
          MfaPage and PosturePage put theirs. */}
      <div id="quickscan">
        <IzQuickScan
          specs={SSO_SPECS}
          subject="InstaSafe SSO"
          title={
            <>
              Single sign-on, <em>as a checklist</em>.
            </>
          }
          lead="Tick what your evaluation actually needs and copy the shortlist straight into your ticket. Filtering hides rows; it never clears a tick."
        />
      </div>

      {/* ---------------- FAQ ---------------- */}
      <section className="iz-section iz-sec--open" id="faq">
        <div className="iz-wrap">
          <ChatFaq
            items={SSO_FAQ}
            eyebrow="SSO FAQ"
            heading={
              <>
                Single sign-on, <em>answered</em>.
              </>
            }
            /* "our assistant answers on the spot" promised a thing
               that does not exist and described a thing that was a
               problem: the answers only arrived on a click, so a
               crawler saw five questions and no answers. They are in
               the HTML now, and the route marks them up as FAQPage. */
            sub="Tap a question, or open them all and read straight through."
            ctaHref="/contact-us/"
            ctaLabel="Talk to us"
          />
        </div>
      </section>

      {/* ---------------- FINAL CTA ----------------
          The shared lattice panel, with this page's copy. It used to be
          a hand-rolled `.iz-final` band — a heading, a line and one
          button on flat ground — which is why the page ended flat while
          every sibling closes on the drawn panel. Same component, same
          chassis; only the two lines in the middle are SSO's. */}
      <IzFinalCta
        reveal={false}
        title={
          <>
            Give your team <em>one sign-in.</em>
          </>
        }
        sub="Single sign-on with MFA and device checks built into the login itself. See it running on your own applications in 30 minutes."
        secondaryLabel="Talk to sales"
        secondaryHref="/contact-us/"
        /* "Already have an IdP? InstaSafe runs as SP behind it" came
           off this line: it is now the first use case, where it has
           room to be explained rather than compressed into a tertiary
           link. The deployment link matches the MFA page's close. */
        tertiaryLabel="Regulated, air-gapped, or on-premises? See deployment options"
        tertiaryHref="/why-instasafe-zero-trust/"
      />

      {/* ---------------- FOOTER ---------------- */}
      <IzFooterGrid />
    </div>
  );
}
