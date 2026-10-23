"use client";

import { useEffect, useState } from "react";
import { Broadcast, Laptop, ListChecks, Question, ShieldCheck, Table } from "@phosphor-icons/react";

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

   WHAT DID NOT SURVIVE: the interactive sitting in the hero (heavy
   interactives belong at fold 2, with a static hero visual), and the
   five-signals section as a heading-and-paragraph list — five names in
   prose is a list nobody counts, so each signal gets a cell.

   ▸ FACTUAL CORRECTION (client, 2026-08) ◂ This page used to define
   Always-On as "continuous per-request verification". That is the wrong
   mechanism under the right name. Per Content Master Vol1 s.11
   (/platform/always-on), Always-On is a CONNECTIVITY guarantee: the
   agent brings the secure tunnel up the moment the device boots,
   authenticating silently with the device certificate and running
   binding, posture and geolocation in the background. No connect
   button, nothing to forget, no unprotected window between boot and
   login.

   Always-On does NOT do the verifying. The Trust Engine evaluates every
   application request, and would do so regardless. The two compose, and
   the bridge line is the approved benefit "POLICY STILL RULES —
   always-on ≠ always-allowed". Keep those two beats distinct: beat one
   is the tunnel at boot, beat two is that a tunnel is not a permission.
   The stolen-laptop demo is a TRUE illustration of beat two and stays
   exactly as built.

   Section order matches the sibling feature pages — hero, proof, plain
   answer, the signals, signature interactive, the comparison, three
   outcomes, FAQ — so the cluster reads as one template.
   ============================================================ */

const FAQ = [
  {
    q: "What is Always-On in simple terms?",
    a: "The InstaSafe agent brings the secure tunnel up the moment the device boots. It authenticates silently with the device certificate, before anyone signs in. The user never sees a connect button, so there is nothing to forget and no unprotected window between boot and login.",
  },
  {
    q: "Does always-on mean always allowed?",
    a: "No, and that is the distinction that matters most. The tunnel being up is connectivity, not permission. Every application request still passes the Trust Engine, which reads identity, device, posture, policy and context before anything resolves.",
  },
  {
    q: "What does the agent check while the tunnel comes up?",
    a: "Binding, posture and geolocation, in the background. The user is not prompted for any of it and does not wait on it.",
  },
  {
    q: "Someone steals a laptop that is unlocked and signed in. What do they get?",
    a: "The tunnel is up, and it gets them nothing extra. They get whatever that person was already entitled to, for as long as the signals still add up, and nothing else. Applications outside their scope were never reachable to begin with, and the moment the device is reported stolen or the context stops making sense, the next request is refused.",
  },
  {
    q: "Why does this matter on public Wi-Fi?",
    a: "Because the risky part is the beginning. With Always-On the work is inside the tunnel from second one, rather than from whenever somebody remembers to connect.",
  },
  {
    q: "Which operating systems does the agent run on?",
    a: "Windows, Linux and macOS. Remote devices stay reachable for policy across the fleet without extra hardware and without manually started sessions.",
  },
  {
    q: "Will people be asked to authenticate over and over?",
    a: "No. Bringing the tunnel up needs no user action at all, and the Trust Engine reading a request is not the same as prompting for one. A step-up challenge appears only when the risk actually changes, such as a new device or an impossible journey.",
  },
  {
    q: "How is this different from a device posture check?",
    a: "Posture is one of the checks the agent runs in the background, and one of the signals the Trust Engine reads. Always-On is about when the tunnel exists: from boot, without anyone asking for it.",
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

/* Connect-on-demand vs Always-On, on the axis Always-On actually owns:
   WHEN the tunnel exists and WHO has to remember. Every row that used to
   claim Always-On does the verifying is gone; the last two rows are the
   "always-on ≠ always-allowed" bridge, and they are the rows that hand
   the checking back to the Trust Engine where it belongs.
   `diff` marks a real architectural difference, not a wording one. */
const COMPARE = [
  { key: "Tunnel comes up", value: "At boot, before login", legacyValue: "When someone remembers", diff: true },
  { key: "What the user does", value: "Nothing. No connect button", legacyValue: "Opens the client and connects", diff: true },
  { key: "Boot to login window", value: "Already inside the tunnel", legacyValue: "Unprotected", diff: true },
  { key: "Authenticated by", value: "Device certificate, silently", legacyValue: "A person typing credentials", diff: true },
  /* These two are consequences of the rows above, not separate
     architectural differences, so they carry no ▸ — otherwise every
     row is marked and the marker says nothing. */
  { key: "Public Wi-Fi work", value: "Covered from second one", legacyValue: "Covered once connected" },
  { key: "Posture across the fleet", value: "The same on every device", legacyValue: "Varies with individual diligence" },
  { key: "Being connected means", value: "Reachable, not allowed", legacyValue: "Inside the network", diff: true },
  { key: "Each application request", value: "Passes the Trust Engine", legacyValue: "Rides the tunnel unchecked", diff: true },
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
            <span className="iz-ey">Always-on connectivity</span>
            <h1 className="iz-h1">
              Always protected. <em>From the moment you boot.</em>
            </h1>
            <p className="iz-lead">
              The InstaSafe agent brings the secure tunnel up the moment the device boots, authenticating with the
              device certificate before anyone signs in. There is no connect button to press, so there is nothing to
              forget and no unprotected window between boot and login.
            </p>
            <div className="ao-hero-cta">
              <Magnetic>
                <a data-cta="always_on_page" href="/book-a-demo/" className="iz-btn iz-btn-pri">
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
            eyebrow="Always-on connectivity"
            heading="What is Always-On?"
            question="Every connect-when-you-need-it tool"
            emphasis="shares one flaw:"
            questionTail="the human who forgets."
            answer="Always-On removes the human step. The InstaSafe agent establishes the secure tunnel the moment the device boots, authenticating silently with the device certificate and running its checks, binding, posture and geolocation, in the background. The user never sees a connect button, so there is nothing to forget and no unprotected window between boot and login."
            points={[
              {
                title: "No protection gap",
                body: "Public Wi-Fi work is inside the tunnel from second one. The minutes between powering on and signing in are covered like every other minute, instead of waiting on somebody to connect.",
              },
              {
                title: "No user dependence",
                body: "Security posture stops varying with individual diligence. There is no connect button, so there is no habit to build, no training to run and nothing anyone can skip on a bad morning.",
              },
              {
                title: "Policy still rules",
                body: "Always-on is not always-allowed. The tunnel being up is connectivity, not permission: every application request still passes the Trust Engine before anything resolves.",
              },
              {
                title: "Fleet simplicity",
                body: "One agent across Windows, Linux and macOS. Remote devices stay reachable for policy without extra hardware and without manually started sessions.",
              },
            ]}
            ctas={[
              { label: "Book a demo", href: "/book-a-demo/", primary: true },
              { label: "The Trust Engine", href: "/platform/trust-engine/" },
            ]}
            long={[
              "Every connect-when-you-need-it tool depends on somebody remembering. A laptop wakes up in an airport lounge, mail starts syncing, a browser restores its tabs, and the tunnel comes up a few minutes later if it comes up at all. The gap is small, it repeats every day on every device, and it sits entirely outside IT's control.",
              "Always-On closes it by removing the step rather than reminding people about it. The agent authenticates with the device certificate at boot and brings the tunnel up before anyone signs in, running binding, posture and geolocation checks underneath. What that buys is a connectivity guarantee, not a permission one: what the tunnel carries is still decided request by request by the Trust Engine, so a device that is always connected is never automatically allowed.",
            ]}
            slot={{ kind: "art", art: AnswerAlwaysOn }}
            stats={[
              { n: "0", label: "connect buttons to press" },
              { n: "0", label: "gap between boot and login" },
              { n: "3", label: "operating systems covered" },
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
            <span className="iz-ey">always-on is not always-allowed_</span>
            <h2>
              Take the laptop. Open <em>anything you like</em>.
            </h2>
            <p>
              The tunnel on this machine came up at boot and it is still up. That is not the same as allowed. The
              laptop is unlocked, signed in and in the wrong hands, so double-click the apps: the agent opens and
              tells you it is watching, the codebase and the database refuse, and in the browser only what the policy
              allows ever resolves. Every one of those answers comes from the{" "}
              <a href="/platform/trust-engine/" className="ao-ilink">
                Trust Engine
              </a>
              , not from the tunnel.
            </p>
          </div>
          <AlwaysOnDemo />
        </div>
      </section>

      <IzQuietBand
        statement="The tunnel is always up."
        emphasis="That is not the same"
        tail="as always allowed."
      />

      {/* ---------------- LINE BY LINE ---------------- */}
      <section className="ao-sec" id="compare">
        <div className="iz-wrap">
          <div className="ao-head">
            <span className="iz-ey">Connect on demand vs always-on</span>
            <h2>
              Same laptop. <em>Very different</em> mornings.
            </h2>
            <p>
              Both of them get the person to work. What separates them is the minutes before anyone touches the
              keyboard, and who has to remember anything.
            </p>
          </div>

          <IzSpecTable
            variant="versus"
            label="line by line _ two ways to bring a tunnel up"
            usLabel="Always-On"
            legacyLabel="Connect on demand"
            rows={COMPARE}
          />
        </div>
      </section>

      {/* ---------------- THREE OUTCOMES ---------------- */}
      <div id="outcomes">
        <IzOutcomes
          side="right"
          tag="Always-on outcomes"
          title={["It connects itself.", "It still asks", "permission."]}
          accentFrom={1}
          sub="The tunnel is up from boot with nobody deciding to bring it up, and everything that travels through it is still decided request by request."
          artifact={SessionStream}
          outcomes={[
            {
              Icon: Broadcast,
              title: "No gap between boot and login",
              body: "The tunnel is already up when the login screen appears, so the first minutes are covered like the rest.",
            },
            {
              Icon: Laptop,
              title: "Nothing left to the user",
              body: "There is no connect button, so posture stops varying with who remembers and who does not.",
            },
            {
              Icon: ShieldCheck,
              title: "Connected is not allowed",
              body: "Every application request still passes the Trust Engine before anything on the far side resolves.",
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
                Always-On, <em>answered</em>.
              </>
            }
            sub="Tap a question, or open them all and read straight through."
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
                title: "The Trust Engine",
                href: "/platform/trust-engine/",
                desc: "What decides each request travelling inside the always-on tunnel.",
              },
              {
                kind: "platform",
                title: "Device binding",
                href: "/zero-trust-features/device-binding/",
                desc: "How the certificate that opens the tunnel at boot gets approved.",
              },
              {
                kind: "platform",
                title: "Device posture check",
                href: "/zero-trust-features/device-posture-check/",
                desc: "The 25 health checks the agent runs in the background.",
              },
              {
                kind: "resource",
                title: "What is Zero Trust",
                href: "/what-is-zero-trust/",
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
