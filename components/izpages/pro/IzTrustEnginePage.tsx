"use client";

import { useEffect, useState } from "react";
import {
  Bell,
  Compass,
  CursorClick,
  Fingerprint,
  Gauge,
  ListChecks,
  Note,
  Question,
  ShieldWarning,
  SignIn,
  SlidersHorizontal,
  Stack,
  Target,
  Textbox,
  Timer,
  TreeStructure,
  Waveform,
} from "@phosphor-icons/react";

import { ChatFaq } from "@/components/home2/ChatFaq";
import { IzAnswerStrip } from "@/components/home2/IzAnswerStrip";
import { IzFinalCta } from "@/components/home2/IzFinalCta";
import { IzFooterGrid } from "@/components/home2/IzFooterGrid";
import { IzLogoMarquee } from "@/components/home2/IzLogoMarquee";
import { IzNav } from "@/components/home2/IzNav";
import { IzMechanismBand } from "@/components/izpages/pro/IzMechanismBand";
import { IzQuestionBand } from "@/components/home2/IzQuestionBand";
import { IzRelatedRail } from "@/components/home2/IzRelatedRail";
import { IzSideNav } from "@/components/home2/IzSideNav";
import { IzSpecTable } from "@/components/home2/IzSpecTable";
import { IzStatRibbon } from "@/components/home2/IzStatRibbon";
import { ScrollSteps, type Step } from "@/components/home2/ScrollSteps";
import { ConcentricRings } from "@/components/izoutcomes/artifacts/ConcentricRings";
import { IzOutcomes } from "@/components/izpages/pro/IzOutcomes";
import { TrustEngineArt } from "@/components/izpages/trustengine/TrustEngineArt";
import { TrustGrammar } from "@/components/izpages/trustengine/TrustGrammar";
import { TrustRecord } from "@/components/izpages/trustengine/TrustRecord";
import { TrustResponses } from "@/components/izpages/trustengine/TrustResponses";
import { TrustTracer } from "@/components/izpages/trustengine/TrustTracer";
import { TrustTriggers } from "@/components/izpages/trustengine/TrustTriggers";
import { Magnetic } from "@/components/v2/Magnetic";
import { izFontVars } from "@/lib/iz-fonts";

/* The dial ships its own sheet from here rather than from the route
   file, same arrangement as Home2 and IzSideNav: a component mounted
   on a page whose route sheet never listed it carries its styles, so
   adding it is one file rather than two. */
import "@/components/home2/scrollsteps.css";

/* ============================================================
   /platform/trust-engine — the deep-dive the platform hub routes to.

   THIS is where the enumeration lives. The hub states 21 / 12 → 4 /
   202 once each and moves on; naming the trigger types and all four
   responses is page-level depth and belongs here.

   Section order follows the Content Master's own deep-dive spec
   (docs/content/InstaSafe_Content_Master_Vol1_Platform.md, "# 17.
   /platform/trust-engine", line 1273): the inputs, the policy
   grammar, the triggers, the responses, the record. The A2 canonical
   block at line 54 supplies the hero and the answer strip and is
   reused rather than rewritten.

   ONE ORDERED THING. Between the grammar and the triggers sits the
   scroll dial, carrying the evaluation as a sequence. It is the only
   sequence this page has: the twelve triggers are a set, the four
   responses are threshold bands, and neither is a first-then-second.
   The evaluation is — request, five readings, a score, a threshold,
   a response written to the record — and the three sections after
   the dial are its last three steps opened out.

   WHAT IS NOT HERE, AND WHY. Seven of the twelve trigger types are
   not named. The source names five and carries an open [CONFIRM
   publishable full list — Product] against the rest, so the twelfth
   cell says what the remainder are instead of inventing names to
   fill a grid. Auto-suspend of user accounts is likewise absent from
   the responses: the source flags it non-working and excludes it.

   SEO-LOCKED URL. The route already sits in lib/indexable.ts and the
   canonical is unchanged — only the rendering below is new.
   ============================================================ */

const ANCHORS = [
  { id: "what", label: "What it is", icon: Compass },
  { id: "signature", label: "Policy tracer", icon: CursorClick },
  { id: "grammar", label: "Policy grammar", icon: TreeStructure },
  { id: "triggers", label: "The triggers", icon: ShieldWarning },
  { id: "responses", label: "The responses", icon: Gauge },
  { id: "record", label: "The record", icon: Note },
  { id: "specs", label: "Quick scan", icon: ListChecks },
  { id: "outcomes", label: "Outcomes", icon: Target },
  { id: "faq", label: "FAQ", icon: Question },
];

/* ---------- the evaluation, in order ----------
   The one genuinely ordered thing on this page. The triggers are a
   set and the responses are threshold bands — neither is a sequence,
   which is why neither of those sections is a numbered list. The
   evaluation itself is: the request arrives, the five families are
   read, the readings score, the score meets the threshold, one
   response fires and the verdict is written down.

   Every line is the page's own already-sourced material — the five
   input families and the 25 posture checks from the Content Master
   deep-dive (Vol1 line 1273), the five published triggers and the
   "further anomaly classes" wording from te.data TRIGGERS, the
   ordered force and the 202 event types from the same spec. No new
   mechanism is claimed here; this is the order the other sections
   are already in, said once, in order. */
const EVAL_STEPS: Step[] = [
  {
    title: "A request arrives",
    body: "One person, one application, one moment. Nothing is open yet — the gateway stays dark until the engine has answered, so evaluation happens before a packet reaches the app rather than after.",
    icon: SignIn,
  },
  {
    title: "The five are read",
    body: "Identity: the directory record and the auth strength actually presented. Device: the binding certificate and 25 posture results. Location against policy and against history. The time window. Deviation from this person's baseline.",
    icon: Stack,
  },
  {
    title: "The readings score",
    body: "Twelve trigger types move the number at runtime — impossible travel, posture drift, repeated auth failures, unusual-hours access, new-device patterns, and behavioural classes scored against each user's own baseline.",
    icon: Waveform,
  },
  {
    title: "The threshold decides",
    body: "One line, not a debate. Under it the session opens on the standard path. Over it, the band the score has landed in decides which response fires — and none of the five readings gets to overrule that on its own.",
    icon: Gauge,
  },
  {
    title: "A response, recorded",
    body: "Step-up, restriction or termination, with alerting alongside all three. The verdict lands in the log as one of 202 event types, carrying the readings that produced it rather than only the outcome.",
    icon: Note,
  },
];

const FAQ = [
  {
    q: "Is the Trust Engine just a firewall rule with a better name?",
    a: "No. A firewall rule matches packets against addresses and ports. The Trust Engine is the policy evaluation layer of the InstaSafe controller: it weighs a directory identity, a device certificate and its 25 posture results, a location against both policy and history, a time window and a behavioural deviation score, and resolves all five into one verdict before the gateway opens at all.",
  },
  {
    q: "What are the 21 policy combinations?",
    a: "They are the condition combinations an administrator can compose from identity, device, location, time and risk. Not 21 preset policies to choose between: 21 ways of combining the condition types, which is enough grammar to write what you mean and few enough dimensions that the result stays auditable.",
  },
  {
    q: "Which risk triggers can you name?",
    a: "Five of the twelve are published: impossible travel, posture drift, repeated authentication failures, unusual-hours access and new-device patterns. The rest are behavioural deviation classes scored against each user's own baseline and enabled per tenant, so the honest answer is to ask for the set your environment would run rather than to read a fixed list.",
  },
  {
    q: "What happens when risk crosses the threshold?",
    a: "One of four automatic responses, in order of force. Step-up MFA re-challenges the person. Session restriction narrows what the open session can still reach. Session termination ends it and requires a fresh evaluation. Alerting accompanies all three, so the security team sees the crossing whether or not the person noticed anything.",
  },
  {
    q: "Is the score calculated once at login, or continuously?",
    a: "Continuously. The triggers are runtime conditions, which is the whole reason posture drift and impossible travel are on the list: both describe something that becomes true after a session is already open. A session that stops being safe is re-answered mid-flight rather than left alone until it expires.",
  },
  {
    q: "Can it suspend a user account on its own?",
    a: "No, and we would rather say so than let the list look longer. The four automatic responses are step-up MFA, session restriction, alerting and session termination. Account state stays an administrative action.",
  },
  {
    q: "How do we prove afterwards why something was allowed?",
    a: "Every decision is logged as one of 202 event types, and the entry keeps the readings that produced it rather than only the outcome. Eleven built-in report types and seven SIEM export formats carry it into whatever your security team already reads.",
  },
];

type Theme = "dark" | "paper";

export function IzTrustEnginePage() {
  /* theme is page-scoped and shares Home2's storage key, so a visitor
     who picked dark on the homepage keeps it here */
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
      <header className="te-hero iz-railed">
        <div className="iz-wrap te-hero-in">
          <div>
            <span className="iz-ey">The Trust Engine</span>
            <h1 className="iz-h1">
              Five conditions in. <em>One verdict</em> out.
            </h1>
            <p className="iz-lead">
              Identity, device posture, location, time and risk score, evaluated together, per session, before a single
              packet reaches the app.
            </p>
            <div className="te-hero-cta">
              <Magnetic>
                <a href="/book-a-demo" className="iz-btn iz-btn-pri">
                  Book a demo
                </a>
              </Magnetic>
              <a href="#signature" className="iz-btn iz-btn-ghost">
                Trace a decision &darr;
              </a>
            </div>
            <p className="te-hero-note">
              <span className="te-mono te-dim">
                decision time<i aria-hidden="true">_</i>
              </span>
              milliseconds. Trust assumed: zero.
            </p>
          </div>
          <div className="te-hero-visual">
            <TrustEngineArt />
          </div>
        </div>
      </header>

      <IzStatRibbon
        items={[
          { value: "21", label: "policy combinations" },
          { value: "12", label: "risk trigger types" },
          { value: "4", label: "automatic responses" },
          { value: "202", label: "logged event types" },
        ]}
      />

      <IzLogoMarquee />
      <IzSideNav items={ANCHORS} />

      {/* ---------------- PLAIN ANSWER ---------------- */}
      <section className="te-sec" id="what">
        <div className="iz-wrap">
          <IzAnswerStrip
            variant="proof"
            eyebrow="trust_engine"
            heading="What is the Trust Engine?"
            question="Administrators compose the conditions."
            emphasis="It returns one verdict,"
            questionTail="per session."
            answer="The Trust Engine is the policy evaluation layer of the InstaSafe controller, not a marketing name for a firewall rule. Administrators compose conditions; it resolves them into one verdict, per session."
            facts={[
              { n: "21", text: "combinations of identity, device, location, time and risk" },
              { n: "12", text: "trigger types feeding the risk score" },
              { n: "4", text: "automatic responses when it crosses threshold" },
            ]}
            points={[
              {
                title: "Conditions are composed, not chosen from a list",
                body: "Identity, device posture, location, time window and behavioural deviation combine. An administrator writes the rule that says which combination opens which resource, and for how long.",
              },
              {
                title: "One verdict, not five pass/fail results",
                body: "The inputs are weighed as a set and resolved once. A perfect identity does not rescue a failing device, and a compliant device does not rescue an impossible journey.",
              },
              {
                title: "Risk is continuous, so the verdict is too",
                body: "The score keeps moving during the session. A session that started clean and stops being clean is re-answered mid-flight rather than left alone until it expires.",
              },
              {
                title: "Every decision is written down",
                body: "Allow, step-up, restrict or terminate. Each verdict lands in the event log with the inputs that produced it, so an auditor reads the reasoning and not just the outcome.",
              },
            ]}
            slot={{
              kind: "terminal",
              title: "policy.evaluate",
              badge: "session",
              lines: [
                { cmd: "evaluate sophia@acme.co → erp-core" },
                { out: "identity   directory match · mfa satisfied", tone: "ok" },
                { out: "device     bound · posture 25/25", tone: "ok" },
                { out: "location   SG · 41 min after last IN login", tone: "no" },
                { out: "risk       78 / 100 · impossible travel", tone: "no" },
                { out: "threshold  40", tone: "dim" },
                { cmd: "verdict" },
                { out: "RESTRICT · session narrowed · event logged", tone: "no" },
              ],
            }}
            stats={[
              { n: "1", label: "verdict per session" },
              { n: "202", label: "event types recorded" },
              { n: "0", label: "decisions left unlogged" },
            ]}
            long={[
              "Five families of signal enter every decision. Identity: the directory record, the group it belongs to, and the authentication strength actually presented. Device: the binding certificate, and the results of up to 25 posture check types. Location: the IP and geolocation, weighed against policy and against this person's own history. Time: window compliance, and the hours this person actually works. Behaviour: a deviation score against their established baseline. None of the five is trusted alone, and the decision is their intersection rather than their sum of opinions.",
              "Twelve trigger types feed the risk score at runtime. Five are published: impossible travel, posture drift, repeated authentication failures, unusual-hours access and new-device patterns. The remainder are behavioural anomaly classes enabled per tenant, scored against each user's own baseline rather than against a company-wide idea of normal.",
              "Four automatic responses sit on the other side of the threshold, in order of force. Step-up MFA challenges before anything continues. Session restriction narrows what an open session can still reach. Session termination ends it outright and requires a fresh evaluation. Alerting runs alongside all three, because the rule is to challenge before constraining, constrain before killing, and always record.",
              "All of it is recorded. 202 event types cover logins, failures, posture results, policy decisions, session starts and ends, and in-session actions, and every verdict is written with the inputs that produced it. That is what makes an access decision auditable rather than merely enforced.",
            ]}
            ctas={[
              { label: "Book a demo", href: "/book-a-demo", primary: true },
              { label: "Device posture check", href: "/zero-trust-features/device-posture-check" },
            ]}
          />
        </div>
      </section>

      {/* THE ENGINE, AS AN OBJECT (client call, 2026-08-28).
          This replaces an IzQuietBand that stated the same claim in
          type — "None of the five is trusted alone. The decision is
          their intersection." The emblem makes that argument better
          than a sentence does, and running both back to back would be
          the same point made twice in a row.

          The sub-line deliberately avoids the hero's wording (which
          already lists the five and says "evaluated together"), and
          the CTA is dropped: on the hub it points here, and here it
          would point at itself. */}
      <IzMechanismBand
        title={
          <>
            One movement, <em>checked on every beat</em>.
          </>
        }
        sub="Not five gates in series, each waving the request through to the next. One mechanism, turning once per request, that only opens when every part of it lines up."
        link={null}
      />

      {/* ---------------- SIGNATURE ----------------
          Fold 2+, per the interaction-placement rule. The hero above
          carries a static still of the same evaluation, so a reader
          who never touches this has still seen a finished decision. */}
      <section className="te-sec te-sec--alt" id="signature">
        <div className="iz-wrap">
          <div className="te-head">
            <span className="iz-ey">watch it decide_</span>
            <h2>
              Change an input. <em>Watch the verdict move.</em>
            </h2>
            <p>
              Set each of the five families yourself. The readings feed a risk score, the score meets one threshold, and
              the band it lands in selects which of the four automatic responses fires. Nothing here is a prepared
              scenario: the combination is yours, and so is the answer.
            </p>
          </div>
          <TrustTracer />
        </div>
      </section>

      {/* ---------------- POLICY GRAMMAR ---------------- */}
      <section className="te-sec" id="grammar">
        <div className="iz-wrap">
          <div className="te-head">
            <span className="iz-ey">The policy grammar</span>
            <h2>
              Twenty-one combinations, <em>written out</em>.
            </h2>
            <p>
              Administrators compose conditions rather than pick from presets. Read these three in order: the second is
              the first with one condition changed, and the third is a condition that overrules the other four.
            </p>
          </div>
          <TrustGrammar />
        </div>
      </section>

      {/* ---------------- THE EVALUATION, IN ORDER ----------------
          The rotating dial, placed here and not earlier for two
          reasons. It pins the viewport for roughly four screens, so
          it belongs past the point where a reader has decided they
          are interested — this is fold five. And its last three steps
          (the score, the threshold, the response and the record) are
          exactly the three sections that follow it, so it reads as
          the spine those sections then open out one at a time,
          rather than as a summary of things already said.

          It is deliberately not adjacent to the tracer: both narrate
          the same pipeline, and the grammar section between them
          keeps the interactive and the narration from reading as one
          idea told twice. Same reason the dial is left out of
          IzSideNav, exactly as /platform/contextual-access leaves its
          own dial out — a dot rail cannot usefully track a section
          that owns four screens of scroll.

          ScrollSteps is full-bleed and brings its own head, padding
          and skip link, so it is mounted bare — no te-sec, no
          iz-wrap, which would pad and constrain it twice. */}
      <div id="evaluate">
        <ScrollSteps
          steps={EVAL_STEPS}
          kicker="The evaluation"
          title={
            <>
              From request <em>to verdict</em>.
            </>
          }
          titleStatic={
            <>
              Five steps from <em>request to verdict</em>.
            </>
          }
        />
      </div>

      {/* ---------------- THE TRIGGERS ----------------
          izug brings its own section padding, wrap and ground, so it
          is mounted bare rather than inside a `te-sec`, which would
          pad it twice and fight its background. */}
      <div id="triggers">
        <TrustTriggers />
      </div>

      {/* ---------------- THE RESPONSES ---------------- */}
      <section className="te-sec te-sec--alt" id="responses">
        <div className="iz-wrap">
          <div className="te-head">
            <span className="iz-ey">The responses</span>
            <h2>
              Ordered force. <em>Challenge, constrain, then end it.</em>
            </h2>
            <p>
              Four automatic responses are available once risk crosses the threshold, and they are not
              interchangeable. Challenge before constraining, constrain before killing, and record all of it. Account
              suspension is deliberately not on this list; that stays an administrative action.
            </p>
          </div>
          <TrustResponses />
        </div>
      </section>

      {/* ---------------- THE RECORD ---------------- */}
      <section className="te-sec" id="record">
        <div className="iz-wrap">
          <TrustRecord />
        </div>
      </section>

      {/* ---------------- QUICK SCAN ---------------- */}
      <section className="te-sec te-sec--alt" id="specs">
        <div className="iz-wrap">
          <div className="te-head">
            <span className="iz-ey">Quick scan</span>
            <h2>
              The engine, <em>at a glance</em>.
            </h2>
          </div>
          <div className="te-spec2">
            <IzSpecTable
              variant="rail"
              rows={[
                { key: "Input families", value: "Identity · device · location · time · behaviour", icon: Stack },
                { key: "Policy combinations", value: "21", icon: TreeStructure, note: "Composed per group, not chosen from presets" },
                { key: "Identity signals", value: "Directory record, group, auth strength presented", icon: Fingerprint },
                { key: "Device signals", value: "Binding certificate, 25 posture check types", icon: SlidersHorizontal },
              ]}
            />
            <IzSpecTable
              variant="rail"
              rows={[
                { key: "Risk triggers", value: "12 types", icon: ShieldWarning, note: "5 published, the rest configured per tenant" },
                { key: "Automatic responses", value: "Step-up MFA · restriction · alerting · termination", icon: Bell },
                { key: "Evaluation point", value: "Before connect, and continuously in session", icon: Timer },
                { key: "Logging", value: "202 event types · 11 reports · 7 SIEM formats", icon: Textbox },
              ]}
            />
          </div>
        </div>
      </section>

      {/* ---------------- THREE OUTCOMES ----------------
          T2 concentric rings: many inputs resolving to one decision,
          which is exactly the noun these three outcomes share. The
          type is unused by any sibling platform page, so the cluster
          keeps its variety (docs/three-outcomes-rule.md). */}
      <div id="outcomes">
        <IzOutcomes
          side="left"
          tag="Trust Engine outcomes"
          title={["Conditions in.", "One answer.", "Every session."]}
          accentFrom={1}
          sub="The same engine governs a ZTNA tunnel, a ZTAA session and an OS logon, so the decision does not get weaker as it moves further from the browser."
          artifact={ConcentricRings}
          outcomes={[
            {
              Icon: Waveform,
              title: "A stolen credential stops being a key",
              body: "The password is one of five readings. On its own it opens nothing, because the other four still have to agree.",
            },
            {
              Icon: Gauge,
              title: "Risk is answered while it is happening",
              body: "Triggers are runtime conditions. A session that stops being safe is challenged, narrowed or ended mid-flight.",
            },
            {
              Icon: Note,
              title: "Every decision has its reasoning attached",
              body: "One of 202 event types, written with the inputs that produced it. The audit answer is a log line, not a meeting.",
            },
          ]}
        />
      </div>

      {/* ---------------- FAQ ---------------- */}
      <section className="te-sec" id="faq">
        <div className="iz-wrap">
          <ChatFaq
            items={FAQ}
            heading={
              <>
                The Trust Engine, <em>answered</em>.
              </>
            }
            sub="Tap a question, or open them all and read straight through."
          />
        </div>
      </section>

      <IzQuestionBand
        variant="prompt"
        prompt="what actually feeds the device half of the decision"
        question="Twenty-five checks sit behind one word."
        emphasis="Which"
        questionTail="twenty-five?"
        stub="device posture, rule by rule"
        href="/zero-trust-features/device-posture-check"
      />

      {/* ---------------- RELATED ---------------- */}
      <section className="te-sec te-sec--tight">
        <div className="iz-wrap">
          <IzRelatedRail
            variant="cards"
            links={[
              {
                kind: "platform",
                title: "The platform",
                href: "/platform",
                desc: "Where the engine sits, and the four layers it decides across.",
              },
              {
                kind: "platform",
                title: "Device posture",
                href: "/zero-trust-features/device-posture-check",
                desc: "The 25 checks and 144 rules behind the device reading.",
              },
              {
                kind: "platform",
                title: "Identity and access",
                href: "/platform/iam",
                desc: "The directory record the identity reading is taken from.",
              },
              {
                kind: "platform",
                title: "Multi-factor authentication",
                href: "/multifactor-authentication",
                desc: "The six methods a step-up can demand, and who gets which.",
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
