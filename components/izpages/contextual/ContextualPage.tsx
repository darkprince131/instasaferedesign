"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight } from "@phosphor-icons/react";

import { IzFooterGrid } from "@/components/home2/IzFooterGrid";
import { IzNav } from "@/components/home2/IzNav";
import { izFontVars } from "@/lib/iz-fonts";

import { ContextualPolicyTrace } from "./ContextualPolicyTrace";
import { SessionTimeline } from "./ContextualScenes";
import {
  COMPARISON,
  FAQ,
  GEOFENCE_TIERS,
  MISSES,
  OUTCOMES,
  POLICIES,
  RELATED,
  SETUP_STEPS,
  SIGNALS,
  TOC,
} from "./contextual-data";

/* ============================================================
   /platform/contextual-access

   This page absorbed /platform/geofencing, which is now a 301 into the
   #geofencing anchor below. That merge is the reason the geofencing
   section is a full section with its own heading, three granularity
   tiers, an honesty passage about geo-IP and a travel-exception
   pattern — a redirect has to land on something that answers the query
   it came from, or it is just a tidy way of deleting a page.

   The argument order: what identity alone misses → what the signals are
   → geofencing in full → the trace, where you watch a policy resolve →
   why there are four outcomes rather than two → what happens after
   login, which is the differentiator → how it compares → policies worth
   copying → the audit record → setup → FAQs.

   Its registry record was removed from lib/site-ia.ts when this route
   landed; leaving it would have put the path in generateStaticParams as
   well as in this static route and collided.

   Copy provenance and the nine unconfirmed claims: contextual-data.ts
   and docs/contextual-access-open-items.md.
   ============================================================ */

type Theme = "dark" | "paper";

const HERO_STATS = ["5 context signals", "25 device checks", "4 decision outcomes", "Re-checked mid-session"];

export function ContextualPage() {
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

      {/* ---------- S1 · hero ---------- */}
      <section className="ctx-hero iz-railed">
        <div className="iz-wrap ctx-herowrap">
          <p className="ctx-eyebrow">Platform · Contextual access</p>
          <h1 className="ctx-h1">
            The same credentials should not mean the same thing at <em>3 a.m.</em>
          </h1>
          <p className="ctx-herosub">
            Identity says who is asking. Context says whether this request, right now, from here, on
            this device, makes sense. Every request is evaluated against both — and re-evaluated
            while the session is still open.
          </p>
          <div className="ctx-cta">
            <a className="ctx-btn is-primary" href="/book-a-demo">
              Book a demo
            </a>
            <a className="ctx-btn" href="/platform/trust-engine">
              See the policy engine
            </a>
          </div>
          <ul className="ctx-stats">
            {HERO_STATS.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- sticky table of contents ----------
          Fourteen sections is long for a platform page. This also gives
          the geofencing anchor a visible entry point, which matters
          because the retired route's 301 lands on it. */}
      <nav className="ctx-toc" aria-label="On this page">
        <div className="iz-wrap ctx-tocwrap">
          {TOC.map((t) => (
            <a key={t.id} href={`#${t.id}`}>
              {t.label}
            </a>
          ))}
        </div>
      </nav>

      {/* ---------- S2 · plain answer ---------- */}
      <section className="ctx-answer iz-railed" id="what" aria-labelledby="ctx-what-title">
        <div className="iz-wrap ctx-narrow">
          <h2 id="ctx-what-title" className="ctx-h2">
            What is contextual access?
          </h2>
          <p>
            Contextual access control evaluates the circumstances of a request alongside the
            identity making it. A valid username, a valid password and a valid second factor
            establish <em>who</em>. They say nothing about whether a 3 a.m. login from an
            unrecognised device in a country the user has never worked from should be treated the
            same as an 11 a.m. login from the office laptop.
          </p>
          <p>
            Contextual access closes that gap. Each request is checked against where it came from,
            when it arrived, what device it is running on, and which role is asking. Policy then
            decides what to do about it: allow, demand stronger proof, narrow what is reachable, or
            refuse.
          </p>
          <p className="ctx-pull">
            Role-based access control decides what a role is permitted to reach. Contextual access
            decides whether this particular request should be honoured at all.
          </p>
          <p>
            They are not alternatives. Contextual conditions sit on top of role assignments — which
            is why policies stay manageable as the organisation grows.
          </p>
        </div>
      </section>

      {/* ---------- S3 · what identity alone misses ---------- */}
      <section className="ctx-misses iz-railed" aria-labelledby="ctx-misses-title">
        <div className="iz-wrap">
          <p className="ctx-eyebrow">What identity alone misses</p>
          <h2 id="ctx-misses-title" className="ctx-h2">
            Four requests that pass authentication and should not pass access.
          </h2>
          <div className="ctx-missgrid">
            {MISSES.map((m) => (
              <article className="ctx-miss" key={m.title}>
                <m.Icon className="ctx-missicon" weight="light" aria-hidden="true" />
                <h3 className="ctx-missh">{m.title}</h3>
                <p>{m.body}</p>
              </article>
            ))}
          </div>
          <p className="ctx-closer">
            In all four cases authentication succeeds. In all four, access should not be granted on
            the same terms. That is the entire job of contextual access.
          </p>
        </div>
      </section>

      {/* ---------- S4 · the five signals ---------- */}
      <section className="ctx-signals iz-railed" id="signals" aria-labelledby="ctx-signals-title">
        <div className="iz-wrap">
          <p className="ctx-eyebrow">The signals</p>
          <h2 id="ctx-signals-title" className="ctx-h2">
            Five signals, combined into one decision.
          </h2>
          <ol className="ctx-signallist">
            {SIGNALS.map((s) => (
              <li className="ctx-signal" key={s.id}>
                <div className="ctx-signalhead">
                  <s.Icon weight="light" aria-hidden="true" />
                  <h3>{s.name}</h3>
                </div>
                <p>{s.body}</p>
                {s.links ? (
                  <p className="ctx-signallinks">
                    {s.links.map((l) => (
                      <a key={l.href} href={l.href}>
                        {l.label}
                        <ArrowUpRight weight="bold" aria-hidden="true" />
                      </a>
                    ))}
                  </p>
                ) : null}
              </li>
            ))}
          </ol>
          <p className="ctx-closer">
            Signals combine. A policy can require an office IP <em>and</em> a managed device, or
            permit a home IP <em>provided</em> the device passes posture <em>and</em> the user
            clears step-up.
          </p>
        </div>
      </section>

      {/* ---------- S5 · geofencing ----------
          The absorbed page. Anchor id is load-bearing: the 301 from
          /platform/geofencing points at it. */}
      <section className="ctx-geo iz-railed" id="geofencing" aria-labelledby="ctx-geo-title">
        <div className="iz-wrap">
          <p className="ctx-eyebrow">Geofencing</p>
          <h2 id="ctx-geo-title" className="ctx-h2">
            Draw the map your access respects.
          </h2>
          <div className="ctx-narrow">
            <p className="ctx-lead">
              Geofencing puts geography into access policy. You define where legitimate access
              happens — a country, a region, or a radius around a site — and requests originating
              outside that boundary are denied or challenged, however good the credentials are.
            </p>
            <p>
              It is the cleanest enforcement of facts you already know. Your payroll team works from
              India. Your OT vendors work from two named cities. Your administrative consoles have
              no business being opened from anywhere else. Most organisations can write their first
              geofence in a sentence, which is unusual for a security control.
            </p>
          </div>

          <h3 className="ctx-h3">Three levels of granularity</h3>
          <div className="ctx-tiergrid">
            {GEOFENCE_TIERS.map((t) => (
              <article className="ctx-tier" key={t.name}>
                <t.Icon className="ctx-tiericon" weight="light" aria-hidden="true" />
                <h4>{t.name}</h4>
                <p>{t.body}</p>
              </article>
            ))}
          </div>

          <div className="ctx-geosplit">
            <div>
              <h3 className="ctx-h3">How it composes with the other signals</h3>
              <p>Geofencing is one dimension, not a product. Its value is in the stack:</p>
              <ul className="ctx-combos">
                <li>Inside India <b>and</b> inside business hours</li>
                <li>Inside the plant radius <b>and</b> on a domain-joined device</li>
                <li>
                  Outside the country list <b>but</b> an approved travel exception is active{" "}
                  <b>and</b> step-up is cleared
                </li>
              </ul>
              <p>
                Written on its own, a geofence is a blunt instrument. Written alongside time, device
                class and role, it becomes the thing that lets you say yes to travel and remote work
                without saying yes to everything.
              </p>
            </div>

            <div className="ctx-honest">
              <h3 className="ctx-h3">What geo-IP can and cannot do</h3>
              <p>
                Geolocation from an IP address is strong signal, not proof. A commercial VPN or a
                residential proxy can present an address in a permitted country. Anyone selling you
                geofencing as an absolute control is overselling it.
              </p>
              <p>
                This is exactly why it never stands alone here. A request that clears the geofence
                still has to satisfy device binding, device posture and role conditions before it
                gets anywhere — so a spoofed location buys an attacker one condition out of five, on
                a device we do not recognise, which fails on the next check. Geofencing is a cheap,
                high-yield filter that removes most opportunistic traffic. It is not the last line
                and should not be sold as one.
              </p>
              <p className="ctx-signallinks">
                <a href="/platform/device-binding">
                  Device binding
                  <ArrowUpRight weight="bold" aria-hidden="true" />
                </a>
              </p>
            </div>
          </div>

          <div className="ctx-geosplit">
            <div>
              <h3 className="ctx-h3">Legitimate travel</h3>
              <p>
                The failure mode of every geofence is the employee who lands in a country the policy
                has never seen and cannot work. Handled properly, that is not a support ticket:
              </p>
              <ul className="ctx-combos">
                <li>
                  A time-limited exception on the user or their group, with an end date, rather than
                  an edit to the policy
                </li>
                <li>Step-up on the first request from the new location rather than a hard refusal</li>
                <li>
                  The exception expiring by itself, and appearing in the audit record as a decision
                  that was made, by whom, for how long
                </li>
              </ul>
              <p className="ctx-pull">Relax the person, never the policy.</p>
              <p>Policies that get edited for travel do not get edited back.</p>
            </div>

            <div>
              <h3 className="ctx-h3">Data residency and sector rules</h3>
              <p>
                RBI, IRDAI and SEBI expectations about where regulated data is handled are usually
                met with contractual and architectural controls. Geofencing adds the enforcement
                layer underneath them — a technical demonstration that access to a regulated system
                happens from the geography you told the regulator it happens from, with a log entry
                per decision.
              </p>
              <p className="ctx-note">
                Geofencing supports demonstrating a control. It does not by itself discharge a
                regulatory obligation, and nothing here should be read as saying it does.
              </p>
              <p className="ctx-signallinks">
                <a href="/solutions/compliance">
                  Compliance and regulatory
                  <ArrowUpRight weight="bold" aria-hidden="true" />
                </a>
                <a href="/trust-center">
                  Trust Center
                  <ArrowUpRight weight="bold" aria-hidden="true" />
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- S6 · signature interactive ---------- */}
      <ContextualPolicyTrace />

      {/* ---------- S7 · four outcomes ---------- */}
      <section className="ctx-outcomes iz-railed" id="outcomes" aria-labelledby="ctx-out-title">
        <div className="iz-wrap">
          <p className="ctx-eyebrow">Outcomes</p>
          <h2 id="ctx-out-title" className="ctx-h2">
            Access is not a switch.
          </h2>
          <div className="ctx-outgrid">
            {OUTCOMES.map((o) => (
              <article className={`ctx-out is-${o.id}`} key={o.id}>
                <h3 className="ctx-outh">{o.name}</h3>
                <p>{o.body}</p>
                {o.links ? (
                  <p className="ctx-signallinks">
                    {o.links.map((l) => (
                      <a key={l.href} href={l.href}>
                        {l.label}
                        <ArrowUpRight weight="bold" aria-hidden="true" />
                      </a>
                    ))}
                  </p>
                ) : null}
              </article>
            ))}
          </div>
          <p className="ctx-closer">
            Most access products offer the first and the last. The middle two are where the real
            work happens, because they are what let you tighten policy without generating a queue of
            exception requests.
          </p>
        </div>
      </section>

      {/* ---------- S8 · mid-session ---------- */}
      <SessionTimeline />

      {/* ---------- S9 · comparison ---------- */}
      <section className="ctx-compare iz-railed" id="compare" aria-labelledby="ctx-compare-title">
        <div className="iz-wrap">
          <p className="ctx-eyebrow">Where it sits</p>
          <h2 id="ctx-compare-title" className="ctx-h2">
            Contextual access among the access models.
          </h2>
          <div className="ctx-tablewrap">
            <table className="ctx-table">
              <thead>
                <tr>
                  <th scope="col">
                    <span className="ctx-sr">Property</span>
                  </th>
                  {COMPARISON.columns.map((c, i) => (
                    <th scope="col" key={c} className={i === COMPARISON.columns.length - 1 ? "is-ours" : undefined}>
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {COMPARISON.rows.map((r) => (
                  <tr key={r.label}>
                    <th scope="row">{r.label}</th>
                    {r.cells.map((cell, i) => (
                      <td key={i} className={i === r.cells.length - 1 ? "is-ours" : undefined}>
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="ctx-closer">
            These are not competing purchases. Contextual access is RBAC with conditions on top and
            a decision that can be re-made mid-session. If you already run roles and groups in a
            directory, that structure is the input, not something to replace.
          </p>
        </div>
      </section>

      {/* ---------- S10 · policies worth copying ---------- */}
      <section className="ctx-policies iz-railed" id="policies" aria-labelledby="ctx-pol-title">
        <div className="iz-wrap">
          <p className="ctx-eyebrow">Recipes</p>
          <h2 id="ctx-pol-title" className="ctx-h2">
            Six policies most organisations write in the first month.
          </h2>
          <div className="ctx-polgrid">
            {POLICIES.map((p) => (
              <article className="ctx-pol" key={p.title}>
                <p.Icon className="ctx-policon" weight="light" aria-hidden="true" />
                <h3 className="ctx-polh">{p.title}</h3>
                <p>{p.body}</p>
                {p.links ? (
                  <p className="ctx-signallinks">
                    {p.links.map((l) => (
                      <a key={l.href} href={l.href}>
                        {l.label}
                        <ArrowUpRight weight="bold" aria-hidden="true" />
                      </a>
                    ))}
                  </p>
                ) : null}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- S11 · the audit record ---------- */}
      <section className="ctx-audit iz-railed" aria-labelledby="ctx-audit-title">
        <div className="iz-wrap ctx-narrow">
          <p className="ctx-eyebrow">The record</p>
          <h2 id="ctx-audit-title" className="ctx-h2">
            Every decision, with the condition that caused it.
          </h2>
          <p>
            A contextual decision is only worth as much as the record it leaves. Each evaluation is
            logged with the identity, the request context, the policy that applied, the outcome, and
            the specific condition that produced it — not just &ldquo;access denied&rdquo; but
            &ldquo;denied: request originated outside permitted region&rdquo;.
          </p>
          <p>
            202 event log types export in 7 SIEM formats, so the record lands in the tooling your
            SOC already runs rather than in a console someone has to remember to open.
          </p>
          <p>
            DPDP full compliance lands 13 May 2027, and RBI, SEBI and IRDAI frameworks already
            expect demonstrable access control with an evidence trail. &ldquo;We have
            policies&rdquo; is not an answer to an auditor. &ldquo;Here is every access decision for
            this quarter, with the reason for each&rdquo; is.
          </p>
          <p className="ctx-signallinks">
            <a href="/solutions/compliance">
              Compliance and regulatory
              <ArrowUpRight weight="bold" aria-hidden="true" />
            </a>
            <a href="/trust-center">
              Trust Center
              <ArrowUpRight weight="bold" aria-hidden="true" />
            </a>
          </p>
        </div>
      </section>

      {/* ---------- S12 · setup ---------- */}
      <section className="ctx-setup iz-railed" aria-labelledby="ctx-setup-title">
        <div className="iz-wrap">
          <p className="ctx-eyebrow">Setting it up</p>
          <h2 id="ctx-setup-title" className="ctx-h2">
            Four steps to a working policy.
          </h2>
          {/* A real sequence, so it is numbered — unlike every set on
              this page (docs/no-index-numbers-rule.md). */}
          <ol className="ctx-steps">
            {SETUP_STEPS.map((s, i) => (
              <li key={s.title}>
                <span className="ctx-stepn" aria-hidden="true">
                  {i + 1}
                </span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- S13 · FAQs ---------- */}
      <section className="ctx-faq iz-railed" id="faq" aria-labelledby="ctx-faq-title">
        <div className="iz-wrap">
          <p className="ctx-eyebrow">FAQs</p>
          <h2 id="ctx-faq-title" className="ctx-h2">
            Questions this page gets asked.
          </h2>
          <div className="ctx-faqgrid">
            {FAQ.map((f) => (
              <article className="ctx-faqcell" key={f.q}>
                <h3 className="ctx-faqq">{f.q}</h3>
                <p className="ctx-faqa">{f.a}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- S14 · related + CTA ---------- */}
      <section className="ctx-close iz-railed">
        <div className="iz-wrap">
          <ul className="ctx-related">
            {RELATED.map((r) => (
              <li key={r.href}>
                <a href={r.href}>{r.label}</a>
              </li>
            ))}
          </ul>

          <div className="ctx-closewrap">
            <h2 className="ctx-h2">Bring the policy you cannot currently enforce.</h2>
            <p className="ctx-lede">
              Thirty minutes, against your own applications. Describe the rule you have been unable
              to write and we will build it in the console while you watch.
            </p>
            <div className="ctx-cta">
              <a className="ctx-btn is-primary" href="/book-a-demo">
                Book a demo
              </a>
              <a className="ctx-btn" href="/platform">
                Explore the platform
              </a>
            </div>
          </div>
        </div>
      </section>

      <IzFooterGrid />
    </div>
  );
}
