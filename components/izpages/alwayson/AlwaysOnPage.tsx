"use client";

import { useEffect, useState } from "react";
import { Broadcast, Laptop, ListChecks, Question, ShieldCheck, Table, UserCircle } from "@phosphor-icons/react";

import { ChatFaq } from "@/components/home2/ChatFaq";
import { IzAnswerStrip } from "@/components/home2/IzAnswerStrip";
import { IzFinalCta } from "@/components/home2/IzFinalCta";
import { IzFooterGrid } from "@/components/home2/IzFooterGrid";
import { IzLogoMarquee } from "@/components/home2/IzLogoMarquee";
import { IzNav } from "@/components/home2/IzNav";
import { IzQuietBand } from "@/components/home2/IzQuestionBand";
import { IzRelatedRail } from "@/components/home2/IzRelatedRail";
import { IzSideNav } from "@/components/home2/IzSideNav";
import { IzSpecTable } from "@/components/home2/IzSpecTable";
import { IzTrustBar } from "@/components/home2/IzTrustBar";
import { AnswerAlwaysOn } from "@/components/izanswer/AnswerAlwaysOn";
import { SessionStream } from "@/components/izoutcomes/artifacts/SessionStream";
import { IzOutcomes } from "@/components/izpages/pro/IzOutcomes";
import { Magnetic } from "@/components/v2/Magnetic";
import { izFontVars } from "@/lib/iz-fonts";

import { AlwaysOnDemo } from "./AlwaysOnDemo";
import { AlwaysOnHeroScene, AlwaysOnKicker, AlwaysOnSignals } from "./AlwaysOnScenes";

/* ============================================================
   /zero-trust-features/always-on — SEO-locked live URL, rebuilt off
   the v3 stack (blue accents, framer-motion, Tailwind utilities) into
   the `.iz` system so it matches its siblings in this cluster.

   WHAT SURVIVED, because the copy was the good part: the hero line
   ("Lose the laptop. Keep control."), the five signals, the one-time
   vs always-on contrast, "a lock that checks once is a lock left
   open", and the stolen-laptop desktop — whose interaction logic is
   carried over intact in AlwaysOnDemo while every line of its skin
   was replaced.

   WHAT DID NOT: the interactive sitting in the hero (heavy
   interactives belong at fold 2, with a static hero visual), and the
   five-signals section as a heading-and-paragraph list — five names in
   prose is a list nobody counts, so each signal gets a cell.

   Section order matches the sibling feature pages — hero, proof, plain
   answer, the signals, signature interactive, the comparison, three
   outcomes, FAQ — so the cluster reads as one template.
   ============================================================ */

const FAQ = [
  {
    q: "What is always-on verification in simple terms?",
    a: "Instead of checking who you are once when you log in, the platform re-checks it every time your session asks for something. Identity, device, posture, policy and context are evaluated on the request in front of it, not on a decision that was taken hours ago.",
  },
  {
    q: "Someone steals a laptop that is unlocked and signed in. What do they get?",
    a: "Whatever that person was already entitled to, for as long as the signals still add up — and nothing else. Applications outside their scope were never reachable to begin with, and the moment the device is reported stolen or the context stops making sense, the next request is refused. There is no session to inherit.",
  },
  {
    q: "Does re-verifying constantly slow things down?",
    a: "No. The checks run against signals the agent and gateway already hold, so a granted request opens in single-digit milliseconds. The user sees a normal connection; the work happens underneath it.",
  },
  {
    q: "Will people be asked to authenticate over and over?",
    a: "No, and that is the distinction that matters. Re-verification is not re-prompting. A step-up challenge only appears when the risk actually changes — a new device, an impossible journey, a jump in the anomaly score. Otherwise the user is never interrupted.",
  },
  {
    q: "What exactly gets re-checked?",
    a: "Five families of signal: device health, location and geo-velocity, behaviour against the person's own pattern, network and posture, and session age and idle time. Each one is scored live and folded into a single verdict per request.",
  },
  {
    q: "What happens when a session stops being safe?",
    a: "It ends where it is. The session is closed mid-flight rather than left to expire, the reason is written to the log, and the person keeps working from any device that still meets the policy. Nobody has to notice and revoke it by hand.",
  },
  {
    q: "How is this different from a device posture check?",
    a: "Posture answers what state the machine is in. Always-on verification is the cadence: posture, identity, policy and context all being asked again on every request rather than once at the door. Posture is one of the signals; always-on is when they get read.",
  },
];

const ANCHORS = [
  { id: "what", label: "What it is", icon: Broadcast },
  { id: "signals", label: "What gets checked", icon: ListChecks },
  { id: "signature", label: "The stolen laptop", icon: Laptop },
  { id: "compare", label: "Line by line", icon: Table },
  { id: "outcomes", label: "Outcomes", icon: ShieldCheck },
  { id: "faq", label: "FAQ", icon: Question },
];

/* The one-time vs always-on contrast the v3 page carried as two bullet
   lists. Same claims, in the component that exists for exactly this.
   `diff` marks a real architectural difference, not a wording one. */
const COMPARE = [
  { key: "Identity is checked", value: "On every request", legacyValue: "Once, at the front gate", diff: true },
  { key: "Trust after login", value: "Re-earned each time", legacyValue: "Assumed for the whole session", diff: true },
  { key: "Stolen unlocked laptop", value: "Out-of-scope apps never resolve", legacyValue: "Sees whatever the session could", diff: true },
  { key: "Context turns unsafe", value: "Session ends mid-request", legacyValue: "Runs until it expires", diff: true },
  { key: "Blast radius", value: "One request", legacyValue: "One session, and all of it", diff: true },
  { key: "What the user does", value: "Nothing — it is silent", legacyValue: "Re-prompted to feel secure" },
  { key: "Step-up challenge", value: "Only when risk changes", legacyValue: "On a timer, or never" },
  { key: "Why a request failed", value: "Named signal, in the log", legacyValue: "Session expired" },
];

type Theme = "dark" | "paper";

export function AlwaysOnPage() {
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

      {/* ---------------- HERO ---------------- */}
      <header className="ao-hero">
        <div className="iz-wrap ao-hero-in">
          <div>
            <span className="iz-ey">Always-on verification</span>
            <h1 className="iz-h1">
              Lose the laptop. <em>Keep control.</em>
            </h1>
            <p className="iz-lead">
              A password is a moment, not a perimeter. Every request is checked again — so a machine walking out of
              the building walks out with nothing.
            </p>
            <div className="ao-hero-cta">
              <Magnetic>
                <a href="/book-a-demo" className="iz-btn iz-btn-pri">
                  Book a demo
                </a>
              </Magnetic>
              <a href="#signature" className="iz-btn iz-btn-ghost">
                Try the stolen laptop ↓
              </a>
            </div>
          </div>
          <div className="ao-hero-visual">
            <AlwaysOnHeroScene />
          </div>
        </div>
      </header>

      <AlwaysOnKicker />

      <IzLogoMarquee />
      <IzTrustBar />
      <IzSideNav items={ANCHORS} />

      {/* ---------------- PLAIN ANSWER ---------------- */}
      <section className="ao-sec" id="what">
        <div className="iz-wrap">
          <IzAnswerStrip
            variant="proof"
            eyebrow="Always-on verification"
            heading="What is always-on verification?"
            question="A lock that checks once"
            emphasis="is a lock"
            questionTail="left open."
            answer="Always-on verification re-decides access on every request instead of trusting a decision taken at login. Identity, device, posture, policy and context are all read again — and when they stop adding up, the session ends where it is."
            points={[
              {
                title: "The session is not the credential",
                body: "A password proves a secret was known, once. Every request after that is a fresh question: is this still the same person, on the same approved machine, in a situation that still makes sense?",
              },
              {
                title: "Five signals, scored live",
                body: "Device health, location and geo-velocity, behaviour, network and posture, session age and idle time. Each is measured on the request in front of it, not sampled once and cached.",
              },
              {
                title: "Out of scope means out of reach",
                body: "Applications, databases and sites a person has no rights to are not merely refused — they never resolve. There is no login page to attack and no error to work around.",
              },
              {
                title: "Silent unless the risk changes",
                body: "Re-verification is not re-prompting. A step-up challenge appears when something genuinely moves — a new device, an impossible journey — and never as a ritual on a timer.",
              },
            ]}
            ctas={[
              { label: "Book a demo", href: "/book-a-demo", primary: true },
              { label: "Device posture", href: "/zero-trust-features/device-posture-check" },
            ]}
            long={[
              "Check-once security made a reasonable bet: if the person at the keyboard proved who they were a minute ago, they are probably still that person. Every failure mode people actually meet — a laptop left open in a café, a session token lifted from a browser, an employee who resigned at lunchtime — is that bet losing.",
              "The alternative is not more prompts. It is moving the decision from the door to the request. Once the platform is answering the question continuously, revocation stops being an event somebody has to remember to trigger: it is just the next request getting a different answer, milliseconds after the signals change.",
            ]}
            slot={{ kind: "art", art: AnswerAlwaysOn }}
            stats={[
              { n: "5", label: "signals per request" },
              { n: "1", label: "verdict per request" },
              { n: "0", label: "sessions left to expire" },
            ]}
          />
        </div>
      </section>

      {/* ---------------- THE FIVE SIGNALS ----------------
          No section and no iz-wrap here. AlwaysOnSignals renders its
          OWN `.izug.iz-railed > .iz-wrap`, and nesting a second wrap
          inside the first applies the rail gutter twice. */}
      <AlwaysOnSignals />

      {/* ---------------- SIGNATURE ---------------- */}
      <section className="ao-sec ao-sec--alt ao-sec--sig" id="signature">
        <div className="iz-wrap">
          <div className="ao-head">
            <span className="iz-ey">watch it decide_</span>
            <h2>
              Take the laptop. Open <em>anything you like</em>.
            </h2>
            <p>
              The machine is unlocked, signed in and in the wrong hands. Double-click the apps — the agent opens and
              tells you it is watching, the codebase and the database refuse, and in the browser only what the policy
              allows ever resolves.
            </p>
          </div>
          <AlwaysOnDemo />
        </div>
      </section>

      <IzQuietBand
        statement="Check-once security asks who you are."
        emphasis="Always-on asks"
        tail="whether you still are."
      />

      {/* ---------------- LINE BY LINE ---------------- */}
      <section className="ao-sec" id="compare">
        <div className="iz-wrap">
          <div className="ao-head">
            <span className="iz-ey">One-time vs always-on</span>
            <h2>
              Same login. <em>Very different</em> after it.
            </h2>
            <p>
              Both models let the same person in on the same morning. Everything that separates them happens in the
              hours afterwards.
            </p>
          </div>

          <IzSpecTable
            variant="versus"
            label="line by line _ two ways to hold a session"
            usLabel="Always-On"
            legacyLabel="Check-once security"
            rows={COMPARE}
          />
        </div>
      </section>

      {/* ---------------- THREE OUTCOMES ---------------- */}
      <div id="outcomes">
        <IzOutcomes
          side="right"
          tag="Always-on outcomes"
          title={["The login ends.", "The checking", "does not."]}
          accentFrom={1}
          sub="One session, re-decided on every request it makes — which is what turns a stolen machine, a drifting device and a quiet resignation into the same non-event."
          artifact={SessionStream}
          outcomes={[
            {
              Icon: Laptop,
              title: "A stolen laptop stops being a key",
              body: "Unlocked and signed in, it still has to pass the next check — and it does not.",
            },
            {
              Icon: Broadcast,
              title: "Sessions that close themselves",
              body: "Access ends the moment the signals turn, without waiting for anyone to notice.",
            },
            {
              Icon: UserCircle,
              title: "Nothing extra for the user",
              body: "No re-prompt ritual. A challenge appears only when the risk actually moves.",
            },
          ]}
        />
      </div>

      {/* ---------------- FAQ ---------------- */}
      <section className="ao-sec" id="faq">
        <div className="iz-wrap">
          <ChatFaq
            items={FAQ}
            heading={
              <>
                Always-on verification, <em>answered</em>.
              </>
            }
            sub="Tap a question — or open them all and read straight through."
          />
        </div>
      </section>

      {/* ---------------- RELATED ---------------- */}
      <section className="ao-sec ao-sec--tight">
        <div className="iz-wrap">
          <IzRelatedRail
            variant="cards"
            links={[
              {
                kind: "platform",
                title: "Device posture check",
                href: "/zero-trust-features/device-posture-check",
                desc: "The 25 health checks that make up one of the five signals.",
              },
              {
                kind: "platform",
                title: "Device binding",
                href: "/zero-trust-features/device-binding",
                desc: "Which machine a request came from, and how it got approved.",
              },
              {
                kind: "platform",
                title: "Multi-Factor Authentication",
                href: "/multifactor-authentication",
                desc: "Six methods, and the step-up that only fires when risk moves.",
              },
              {
                kind: "resource",
                title: "What is Zero Trust",
                href: "/what-is-zero-trust",
                desc: "The model NIST SP 800-207 describes, plainly.",
              },
            ]}
          />
        </div>
      </section>

      <IzFinalCta reveal={false} />
      <IzFooterGrid />
    </div>
  );
}
