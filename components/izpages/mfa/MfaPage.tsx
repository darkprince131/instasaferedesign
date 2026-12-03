"use client";

import { useEffect, useState } from "react";
import { Certificate, Fingerprint, Prohibit, Scales, SlidersHorizontal, Question } from "@phosphor-icons/react";

import { IzAnswerStrip } from "@/components/home2/IzAnswerStrip";
import { IzFinalCta } from "@/components/home2/IzFinalCta";
import { IzFooterGrid } from "@/components/home2/IzFooterGrid";
import { IzLogoMarquee } from "@/components/home2/IzLogoMarquee";
import { IzNav } from "@/components/home2/IzNav";
import { IzSideNav } from "@/components/home2/IzSideNav";
import { IzSectionIndex } from "@/components/home2/IzSectionIndex";
import { ChatFaq } from "@/components/home2/ChatFaq";
import { AnswerMfa } from "@/components/izanswer/AnswerMfa";
import { MfaEngine } from "@/components/izoutcomes/artifacts/MfaEngine";
import { DecisionFlow } from "@/components/izpages/contextual/ContextualScenes";
import { IzOutcomes } from "@/components/izpages/pro/IzOutcomes";
import { IzTestimonial } from "@/components/izpages/pro/IzTestimonial";
import { MFA_FAQ } from "./mfa-faq";
import { MfaMethods } from "./MfaMethods";
import { MfaRank } from "./MfaRank";
import { MfaSaasConsole, MfaDesktopLogin } from "./MfaApplies";
import { MfaNetworkHub } from "./MfaNetworkHub";
import { MfaBadges } from "./MfaBadges";
import { IzQuickScan } from "@/components/izpages/pro/IzQuickScan";
import { MFA_SPECS } from "@/components/izpages/pro/quickscan.data";
import { ConsoleRow } from "@/components/home2/ConsoleRow";
import { ExplodedLaptopStatic } from "@/components/iz-fx/ExplodedLaptop";
import { MfaSimulator } from "@/components/v3/MfaSimulator";
import { Magnetic } from "@/components/v2/Magnetic";
import { izFontVars } from "@/lib/iz-fonts";

import { MfaHeroCells, MfaHeroScene } from "./MfaScenes";

/* ============================================================
   /multifactor-authentication — SEO-locked live URL.

   ▸ WHAT THE NOV-10 REWRITE CHANGED ◂
   Copy, section order, and four additions. No component's markup or
   mechanism was touched: the methods still run on the C38 triptych,
   coverage still runs on ConsoleRow, the outcomes still run on
   IzOutcomes. Everything below re-cargoes what already exists.

   New sections, in page order:
     · "Which MFA method is most secure?" — MfaRank, a strength
       ladder on CISA's tiering. It is the most-searched question
       about MFA and the page previously did not answer it.
     · Adaptive MFA — borrows DecisionFlow from contextual-access,
       because it is literally the same policy engine. Carries the
       precondition in the copy: step-up needs risk profiles set.
     · Customer story — IzTestimonial with the approved, verbatim
       quote from the life-insurance case study, which is the one
       named deployment on this site where MFA is the subject.
     · FAQ — ChatFaq, with FAQPage JSON-LD emitted by the route.

   ▸ THE HERO LEADS WITH THE CLAIM, NOT THE FEATURE COUNT ◂
   "Phishing-resistant MFA" is the whole headline. MFA itself is a
   commodity — free with Entra ID, bundled with Okta and Duo — so the
   page cannot lead on having it. It leads on the two things that are
   hard to copy: phishing-resistant factors (FIDO2 keys and passkeys,
   confirmed shipping) and MFA on the surfaces outside the browser,
   under one access policy.

   ▸ WHAT IS DELIBERATELY NOT CLAIMED ◂
   · No "8 auth profiles" anywhere. It read as a product cap.
   · macOS and Linux OS logon is NOT claimed. Windows only today,
     and the desktop row says so rather than leaving it ambiguous.
   · Continuous facial verification gets one honest sentence in the
     adaptive section: built for a customer, not packaged. It is off
     the hero, off the methods list and out of the spec sheet.
   · No Indian compliance frameworks until a customer has mapped
     InstaSafe MFA to one. The three seals stay as they were.
   ============================================================ */

const ANCHORS = [
  { id: "what", label: "What is MFA", icon: Fingerprint },
  { id: "methods", label: "The six methods", icon: Fingerprint },
  { id: "strongest", label: "Strongest method", icon: Scales },
  { id: "applies", label: "Where it applies", icon: SlidersHorizontal },
  { id: "adaptive", label: "Adaptive MFA", icon: SlidersHorizontal },
  { id: "windows-login", label: "The Windows logon", icon: Fingerprint },
  { id: "quickscan", label: "Specifications", icon: Certificate },
  { id: "signature", label: "Try the simulator", icon: SlidersHorizontal },
  { id: "outcomes", label: "Outcomes", icon: Prohibit },
  { id: "faq", label: "FAQ", icon: Question },
];

type Theme = "dark" | "paper";

export function MfaPage() {
  /* theme is page-scoped and shares Home2's storage key, so a visitor who
     picked dark on the homepage keeps it here */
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

  return (
    <div className={`iz ${izFontVars}`} data-theme={theme} data-system="orange">
      <IzNav theme={theme} onThemeChange={onThemeChange} />

      {/* ---------------- HERO ----------------
          Two paragraphs, in this order, doing two different jobs. The
          first is the plain definition of MFA: it carries the keyword
          and it is the sentence an AI answer engine lifts. The second
          is the only part that is about us. Neither is decoration, so
          neither gets folded into the other. */}
      <header className="mfa-hero">
        <div className="iz-wrap mfa-hero-in">
          <div>
            <span className="iz-ey">Multi-factor authentication</span>
            {/* The compound holds together on one line down to the
                phone breakpoint, because "Phishing-" alone on a line
                is the one way this headline can read badly. The
                hyphen is an ORDINARY hyphen and the nowrap is CSS: a
                U+2011 non-breaking hyphen cannot break even when the
                phone rule allows wrapping, and at 375px it pushed the
                headline past the gutter. */}
            <h1 className="iz-h1 mfa-hero-h1">
              <em className="mfa-nb">Phishing-resistant</em> MFA
            </h1>
            {/* PLAIN WORDS (user call, 26 Nov). Both lines said the right
                things in one breath each — "two or more proofs of identity",
                "extends the same MFA to ... the network device console under
                one access policy". Same facts, shorter sentences, words a
                buyer uses: a second proof, the Windows login, network gear.
                The "(MFA)" expansion stays — it is what the definition is
                for. */}
            <p className="iz-lead mfa-hero-def">
              Multi-factor authentication (MFA) asks for a second proof that you are you, not just a password.
            </p>
            <p className="mfa-hero-edge">
              Security keys and passkeys that a fake login page cannot fool. The same check on your SaaS apps, on the
              Windows login and on your network gear — set once, in one place.
            </p>
            <div className="mfa-hero-cta">
              <Magnetic>
                <a data-cta="mfa_page" href="/book-a-demo/" className="iz-btn iz-btn-pri">
                  Book a demo
                </a>
              </Magnetic>
              <a href="#signature" className="iz-btn iz-btn-ghost">
                Try the simulator ↓
              </a>
            </div>
          </div>
          <div className="mfa-hero-visual">
            <MfaHeroScene />
          </div>
        </div>
      </header>

      <MfaHeroCells />

      <IzLogoMarquee />

      {/* The contents, under the hero and not sticky. IzSideNav below
          is for the reader already scrolling; this is for the one who
          has not started, and in particular for the evaluator who
          wants the spec sheet rather than the explanation. */}
      <IzSectionIndex items={ANCHORS} highlight="quickscan" />

      <IzSideNav items={ANCHORS} />

      {/* ---------------- PLAIN ANSWER ---------------- */}
      <section className="mfa-sec" id="what">
        <div className="iz-wrap">
          <IzAnswerStrip
            variant="proof"
            eyebrow="Multi-factor authentication"
            heading="What is MFA?"
            question="Two kinds of proof,"
            emphasis="not"
            questionTail="two secrets."
            answer="Multi-factor authentication is a sign-in method that requires two or more independent proofs of identity before granting access. The kinds are what matter: something you know, something you have, something you are. If one factor is stolen, the account stays protected."
            points={[
              {
                title: "Something you know",
                body: "A password or a PIN. On its own it fails silently. A stolen credential works perfectly for the thief, and nothing about the login looks wrong.",
              },
              {
                title: "Something you have",
                body: "A registered phone or a hardware security key. The attacker may know the secret, but they are not holding the object, and that is where the attack stops.",
              },
              {
                title: "Something you are",
                body: "A fingerprint or a face. The highest-convenience strong factor, because the person carries it without carrying anything, and it identifies the person rather than the account.",
              },
              {
                title: "MFA vs 2FA: the most-asked question",
                body: "2FA is exactly two factors. MFA is two or more, and in practice means a system that is flexible about which factors, per user and per risk level. Every 2FA is MFA; not every MFA stops at two.",
              },
            ]}
            ctas={[
              { label: "Book a demo", href: "/book-a-demo/", primary: true },
              { label: "Identity & Access", href: "/platform/iam/" },
            ]}
            long={[
              "A password alone fails silently. Stolen credentials work exactly as well for the thief as for the owner, which is why credential theft is the single most common way an account is taken over. There is no second obstacle to hit.",
              "Add a factor of a different kind and the stolen password becomes a dead end. Note that the kind is what does the work: two passwords are not two factors, and a security question is the same kind of proof as the password it is protecting.",
            ]}
            slot={{ kind: "art", art: AnswerMfa }}
            /* "8 auth profiles" is gone from this strip and from the
               spec sheet: a count of profiles reads as a ceiling on
               how many you may have, which is the opposite of what
               the feature does. The four surfaces replace it, and
               that number is the actual differentiator. */
            stats={[
              { n: "6", label: "authentication methods" },
              { n: "800+", label: "business applications" },
              { n: "4", label: "surfaces covered" },
            ]}
          />
        </div>
      </section>

      {/* ---------------- THE SIX METHODS (00h) ----------------
          Placed between the plain answer and the ranking below it.
          The answer above says what MFA is; the ranking says which of
          these to put where. Meeting the six in between is what makes
          the ranking mean anything. */}
      <section className="mfa-sec" id="methods">
        <div className="iz-wrap">
          <div className="mfa-head">
            <span className="iz-ey">Authentication methods</span>
            <h2>
              Choose the right factor for <em>each user group</em>.
            </h2>
            <p>
              Factors differ in two ways: how widely they work, and how hard they are to phish. InstaSafe supports
              both kinds, so field staff can use a factor that works without a smartphone while administrators use one
              that cannot be phished. Most organisations need one from each column.
            </p>
          </div>
          <MfaMethods />
        </div>
      </section>

      {/* ---------------- WHICH IS STRONGEST ----------------
          New section, and the most-searched question about MFA. It is
          answered with CISA's tiering rather than ours, because a
          vendor ranking its own factors is marketing and the agency's
          version is something a security team can forward internally.
          The recommendation at the end is the part that is ours. */}
      <section className="mfa-sec mfa-sec--alt" id="strongest">
        <div className="iz-wrap">
          <div className="mfa-head">
            <span className="iz-ey">The ranking</span>
            <h2>
              Which MFA method is <em>most secure</em>?
            </h2>
            <p>
              They are not equivalent, and the distance between the strongest factor and the weakest one is wider than
              the distance between having MFA and not having it. Four tiers, strongest first.
            </p>
          </div>

          <MfaRank />

          <aside className="mfa-verdict">
            <h3>What we would put where</h3>
            <p>
              Security keys or passkeys for administrators, privileged accounts, and anyone who can move money or
              change a policy. Push or the authenticator app for everyday work, because the factor people use forty
              times a week has to cost them almost nothing. SMS and email codes kept for the users who genuinely have
              nothing else, and never for an administrator. All of it sits in one set of auth profiles, so the field
              team and the treasury team do not need two products.
            </p>
          </aside>
        </div>
      </section>

      {/* ---------------- WHERE MFA APPLIES ----------------
          Three stacked console rows, the second reversed so the set
          alternates rather than reading as one long column. The
          visuals are deliberately NOT the same object: a SaaS app is
          a row in an admin list, a desktop login is a screen you
          stand in front of, and network gear is a fan-out. Drawing
          all three as consoles would have said they are the same
          surface, which is exactly the assumption this section exists
          to correct. */}
      <section className="mfa-sec" id="applies">
        <div className="iz-wrap">
          <div className="mfa-head">
            <span className="iz-ey">Coverage</span>
            <h2>
              Where InstaSafe MFA <em>applies</em>.
            </h2>
            <p>
              Most MFA deployments protect browser-based apps and stop there. InstaSafe applies the same factors to
              the Windows logon, to network devices, and to directory-integrated applications, so no sign-in path is
              left on the password alone.
            </p>
          </div>

          <div className="mfa-applies">
            <ConsoleRow
              eyebrow="Web and SaaS apps"
              title={
                <>
                  Every app behind the login, <em>whatever it speaks</em>.
                </>
              }
              body={[
                "Anything that talks SAML 2.0, OAuth 2.0 or OpenID Connect sits behind the same challenge: Microsoft 365, Salesforce, Workday, your own internal web apps, and the vendor portal nobody remembers buying.",
                "The factor is not configured in the application. It is a property of the group the person is in, which is why adding an app never means configuring MFA again.",
              ]}
              facts={[
                ["Protocols", "SAML 2.0 · OAuth 2.0 · OpenID Connect"],
                ["Factor set by", "The user's group, not the app"],
                ["Pre-built integrations", "800+ business applications"],
              ]}
              ctaLabel="See the SSO layer"
              ctaHref="/zero-trust-features/single-sign-on/"
            >
              <MfaSaasConsole />
            </ConsoleRow>

            <ConsoleRow
              reverse
              eyebrow="Desktop login"
              title={
                <>
                  The second factor at the <em>Windows sign-in</em>.
                </>
              }
              body={[
                "This is the OS logon itself, not a browser pretending to be a login screen. The InstaSafe agent brings the tunnel up before anyone has signed in, which is what lets a domain login complete on a laptop sitting in a hotel.",
                "Then the machine asks for the second factor the same way the browser would: an SMS code, an authenticator code, or the fingerprint reader already in the palm rest. Windows is the OS logon we cover — macOS and Linux users get MFA at the applications and the directory behind them rather than at the desktop.",
              ]}
              facts={[
                ["Runs", "Before sign-in, not after"],
                ["Factors here", "SMS OTP · TOTP · Fingerprint"],
                ["Covers", "Windows domain and local logon"],
              ]}
              ctaLabel="How always-on works"
              ctaHref="/zero-trust-features/always-on/"
            >
              <MfaDesktopLogin />
            </ConsoleRow>

            {/* Third surface, and the one the hero has been promising
                since "the network device console". Not reversed: the
                rows now read console-right, screen-left,
                diagram-right, so no two adjacent rows put their
                visual on the same side. */}
            <ConsoleRow
              eyebrow="Network equipment"
              title={
                <>
                  The switch console asks <em>the same question</em>.
                </>
              }
              body={[
                "Routers, switches, firewalls and VPN concentrators cannot run MFA on their own. They ask something else to do it. InstaSafe answers on RADIUS and TACACS+, which is the language that gear has spoken for thirty years.",
                "So the engineer who opens a privileged CLI at 2am gets the same challenge as the person opening a SaaS app at 10am, and lands on the same line of the same log. On TACACS+ you can authorise individual commands as well as the session.",
              ]}
              facts={[
                ["Protocols", "RADIUS · TACACS+"],
                ["Reaches", "Router · switch · firewall · VPN"],
                ["Granularity", "Per-command authorisation on TACACS+"],
              ]}
              ctaLabel="Talk to us about your estate"
              ctaHref="/book-a-demo/"
            >
              <MfaNetworkHub />
            </ConsoleRow>

            {/* Two more surfaces that do not want a console row each.

                ADFS and LDAP apps are a real fourth place MFA lands,
                but the picture is a list of protocols rather than a
                screen — there is nothing to show, because the whole
                point is that the application is not modified. And
                compliance is not a surface at all; it is the reason
                the other four get asked about. Both are seals. */}
            <MfaBadges />
          </div>
        </div>
      </section>

      {/* ---------------- ADAPTIVE MFA ----------------
          New section. Every leader in this category sells adaptive
          MFA by name, and the old page implied it twice — a "risk
          score is low" row in the hero and a "risk evaluation" box in
          the outcomes diagram — without ever stating it.

          THE PRECONDITION IS IN THE COPY, NOT A FOOTNOTE. Step-up
          runs on risk profiles, and only where they have been
          configured. A reader who takes "adaptive" to mean it happens
          by itself has been misled by us, so the condition is set as
          an aside beside the claim rather than small print under it.

          The illustration is DecisionFlow from contextual-access,
          borrowed rather than redrawn: it is the same policy engine,
          and a second drawing of it here would say there are two. */}
      <section className="mfa-sec mfa-sec--alt" id="adaptive">
        <div className="iz-wrap">
          <div className="mfa-adapt">
            <div className="mfa-adapt-copy">
              <span className="iz-ey">Adaptive MFA</span>
              <h2>
                Step up a factor only when the request <em>looks unusual</em>.
              </h2>
              <p>
                A risk profile reads the request before the factor is chosen: who is asking, the device they are on,
                where it is connecting from, the time, the network. A sign-in that matches goes through on the
                group&apos;s normal factor. One that does not is sent for another factor, given a reduced session, or
                refused with the reason named.
              </p>
              <p className="mfa-precond">
                Adaptive step-up runs on risk profiles, and only on the groups where you have configured them. With no
                profile set, MFA stays rule-based — the factor comes from the user&apos;s group, the application and
                the device, which is how most deployments start and often where they stay.
              </p>
              <p className="mfa-precond">
                Continuous facial verification exists as well: we built it for a customer whose contact-centre floor
                needed the session re-checked rather than just the login. It is not a packaged part of the product, so
                if your environment calls for it, raise it and we will scope it with you.
              </p>
              <div className="mfa-adapt-cta">
                <a className="iz-btn iz-btn-pri" href="/platform/contextual-access/">
                  See contextual access
                </a>
                <a className="iz-btn iz-btn-ghost" href="/book-a-demo/">
                  Talk to us
                </a>
              </div>
            </div>
            <div className="mfa-adapt-fig">
              <DecisionFlow />
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- TRY IT · THE WINDOWS LOGON ----------------
          Follows the coverage section because the desktop-login row
          above is the claim this teaser makes good on: the OS logon
          is the surface most MFA never reaches, and there is now a
          page where you can stand in front of one.

          The interactive itself is NOT embedded. One signature
          interactive per page, and this page already has the
          simulator directly below — two would be two demos arguing
          over the same reader. */}
      <section className="mfa-sec" id="windows-login">
        <div className="iz-wrap">
          <div className="mfa-wl">
            <div className="mfa-wl-copy">
              <span className="iz-ey">Try it</span>
              <h2>
                See MFA at the <em>Windows sign-in</em>.
              </h2>
              <p>
                Watch a Windows logon with a second factor, from boot to desktop. Choose a factor and follow each
                step. This is a simulation: it does not connect to a directory, and no account is needed.
              </p>
              <a className="iz-btn iz-btn-pri" href="/multifactor-authentication/windows-login/">
                Run the Windows login demo &rarr;
              </a>
            </div>
            {/* The drawing the demonstration opens with, held at the
                frame where the lid is most of the way up: assembled,
                un-annotated, mid-hinge. `--progress` is the same
                single input the scrubbed version runs on. */}
            <div className="mfa-wl-fig-wrap" aria-hidden="true">
              <ExplodedLaptopStatic className="mfa-wl-fig" />
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- SIGNATURE ---------------- */}
      <section className="mfa-sec mfa-sec--alt" id="signature">
        <div className="iz-wrap">
          <div className="mfa-head">
            <span className="iz-ey">Login simulator</span>
            <h2>
              Try each factor in the <em>login simulator</em>.
            </h2>
            <p>
              Pick a method to see what your users would see: the code entry, the push request, the fingerprint
              prompt, and the access decision at the end. No account needed.
            </p>
          </div>
          <div className="mfa-sim">
            <MfaSimulator />
          </div>
        </div>
      </section>

      {/* ---------------- QUICK SCAN ----------------
          Last before the outcomes, which is where an evaluator is by
          the time they want it: everything above has argued, and this
          is the sheet they tick against their own requirements list
          and paste into a ticket. */}
      <div id="quickscan">
        <IzQuickScan
          specs={MFA_SPECS}
          subject="InstaSafe MFA"
          title={
            <>
              The specification sheet, <em>as a checklist</em>.
            </>
          }
          lead="Tick what your evaluation actually needs and copy the shortlist straight into your ticket or RFP. Filtering hides rows; it never clears a tick."
        />
      </div>

      {/* ---------------- THREE OUTCOMES ---------------- */}
      <div id="outcomes">
        <IzOutcomes
          side="left"
          tag="MFA outcomes"
          title={["What changes when", "MFA covers", "every sign-in."]}
          accentFrom={2}
          sub="The same six factors reach the SaaS suite, the OS logon, the switch console and the directory-integrated legacy app. Each group gets the factor its risk actually justifies."
          artifact={MfaEngine}
          outcomes={[
            {
              Icon: Prohibit,
              title: "Stolen passwords stop working",
              body: "The phish succeeds and the login still fails: the attacker holds the secret and not the second kind of proof. Against a security key the fake page never gets a usable answer at all.",
            },
            {
              Icon: Fingerprint,
              title: "The gaps outside the browser close",
              body: "The Windows logon, the switch console and the directory-integrated legacy app get the same factor as the SaaS suite, from the same policy.",
            },
            {
              Icon: SlidersHorizontal,
              title: "Friction sized to the risk",
              body: "Push for everyday work, security keys for the people who can move money, and automatic step-up on the groups where a risk profile is set.",
            },
          ]}
        />
      </div>

      {/* ---------------- CUSTOMER STORY ----------------
          The one named deployment on this site where MFA is the
          subject rather than a line item: a private life insurer that
          moved the second factor in front of the Windows sign-in.

          The quote is VERBATIM and approved, and it is unattributed
          in the source — no name and no role were given — so the
          sector descriptor stands rather than an invented title. The
          customer's own mark goes above the quote when the logo is
          cleared for this page; until then the descriptor carries it,
          and the strip hands off to the full story. */}
      <IzTestimonial
        customer="Private life insurance"
        quote="InstaSafe helped us strengthen our access security without adding complexity for our users. The seamless integration with our existing infrastructure, combined with strong identity and device-based controls, enabled us to enhance security while meeting our compliance and business continuity objectives."
        role="IT leadership"
        org="MFA at the Windows logon, on their own hardware"
        strip={{
          text: "The second factor moved in front of the desktop sign-in, not just the applications behind it.",
          label: "Read the case study",
          href: "/case-studies/zero-trust-for-life-insurance",
        }}
      />

      {/* ---------------- FAQ ----------------
          New section. Every answer is in the page HTML rather than
          fetched on click, and the route emits FAQPage JSON-LD for
          the same eight questions. Google rarely shows FAQ rich
          results for vendors now, but the answer engines still read
          the markup. */}
      <section className="mfa-sec" id="faq">
        <div className="iz-wrap">
          <ChatFaq
            items={MFA_FAQ}
            eyebrow="MFA FAQ"
            heading={
              <>
                Multi-factor authentication, <em>answered</em>.
              </>
            }
            sub="Tap a question, or open them all and read straight through."
          />
        </div>
      </section>

      {/* The default CTA argues the ZTNA case — "Ditch the VPN. Keep
          your apps invisible." — which is the wrong closing sentence
          on an MFA page. Same component, this page's argument. */}
      <IzFinalCta
        reveal={false}
        title={
          <>
            Add MFA to every sign-in, <em>one app at a time</em>.
          </>
        }
        sub="Roll out alongside the setup you already run, starting with the applications and the devices that matter most. Nothing to rack, and no network to re-architect."
      />
      <IzFooterGrid />
    </div>
  );
}
