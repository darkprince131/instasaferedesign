"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import {
  ArrowCounterClockwise,
  ArrowRight,
  CaretDown,
  CheckCircle,
  Desktop,
  DeviceMobile,
  Moon,
  Sun,
  UsersThree,
} from "@phosphor-icons/react";

import { izFontVars } from "@/lib/iz-fonts";
import { IzNav } from "@/components/home2/IzNav";
import { IzFooterGrid } from "@/components/home2/IzFooterGrid";
import { IzSideNav } from "@/components/home2/IzSideNav";
import type { Phase } from "./CondAccessGlass";
import { CondAccessBelt } from "./CondAccessBelt";
import { CondAccessHero } from "./CondAccessHero";
import { CondAccessReads } from "./CondAccessReads";
import { CondAccessSource } from "./CondAccessSource";
import { ApprovalQueue } from "./CondAccessScenes";

/* three.js and a WebGL context have no business in the server bundle,
   and the band is designed to stand without them. */
const CondAccessGlass = dynamic(
  () => import("./CondAccessGlass").then((m) => m.CondAccessGlass),
  { ssr: false }
);
import {
  BINDING,
  FAQ,
  GAPS,
  GATEWAY,
  OUTCOMES,
  PATHS,
  POSTURE_GROUPS,
  ROLLOUT,
  SPECS,
  STRIP,
  SUITES,
  USE_CASES,
  WHAT,
} from "./condaccess-data";

/* THE RAIL'S CONTENTS. Section ids, in page order, with labels short
   enough for the slide-out panel. #glass and #belt are set pieces
   rather than sections — they carry no heading a reader could be
   looking for — so they are not listed; jumping into the middle of a
   scrubbed animation lands on a frame, not on an argument. */
const ANCHORS = [
  { id: "problem", label: "The gap" },
  { id: "what", label: "What it is" },
  { id: "paths", label: "Three paths" },
  { id: "source", label: "Management enrolment" },
  { id: "gateway", label: "Without an agent" },
  { id: "suites", label: "Where it applies" },
  { id: "underneath", label: "The named rules" },
  { id: "cases", label: "Use cases" },
  { id: "outcomes", label: "What changes" },
  { id: "rollout", label: "Rollout" },
  { id: "specs", label: "Specifications" },
  { id: "faq", label: "Questions" },
];

/* ============================================================
   /conditional-access — a long feature page, built standalone.

   SITE FURNITURE, AFTER ALL. It was built with none: no nav, no mega
   menu, no side nav, no footer grid, because each carries dozens of
   hrefs into instasafe.com and every one would have been a
   cross-domain link the day the page moved to its own domain.

   It did not move. It is linked from the mega menu and the footer, so
   readers arrive from inside the site and the isolation only cost
   them the way back. The shared nav and footer grid went in first;
   IzSideNav follows for the same reason — this is one of the longest
   pages on the site, and the reader who came for one of the three
   paths had no way to reach it but scrolling past the other two.

   ------------------------------------------------------------
   THE PAGE IS ABOUT THE CONDITION, NOT ABOUT ONE SUITE.

   It was a Microsoft 365 page with a licence-tier argument for a hero.
   That is one case of a general thing. Conditional access is the rule:
   before an application opens, the device answers for itself, and the
   answer is binary.

   So the spine is the three ways a device gets established — binding,
   management enrolment, agent posture — and Microsoft 365, Google
   Workspace and the rest are destinations hanging off it. Suites and
   management platforms are SECTIONS. Neither is the page.

   NO DOCUMENTATION CTAs. The reference pages for these paths are out
   of date, so each section carries its detail inline. A link would
   send a technical reader somewhere that contradicts this. When the
   docs are current the detail collapses and the links go back in.

   Lists, copy and the claim scoping: condaccess-data.ts.
   The one operable interactive: CondAccessSource.tsx.
   Three set pieces carry it visually and no copy pass touches them:
   the hero plate, the glass tenant, the reading agent, the belt.
   ============================================================ */

type Theme = "dark" | "paper";

const DEMO = "/book-a-demo/";
/* /contact/ is a 404. The live page is /contact-us/, which is what the
   footer and every other CTA on the site use. */
const SALES = "/contact-us/";

export function CondAccessPage() {
  const [theme, setTheme] = useState<Theme>("paper");
  useEffect(() => {
    try {
      const t = localStorage.getItem("is-theme");
      setTheme(t === "dark" ? "dark" : "paper");
    } catch {}
  }, []);
  const onThemeChange = useCallback((next: Theme) => {
    setTheme(next);
    try {
      localStorage.setItem("is-theme", next);
    } catch {}
  }, []);

  const [phase, setPhase] = useState<Phase>("idle");
  const [glReady, setGlReady] = useState(false);
  const onGlReady = useCallback(() => setGlReady(true), []);
  const bandRef = useRef<HTMLDivElement | null>(null);

  const reduced = useRef(false);
  useEffect(() => {
    reduced.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);
  const go = useCallback((moving: Phase, settled: Phase) => {
    setPhase(reduced.current ? settled : moving);
  }, []);

  const phaseRef = useRef<Phase>("idle");
  phaseRef.current = phase;
  useEffect(() => {
    const el = bandRef.current;
    if (!el) return;
    let timer = 0;
    const io = new IntersectionObserver(
      (es) => {
        const ratio = es[0]?.intersectionRatio ?? 0;
        /* THE SLAB HAS TO BE READ BEFORE IT GOES, and a band taller
           than the viewport can never reach a fixed high ratio, so the
           requirement is derived from what is reachable. */
        const bandH = es[0]?.boundingClientRect.height || 1;
        const rootH = es[0]?.rootBounds?.height ?? window.innerHeight;
        const need = Math.min(0.88, (rootH / bandH) * 0.94);

        if (ratio > need && phaseRef.current === "idle") {
          window.clearTimeout(timer);
          timer = window.setTimeout(() => {
            if (phaseRef.current === "idle") go("breaking", "broken");
          }, 1600);
        } else if (ratio < 0.12) {
          window.clearTimeout(timer);
          if (phaseRef.current !== "idle") setPhase("idle");
        }
      },
      { threshold: [0, 0.12, 0.5, 0.7, 0.8, 0.86, 0.9, 0.96, 1] }
    );
    io.observe(el);
    return () => {
      window.clearTimeout(timer);
      io.disconnect();
    };
  }, [go]);

  return (
    <div className={`iz ca ${izFontVars}`} data-theme={theme} data-system="orange">
      {/* THE SHARED NAV, OVER THE PLATE.
          This page used to carry a bespoke slim bar, because it was
          built to be lifted onto its own domain and site furniture
          would not travel. It is linked from the mega menu and the
          footer now, so a reader arrives here from the site and needs
          the way back that every other page gives them.

          `overlay` + `overlayInk="light"` is the industry-hero
          arrangement: transparent with white ink over the dark plate,
          solid once scrolled. It replaces the hand-rolled bar, its
          IntersectionObserver and the measured --ca-bar-h that pulled
          the hero up underneath it — .iz-nav-overlay is fixed, so it
          takes no layout space and the plate starts at the top on its
          own. */}
      <IzNav theme={theme} onThemeChange={onThemeChange} overlay overlayInk="light" />

      <CondAccessHero />

      {/* The rail appears once the first anchored section crosses the
          reading line, so it never sits over the plate hero. */}
      <IzSideNav items={ANCHORS} />

      {/* ──────────────── FACT STRIP ──────────────── */}
      <section className="ca-sec ca-sec-strip">
        <div className="ca-wrap">
          <div className="ca-strip ca-strip-flat">
            <ul>
              {STRIP.map((s) => (
                <li key={s.k}>
                  <b>{s.n}</b>
                  <span>{s.k}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ──────────────── THE PROBLEM ──────────────── */}
      <section className="ca-sec" id="problem">
        <div className="ca-wrap">
          <div className="ca-head">
            <span className="iz-ey">What a sign-in proves</span>
            <h2 className="ca-h2">
              What a valid credential <em>cannot tell you</em>
            </h2>
          </div>
          <div className="ca-gaps">
            {GAPS.map((g) => (
              <article key={g.t}>
                <h3>{g.t}</h3>
                <p>{g.b}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ──────────────── WHAT IT IS ──────────────── */}
      <section className="ca-sec ca-sec-alt" id="what">
        <div className="ca-wrap">
          <div className="ca-head ca-head-wide">
            <span className="iz-ey">What it is</span>
            <h2 className="ca-h2">
              A rule with an <em>if</em> in it
            </h2>
            <p className="ca-sub">
              If the device is one you recognise, approved, and in the state your policy requires,
              let the request through. If it is not, do not, regardless of how valid the credential
              and the second factor were. The hard part was never the rule. It is that the rule has
              to be enforced where the application decides whether to trust the login, which is the
              identity provider.
            </p>
          </div>
          <div className="ca-gaps ca-gaps-4">
            {WHAT.map((w) => (
              <article key={w.t}>
                <h3>{w.t}</h3>
                <p>{w.b}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ──────────────── THE GLASS (set piece) ──────────────── */}
      <section className="ca-sec ca-sec-glass" id="glass">
        <div className="ca-wrap">
          <div className="ca-head ca-head-wide">
            <span className="iz-ey">A tenant, and one way into it</span>
            <h2 className="ca-h2">
              Everything your people signed in to <em>this morning</em>
            </h2>
            <p className="ca-sub">
              The applications the company runs, the mailboxes, the shared drives and the five
              people currently holding sessions. Keep scrolling, or give the glass a click.
            </p>
          </div>
        </div>

        <div
          className="ca-glassband"
          ref={bandRef}
          data-phase={phase}
          data-gl={glReady ? "on" : undefined}
        >
          <div className="cgh-field" aria-hidden="true" />
          <div className="cgh-alert" aria-hidden="true" />
          <div className="cgh-fallback" aria-hidden="true">
            <div className="cgh-fb-bar" />
            <div className="cgh-fb-panel" />
          </div>

          <CondAccessGlass
            key={theme}
            theme={theme}
            phase={phase}
            onPhase={setPhase}
            onReady={onGlReady}
          />

          <div className="cgh-reveal" role="group" aria-label="What a valid credential opened">
            <p className="cgh-tagline">One credential opened all of it.</p>
            <p className="cgh-desc">
              Somebody signed in from a machine nobody had approved. The credential was valid, so
              the suite let it through, and everything above came with it: the mailboxes, the shared
              drives, the chat history, the admin centre. Nothing asked what the machine was, who
              manages it, or whether anyone had seen it before.
            </p>
            <div className="cgh-reveal-cta">
              <a href="#paths" className="iz-btn iz-btn-pri">
                See what answers that
                <ArrowRight size={15} weight="bold" aria-hidden="true" />
              </a>
              <button
                type="button"
                className="cgh-break"
                onClick={() => go("restoring", "idle")}
                disabled={phase !== "broken"}
              >
                <ArrowCounterClockwise size={15} weight="bold" aria-hidden="true" />
                Put it back
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ──────────────── THE SPINE: THREE PATHS ──────────────── */}
      <section className="ca-sec" id="paths">
        <div className="ca-wrap">
          <div className="ca-head ca-head-wide">
            <span className="iz-ey">Establishing the device</span>
            <h2 className="ca-h2">
              A rule about a device needs <em>a device it recognises</em>
            </h2>
            <p className="ca-sub">
              It comes from binding, from management enrolment, or from an agent reading the
              machine's state, and which you use is decided by whose hardware it is rather than by
              preference. Most estates need more than one: a managed laptop and a
              contractor's own machine cannot be established the same way, and refusing the
              contractor outright is how a policy gets switched off by a frustrated executive.
            </p>
          </div>
          <div className="ca-profiles">
            {PATHS.map((p) => (
              <article key={p.id}>
                <span className="ca-prof-ico" aria-hidden="true">
                  {p.id === "binding" ? (
                    <Desktop size={17} weight="fill" />
                  ) : p.id === "enrolment" ? (
                    <DeviceMobile size={17} weight="fill" />
                  ) : (
                    <UsersThree size={17} weight="fill" />
                  )}
                </span>
                <h3>{p.name}</h3>
                <p className="ca-prof-who">{p.when}</p>
                <p className="ca-path-how">{p.how}</p>
                <ul>
                  {p.gives.map((g) => (
                    <li key={g}>{g}</li>
                  ))}
                </ul>
                <p className="ca-prof-note">{p.limit}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ──────────────── SIGNATURE INTERACTIVE ──────────────── */}
      <section className="ca-sec ca-sec-alt ca-sec-gate" id="source">
        <div className="ca-wrap">
          <div className="ca-head ca-head-wide">
            <span className="iz-ey">MDM path</span>
            <h2 className="ca-h2">
              Mobile device management: <em>same app, two different answers</em>
            </h2>
            <p className="ca-sub">
              This section is the MDM path and nothing else. Where mobile device management
              distributes the access app, the copy the catalogue issues carries a key the public
              store copy does not. Flip the install source: everything about the two requests is
              identical except where the app came from, which is all the policy is asking about.
            </p>
          </div>
        </div>
        <div className="ca-wrap ca-wrap-wide">
          <CondAccessSource />
        </div>
      </section>

      {/* ──────────────── THE AGENT (set piece) ──────────────── */}
      <CondAccessReads theme={theme} />

      {/* ──────────────── NOTHING INSTALLED ──────────────── */}
      <section className="ca-sec" id="gateway">
        <div className="ca-wrap">
          <div className="ca-head">
            <span className="iz-ey">Nothing on the device</span>
            <h2 className="ca-h2">
              Serial number, address range, location. <em>Nothing installed.</em>
            </h2>
            <p className="ca-sub">
              Auditors, a board member on a personal tablet, a contractor for one afternoon: the
              population where installing anything is unrealistic. These are read at the gateway as
              the sign-in arrives. They are not device posture, which needs the agent, and the two
              are worth keeping apart when you write the policy.
            </p>
          </div>
          <div className="ca-checks ca-checks-3">
            {GATEWAY.map((g) => (
              <article key={g.k}>
                <h3>{g.k}</h3>
                <p>{g.d}</p>
              </article>
            ))}
          </div>
          <blockquote className="ca-pull ca-pull-quiet">
            Fewer checks are available this way than with the agent. That is the honest trade-off
            for installing nothing, and it is usually the right one for people who will never be
            your employees.
          </blockquote>
        </div>
      </section>

      {/* ──────────────── THE BELT (set piece) ──────────────── */}
      <CondAccessBelt />

      {/* ──────────────── THE SUITES ──────────────── */}
      <section className="ca-sec ca-sec-alt" id="suites">
        <div className="ca-wrap">
          <div className="ca-head ca-head-wide">
            <span className="iz-ey">Where it applies</span>
            <h2 className="ca-h2">
              Same decision, <em>whichever suite holds the mail</em>
            </h2>
            <p className="ca-sub">
              Most of these conversations start with the suite the mail lives in, because that is
              where the data is. What sits behind the decision changes nothing about how the
              decision is made.
            </p>
          </div>
          {/* ONE READING ORDER PER ROW.
              This was a two-column grid with three children in it, so
              the name landed top-left, the claim top-right and the
              caveats back down on the left under the name: the reader
              crossed the row twice and the caveats wrapped in a narrow
              column that was never meant to hold them. Now the left
              rail only IDENTIFIES the destination — mark, name, kind —
              and everything to be read is one column beside it. */}
          <ol className="ca-suites">
            {SUITES.map((s) => (
              <li key={s.id}>
                <div className="ca-suite-id">
                  <span className={`ca-suite-mark${s.logo ? "" : " is-glyph"}`} aria-hidden="true">
                    {s.logo ? (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img src={`/logos/integrations/${s.logo}.svg`} alt="" loading="lazy" decoding="async" />
                    ) : (
                      <b>{s.glyph}</b>
                    )}
                  </span>
                  <div>
                    <h3>{s.name}</h3>
                    <span className="ca-suite-kind">{s.kind}</span>
                  </div>
                </div>
                <div className="ca-suite-text">
                  <p className="ca-suite-body">{s.body}</p>
                  <ul>
                    {s.notes.map((n) => (
                      <li key={n}>{n}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ──────────────── UNDERNEATH ──────────────── */}
      <section className="ca-sec" id="underneath">
        <div className="ca-wrap">
          <div className="ca-head ca-head-wide">
            <span className="iz-ey">Underneath</span>
            <h2 className="ca-h2">
              Compliant is not a feeling. <em>It is 144 named rules.</em>
            </h2>
            <p className="ca-sub">
              On the posture path the agent reads the device's actual state against 25 check types
              expressed as 144 named rules, across more than 1,500 operating-system and device
              combinations. A rule is a check plus a threshold plus who it applies to, which is what
              makes the policy something you can hand an auditor rather than describe.
            </p>
          </div>

          <h3 className="ca-sub-h">The named check attributes</h3>
          <div className="ca-attrs">
            {POSTURE_GROUPS.map((g) => (
              <article key={g.group}>
                <h4>{g.group}</h4>
                <ul>
                  {g.attrs.map((a) => (
                    <li key={a}>
                      <code>{a}</code>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <p className="ca-caveat">
            Worth noticing in that list: <code>mdm</code> is itself one of the named attributes.
            Management enrolment is not bolted onto the policy language from outside. It is a
            first-class condition in it, sitting alongside domain membership, which is why the three
            paths combine rather than compete.
          </p>

          <div className="ca-life">
            <div className="ca-life-list">
              <article>
                <h3>Devices wait for a person</h3>
                <p>
                  The first time a machine is seen it appears in the console as pending, with its
                  details attached, and somebody signing in from it gets nowhere until an
                  administrator approves it. An attempt from an unapproved machine raises a
                  notification rather than failing quietly. Nothing self-enrols in the background.
                </p>
                <ul className="ca-binding">
                  {BINDING.map((b) => (
                    <li key={b}>
                      <CheckCircle size={13} weight="fill" aria-hidden="true" />
                      {b}
                    </li>
                  ))}
                </ul>
              </article>
              <article>
                <h3>Approval is per person, not per machine</h3>
                <p>
                  An approved device is not a free pass for everyone in the directory. Each person
                  allowed to use a machine is bound to it separately, which is what lets a shared
                  desk carry several people across several shifts while keeping their sessions
                  apart. One person holds a session at a time.
                </p>
              </article>
              <article>
                <h3>The second factor is one condition among the set</h3>
                <p>
                  It answers a question about the person, which is worth asking and is not the hard
                  part. It can be enforced everywhere, or everywhere except a trusted address range,
                  scoped org-wide, per group or per user. A phished credential with a relayed code
                  still arrives from an unapproved machine, and that is what refuses it.
                </p>
              </article>
            </div>
            <div className="ca-life-art">
              <ApprovalQueue />
            </div>
          </div>
        </div>
      </section>

      {/* ──────────────── USE CASES ──────────────── */}
      <section className="ca-sec ca-sec-alt" id="cases">
        <div className="ca-wrap">
          <div className="ca-head">
            <span className="iz-ey">Where it earns its keep</span>
            <h2 className="ca-h2">
              Nobody has one kind of user. <em>So nobody gets one rule.</em>
            </h2>
          </div>
          <div className="ca-cases">
            {USE_CASES.map((u) => (
              <article key={u.t}>
                <div className="ca-case-copy">
                  <h3>{u.t}</h3>
                  <p>{u.b}</p>
                </div>
                <p className="ca-case-fact">{u.fact}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ──────────────── OUTCOMES ──────────────── */}
      <section className="ca-sec" id="outcomes">
        <div className="ca-wrap">
          <div className="ca-head">
            <span className="iz-ey">What changes</span>
            <h2 className="ca-h2">
              What changes, including <em>an inventory you did not have</em>
            </h2>
          </div>
          <div className="ca-gaps ca-gaps-4">
            {OUTCOMES.map((o) => (
              <article key={o.t}>
                <h3>{o.t}</h3>
                <p>{o.b}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ──────────────── ROLLOUT ──────────────── */}
      <section className="ca-sec ca-sec-alt" id="rollout">
        <div className="ca-wrap">
          <div className="ca-head">
            <span className="iz-ey">Getting there</span>
            <h2 className="ca-h2">
              One virtual machine, one population <em>you can afford to break</em>
            </h2>
          </div>
          <ol className="ca-rollout">
            {ROLLOUT.map((r) => (
              <li key={r.t}>
                <h3>{r.t}</h3>
                <p>{r.b}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ──────────────── SPEC SHEET ────────────────
          The reader comparing three products this afternoon should not
          have to read twelve sections to find out whether we answer
          their requirement. The site pages use IzSectionIndex for this;
          that is a shared component and this page cannot carry it, so
          the spec sheet does the job instead. */}
      <section className="ca-sec" id="specs">
        <div className="ca-wrap">
          <div className="ca-head">
            <span className="iz-ey">Quick scan</span>
            <h2 className="ca-h2">
              The whole thing, <em>on one screen</em>
            </h2>
          </div>
          <dl className="ca-specs">
            {SPECS.map((s) => (
              <div key={s.k}>
                <dt>{s.k}</dt>
                <dd>{s.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ──────────────── FAQ ──────────────── */}
      <section className="ca-sec ca-sec-alt" id="faq">
        <div className="ca-wrap">
          <div className="ca-head">
            <span className="iz-ey">Asked on every evaluation</span>
            <h2 className="ca-h2">
              The questions <em>that actually come up</em>
            </h2>
          </div>
          <div className="ca-faq">
            {FAQ.map((f) => (
              <details key={f.q}>
                <summary>
                  <span>{f.q}</span>
                  <CaretDown size={14} weight="bold" aria-hidden="true" />
                </summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ──────────────── CTA ──────────────── */}
      <section className="ca-cta">
        <div className="ca-wrap ca-cta-in">
          <span className="iz-ey">Bring the awkward population</span>
          <h2 className="ca-h2">
            Thirty minutes, <em>against your own estate</em>
          </h2>
          <p>
            Bring the people you cannot put a managed laptop in front of, and we will build the rule
            that lets them work anyway while you watch.
          </p>
          <div className="ca-cta-row">
            <a href={DEMO} className="iz-btn iz-btn-pri" data-cta="conditional_access_footer">
              Book a demo
              <ArrowRight size={15} weight="bold" aria-hidden="true" />
            </a>
            <a href={SALES} className="iz-btn iz-btn-ghost">
              Talk to sales
            </a>
          </div>
        </div>
      </section>

      <IzFooterGrid />
    </div>
  );
}
