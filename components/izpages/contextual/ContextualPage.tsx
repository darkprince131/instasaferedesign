"use client";

import { useEffect, useState } from "react";
import {
  ArrowsClockwise,
  Clock,
  GlobeHemisphereEast,
  ListChecks,
  MapPin,
  Path,
  Question,
  ShieldCheck,
  SlidersHorizontal,
  Table,
  UsersThree,
} from "@phosphor-icons/react";

import { ChatFaq } from "@/components/home2/ChatFaq";
import { IzAnswerStrip } from "@/components/home2/IzAnswerStrip";
import { IzFinalCta } from "@/components/home2/IzFinalCta";
import { IzFooterGrid } from "@/components/home2/IzFooterGrid";
import { IzLogoMarquee } from "@/components/home2/IzLogoMarquee";
import { IzNav } from "@/components/home2/IzNav";
import { IzRelatedRail } from "@/components/home2/IzRelatedRail";
import { IzSideNav } from "@/components/home2/IzSideNav";
import { ContextualMisses } from "./ContextualMisses";
import { ScrollSteps } from "@/components/home2/ScrollSteps";
import { FeatureCard } from "@/components/home2/GridCards";
import { IzOutcomes } from "@/components/izpages/pro/IzOutcomes";
import { Magnetic } from "@/components/v2/Magnetic";
import { izFontVars } from "@/lib/iz-fonts";

import { ContextualPolicyTrace } from "./ContextualPolicyTrace";
import {
  AuditLog,
  ContextualHeroScene,
  DecisionFlow,
  SessionLaptop,
  OutcomeMediaAllow,
  OutcomeMediaDeny,
  OutcomeMediaRestrict,
  OutcomeMediaStepUp,
  SessionTimeline,
} from "./ContextualScenes";
import {
  COMPARISON,
  FAQ,
  GEO_CONTROLS,
  OUTCOMES,
  POLICIES,
  RELATED,
  SETUP_STEPS,
  SIGNALS,
} from "./contextual-data";

/* ============================================================
   /platform/contextual-access — A1 PLATFORM DEEP.

   REBUILT 26 Aug 2026 to the house shell. The first version invented
   its own hero, its own stat strip, its own FAQ grid, its own closing
   CTA and a sticky horizontal table of contents — every one of which
   already exists as a shared component that every other platform page
   uses. It read as a different site. The section furniture here is now
   the same furniture as /platform/iam and the device-posture page:
   IzNav, a hero with an artifact, the stat strip, IzLogoMarquee,
   IzSideNav, IzAnswerStrip, IzOutcomes, ChatFaq, IzRelatedRail,
   IzFinalCta, IzFooterGrid — with only the page's own argument
   (the signals, geofencing, the policy trace, the session timeline,
   the comparison table) written bespoke.

   IzSideNav replaces the sticky TOC bar. It is the site's in-page
   navigation pattern and it costs no vertical band, which is what the
   old bar was spending — and on a fourteen-section page that band was
   sitting under the site nav as a second opaque bar, reading as two
   systems stacked.

   ------------------------------------------------------------
   THIS PAGE ABSORBED /platform/geofencing, which 301s into the
   #geofencing anchor below. That merge is why the location section is a
   full section rather than a paragraph — a redirect has to land on
   something that answers the query it came from.

   That section separates GEO-BINDING (access tied to a jurisdiction —
   a country or a state, as a list) from GEOFENCING (access restricted
   to an AREA drawn on a map, usually a radius around a site). They were
   filed together as three "geofencing tiers" until 26 Aug 2026, which
   is the confusion the whole category makes and is worth not repeating:
   a country list is not a fence, and a fence is not a jurisdiction.

   Copy provenance and the nine unconfirmed claims: contextual-data.ts
   and docs/contextual-access-open-items.md.
   ============================================================ */

const ANCHORS = [
  { id: "what", label: "What it is", icon: Question },
  { id: "misses", label: "What identity misses", icon: ShieldCheck },
  { id: "signals", label: "Five signals", icon: SlidersHorizontal },
  { id: "geofencing", label: "Location controls", icon: GlobeHemisphereEast },
  { id: "trace", label: "Policy trace", icon: Path },
  { id: "session", label: "Mid-session", icon: ArrowsClockwise },
  { id: "compare", label: "Comparison", icon: Table },
  { id: "policies", label: "Policy recipes", icon: ListChecks },
  { id: "faq", label: "FAQ", icon: Question },
];

type Theme = "dark" | "paper";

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

      {/* ---------------- HERO ---------------- */}
      <header className="ctx-hero">
        <div className="iz-wrap ctx-hero-in">
          <div>
            <span className="iz-ey">Contextual access</span>
            <h1 className="iz-h1">
              The same credentials should not mean the same thing at <em>3 a.m.</em>
            </h1>
            <p className="iz-lead">
              Identity says who is asking. Context says whether this request makes sense now, from
              here, on this device. Both are checked on every request, and re-checked while the
              session is still open.
            </p>
            <div className="ctx-hero-cta">
              <Magnetic>
                <a data-cta="contextual_page" href="/book-a-demo/" className="iz-btn iz-btn-pri">
                  Book a demo
                </a>
              </Magnetic>
              <a href="#trace" className="iz-btn iz-btn-ghost">
                Build a policy ↓
              </a>
            </div>
          </div>
          <div className="ctx-hero-visual">
            <ContextualHeroScene />
          </div>
        </div>
      </header>

      {/* ---------------- STAT STRIP ---------------- */}
      <section className="ctx-strip" aria-label="Key numbers">
        <div className="iz-wrap ctx-strip-in">
          <ul className="ctx-strip-nums">
            <li>
              <b>5</b>
              <span>context signals</span>
            </li>
            <li>
              <b>25</b>
              <span>device checks</span>
            </li>
            <li>
              <b>4</b>
              <span>decision outcomes</span>
            </li>
          </ul>
          <ul className="ctx-strip-chips">
            {SIGNALS.map((s) => (
              <li key={s.id}>
                <s.Icon weight="regular" aria-hidden="true" />
                {s.name}
              </li>
            ))}
            <li className="is-more">
              <ArrowsClockwise weight="regular" aria-hidden="true" />
              Re-checked mid-session
            </li>
          </ul>
        </div>
      </section>

      <p className="ctx-kicker iz-wrap">
        <ShieldCheck size={17} weight="regular" />
        Authentication proves who. Context decides whether.
      </p>

      <IzLogoMarquee />
      <IzSideNav items={ANCHORS} />

      {/* ---------------- PLAIN ANSWER ---------------- */}
      <section className="ctx-sec" id="what">
        <div className="iz-wrap">
          <IzAnswerStrip
            variant="proof"
            eyebrow="Contextual access"
            heading="What is contextual access?"
            question="A credential says who."
            emphasis="Context"
            questionTail="says whether."
            answer="Contextual access control evaluates the circumstances of a request (where it came from, when it arrived, what device it runs on, which role is asking) alongside the identity making it, and decides what to do about the combination."
            points={[
              {
                title: "Identity establishes who, and nothing else",
                body: "A valid username, a valid password and a valid second factor say a secret was known. They say nothing about whether a 3 a.m. login from an unrecognised device in a country the user has never worked from deserves the same answer as an 11 a.m. login from the office laptop.",
              },
              {
                title: "Five signals, combined into one decision",
                body: "IP and network, geolocation, time, device class and posture, and role. Conditions combine: an office IP and a managed device, or a home IP provided posture passes and step-up is cleared.",
              },
              {
                title: "It sits on top of roles, not instead of them",
                body: "Role-based access decides what a role may reach. Contextual access decides whether this particular request should be honoured at all. Conditions attach to the groups you already run, which is why policies stay manageable as headcount grows.",
              },
              {
                title: "And the decision can be re-made",
                body: "Device conditions are re-evaluated during the session. A condition that was true at login and stops being true narrows, re-verifies or ends the session, with the reason written to the log.",
              },
            ]}
            ctas={[
              { label: "Book a demo", href: "/book-a-demo/", primary: true },
              { label: "The Trust Engine", href: "/platform/trust-engine/" },
            ]}
            long={[
              "The distinction that matters is between permission and circumstance. RBAC answers a question about the org chart: this role may reach that application. It has no opinion about the request in front of it: the hour, the country, the machine, the network.",
              "That gap is where the four failures in the next section live. Every one of them authenticates correctly, and every one of them should have been answered differently.",
            ]}
            stats={[
              { n: "5", label: "context signals" },
              { n: "25", label: "device checks" },
              { n: "4", label: "decision outcomes" },
            ]}
          />
        </div>
      </section>

      {/* ---------------- WHAT IDENTITY MISSES ----------------
          Four panels, each drawing its own failure. The switch that
          used to live here made the reader click three times to see
          four things that belong side by side, and every panel came
          out of the same template — so the four failures looked like
          one failure with four captions. They are not: one is a
          window that closed, one is a journey nobody made, one is a
          credential becoming four sessions, one is three green ticks
          in front of an unmanaged device. Four pictures. */}
      <section className="ctx-sec" id="misses">
        <div className="iz-wrap">
          <div className="ctx-head">
            <span className="iz-ey">What identity alone misses</span>
            <h2 className="iz-h2">
              Four requests that pass authentication and{" "}
              <em>should not pass access</em>.
            </h2>
            <p className="iz-lead">
              Every one of these authenticates correctly. In every one, access should not be
              granted on the same terms. That is the entire job of contextual access.
            </p>
          </div>
          <ContextualMisses />
          <p className="ctx-closer">
            <a className="iz-btn iz-btn-ghost" href="#trace">
              Build a policy that catches them
            </a>
          </p>
        </div>
      </section>

      {/* ---------------- THE FIVE SIGNALS ---------------- */}
      <section className="ctx-sec" id="signals">
        <div className="iz-wrap">
          <div className="ctx-head">
            <span className="iz-ey">The signals</span>
            <h2 className="iz-h2">
              Five signals, combined into <em>one decision</em>.
            </h2>
          </div>
          <ol className="ctx-signallist">
            {SIGNALS.map((s) => (
              <li className="ctx-signal" key={s.id}>
                <div className="ctx-signalhead">
                  <s.Icon weight="light" aria-hidden="true" />
                  <h3>{s.name}</h3>
                </div>
                <div>
                  <p>{s.body}</p>
                  {s.links ? (
                    <p className="ctx-links">
                      {s.links.map((l) => (
                        <a key={l.href} href={l.href}>
                          {l.label} →
                        </a>
                      ))}
                    </p>
                  ) : null}
                </div>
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

      {/* ---------------- GEOFENCING ----------------
          The absorbed page. The anchor is load-bearing: the 301 from
          /platform/geofencing points at it. */}
      <section className="ctx-sec ctx-sec--alt" id="geofencing">
        <div className="iz-wrap">
          <div className="ctx-head">
            <span className="iz-ey">Geo-binding and geofencing</span>
            <h2 className="iz-h2">
              Two location controls, and they are <em>not the same thing</em>.
            </h2>
            <p>
              <b>Geo-binding</b> ties access to a jurisdiction: this team works from these
              countries, and nowhere else. <b>Geofencing</b> restricts access to an area you draw on
              a map, usually a radius around a site. A country list is not a fence, and a fence is
              not a jurisdiction. Most real policies use both, for different reasons.
            </p>
          </div>

          <div className="ctx-tiergrid">
            {GEO_CONTROLS.map((t) => (
              <article className="ctx-tier" key={t.name}>
                <t.Icon className="ctx-tiericon" weight="light" aria-hidden="true" />
                <p className="ctx-tierkind">{t.kind}</p>
                <h3>{t.name}</h3>
                <p>{t.body}</p>
              </article>
            ))}
          </div>

          <div className="ctx-geosplit">
            <div>
              <h3 className="ctx-subh">How they compose</h3>
              <p>Neither is a product on its own. The value is in the stack:</p>
              <ul className="ctx-combos">
                <li>
                  Bound to India <b>and</b> inside business hours
                </li>
                <li>
                  Inside the plant radius <b>and</b> on a domain-joined device
                </li>
                <li>
                  Outside the bound countries <b>but</b> a travel exception is active <b>and</b>{" "}
                  step-up is cleared
                </li>
              </ul>
              <p>
                Written on its own, either control is a blunt instrument. Written alongside time,
                device class and role, they are what let you say yes to travel and to a plant floor
                without saying yes to everything.
              </p>
            </div>

            <div>
              <h3 className="ctx-subh">What geo-IP can and cannot do</h3>
              <p>
                Both controls resolve location from the IP address, which is strong signal and not
                proof. A commercial VPN or a residential proxy can present an address inside a
                permitted country or near a site. Anyone selling either as an absolute control is
                overselling it.
              </p>
              <p>
                Which is why it never stands alone. A request that clears the geofence still has to
                satisfy device binding, posture and role conditions. A spoofed location buys an
                attacker one condition out of five, on a device we do not recognise, which fails on
                the next check.
              </p>
              <p className="ctx-links">
                <a href="/platform/device-binding/">Device binding →</a>
              </p>
            </div>

            <div>
              <h3 className="ctx-subh">Legitimate travel</h3>
              <p>
                The failure mode of every geofence is the employee who lands somewhere the policy
                has never seen and cannot work. Handled properly it never reaches the help desk: a
                time-limited exception on their group with an end date, step-up on the first request
                from the new location, and an exception that expires by itself and appears in the
                audit record.
              </p>
              <p className="ctx-pull">Relax the person, never the policy.</p>
              <p>Policies that get edited for travel do not get edited back.</p>
            </div>

            <div>
              <h3 className="ctx-subh">Data residency</h3>
              <p>
                RBI, IRDAI and SEBI expectations about where regulated data is handled are usually
                met with contractual and architectural controls. Geofencing adds the enforcement
                layer underneath them: a demonstration that access to a regulated system happens
                from the geography you told the regulator it happens from, with a log entry per
                decision.
              </p>
              <p className="ctx-note">
                It supports demonstrating a control. It does not by itself discharge a regulatory
                obligation, and nothing here should be read as saying it does.
              </p>
              <p className="ctx-links">
                <a href="/solutions/compliance/">Compliance →</a>
                <a href="/trust-center/">Trust Center →</a>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- SIGNATURE ---------------- */}
      <ContextualPolicyTrace />

      {/* ---------------- FOUR OUTCOMES ----------------
          Cards with a picture each, rather than four bordered
          paragraphs. The media shows what the outcome does to a
          session — a full app row, a challenge, a thinned app row, a
          refusal carrying its reason — so the difference between the
          four is visible before any of them is read. */}
      <section className="ctx-sec ctx-sec--alt">
        <div className="iz-wrap">
          <div className="ctx-head">
            <span className="iz-ey">Outcomes</span>
            <h2 className="iz-h2">
              Access is <em>not a switch</em>.
            </h2>
          </div>
          <div className="ctx-outgrid">
            {OUTCOMES.map((o) => (
              <FeatureCard
                key={o.id}
                variant={o.links ? "text-top-link" : "text-top"}
                title={o.name}
                desc={o.body}
                link={o.links ? { label: o.links[0].label, href: o.links[0].href } : undefined}
                media={{
                  kind: "node",
                  node:
                    o.id === "allow" ? (
                      <OutcomeMediaAllow />
                    ) : o.id === "stepup" ? (
                      <OutcomeMediaStepUp />
                    ) : o.id === "restrict" ? (
                      <OutcomeMediaRestrict />
                    ) : (
                      <OutcomeMediaDeny />
                    ),
                }}
              />
            ))}
          </div>
          <p className="ctx-closer">
            Most access products offer the first and the last. The middle two are where the real
            work happens. They let you tighten policy without generating a queue of exception
            requests.
          </p>
        </div>
      </section>

      {/* ---------------- MID-SESSION ----------------
          Timeline left, the machine right. The right half was empty
          prose before, and the section's claim is about a session that
          is already open — so the picture is the login that opened it,
          arriving as the reader reaches the section. */}
      <section className="ctx-sec" id="session">
        <div className="iz-wrap">
          <div className="ctx-head">
            <span className="iz-ey">After login</span>
            <h2 className="iz-h2">
              Context changes <em>after you let someone in</em>.
            </h2>
            <p>
              Most access control is a gate: it checks once, opens, and stops paying attention. A
              session lasts hours, and the circumstances that justified it do not hold still. Device
              checks are re-evaluated during the session. When a condition that was true at login
              stops being true, the session is narrowed, re-verified or ended, and the change is
              written to the log with the condition that triggered it.
            </p>
          </div>

          <div className="ctx-sessplit">
            <div>
              <SessionTimeline />
              <p className="ctx-closer">
                One session, four decisions. The credentials never changed.
              </p>
            </div>
            <SessionLaptop />
          </div>
        </div>
      </section>

      {/* ---------------- COMPARISON ---------------- */}
      <section className="ctx-sec ctx-sec--alt" id="compare">
        <div className="iz-wrap">
          <div className="ctx-head">
            <span className="iz-ey">Where it sits</span>
            <h2 className="iz-h2">
              Contextual access among <em>the access models</em>.
            </h2>
          </div>
          <div className="ctx-tablewrap">
            <table className="ctx-table">
              <thead>
                <tr>
                  <th scope="col">
                    <span className="ctx-sr">Property</span>
                  </th>
                  {COMPARISON.columns.map((c, i) => (
                    <th
                      scope="col"
                      key={c.short}
                      className={i === COMPARISON.columns.length - 1 ? "is-ours" : undefined}
                    >
                      {c.short}
                      <i>{c.long}</i>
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

      {/* ---------------- POLICY RECIPES ---------------- */}
      <section className="ctx-sec" id="policies">
        <div className="iz-wrap">
          <div className="ctx-head">
            <span className="iz-ey">Recipes</span>
            <h2 className="iz-h2">
              Six policies most organisations write <em>in the first month</em>.
            </h2>
          </div>
          <div className="ctx-polgrid">
            {POLICIES.map((p) => (
              <article className="ctx-pol" key={p.title}>
                <p.Icon className="ctx-policon" weight="light" aria-hidden="true" />
                <h3>{p.title}</h3>
                {/* The policy's shape, above its prose — this is what a
                    reader has to reproduce in a console, and a
                    paragraph makes them extract it themselves. */}
                <dl className="ctx-polchips">
                  {p.chips.map((c) => (
                    <div key={c.k}>
                      <dt>{c.k}</dt>
                      <dd>{c.v}</dd>
                    </div>
                  ))}
                </dl>
                <p className="ctx-polthen">{p.then}</p>
                <p>{p.body}</p>
                {p.links ? (
                  <p className="ctx-links">
                    {p.links.map((l) => (
                      <a key={l.href} href={l.href}>
                        {l.label} →
                      </a>
                    ))}
                  </p>
                ) : null}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- THE RECORD ---------------- */}
      <section className="ctx-sec ctx-sec--alt">
        <div className="iz-wrap ctx-recwrap">
          <div className="ctx-head">
            <span className="iz-ey">The record</span>
            <h2 className="iz-h2">
              Every decision, with <em>the condition that caused it</em>.
            </h2>
            <p>
              Each evaluation is logged with the identity, the request context, the policy that
              applied, the outcome, and the specific condition that produced it. DPDP full
              compliance lands 13 May 2027, and RBI, SEBI and IRDAI frameworks already expect
              demonstrable access control with an evidence trail. &ldquo;We have policies&rdquo;
              is not an answer to an auditor.
            </p>
          </div>
          <AuditLog />
          <p className="ctx-links">
            <a href="/solutions/compliance/">Compliance →</a>
            <a href="/trust-center/">Trust Center →</a>
          </p>
        </div>
      </section>

      {/* ---------------- SETTING IT UP ----------------
          The rotating dial, and the one place on this page it belongs:
          four steps in a real order, near the end, where a reader who
          has got this far has already decided they are interested. It
          pins the viewport for roughly three screens, which is why it
          is not used anywhere earlier — and why it keeps its own skip
          link. Full-bleed, so no iz-wrap around it. */}
      <div id="setup">
        <ScrollSteps
          steps={SETUP_STEPS}
          kicker="Setting it up"
          title={
            <>
              Four steps to <em>a working policy</em>.
            </>
          }
          titleStatic={
            <>
              Four steps to <em>a working policy</em>.
            </>
          }
        />
      </div>


      {/* ---------------- THREE OUTCOMES ---------------- */}
      <div id="outcomes">
        <IzOutcomes
          side="right"
          tag="What it buys you"
          title={["One request.", "Four answers", "instead of two."]}
          accentFrom={1}
          sub="The same five signals resolve every request, and the middle answers are the ones that let you tighten policy without filling a queue with exceptions."
          visual={<DecisionFlow />}
          outcomes={[
            {
              Icon: ShieldCheck,
              title: "A valid credential stops being enough",
              body: "The four failures that pass authentication (the outlived contractor account, the impossible travel, the shared login, the personal laptop) each fail a condition instead.",
            },
            {
              Icon: UsersThree,
              title: "Legitimate work stops being blocked",
              body: "Step-up and restrict mean unusual-but-plausible requests get verified or narrowed rather than refused, so tightening policy does not generate exception tickets.",
            },
            {
              Icon: Clock,
              title: "The decision survives the login",
              body: "Device conditions are re-checked while the session is open, so revocation is the next request getting a different answer rather than an event someone has to remember to trigger.",
            },
          ]}
        />
      </div>

      {/* ---------------- FAQ ---------------- */}
      <section className="ctx-sec" id="faq">
        <div className="iz-wrap">
          <ChatFaq
            items={FAQ}
            eyebrow="Contextual access FAQ"
            heading={
              <>
                Conditions, <em>answered</em>.
              </>
            }
            sub="Tap a question, or open them all and read straight through."
          />
        </div>
      </section>

      {/* Wrapped, like every other page that uses it. Rendered bare the
          rail has no gutter and its cards run to the window edge. */}
      <section className="ctx-sec ctx-sec--tight">
        <div className="iz-wrap">
          <IzRelatedRail
            variant="cards"
            label="Related"
            links={RELATED.map((r) => ({
              kind: "platform",
              title: r.label,
              href: r.href,
              desc: r.desc,
            }))}
          />
        </div>
      </section>

      <IzFinalCta
        reveal={false}
        eyebrow="Bring us the rule"
        title={
          <>
            Bring the policy you <em>cannot currently enforce</em>.
          </>
        }
        sub="Thirty minutes, against your own applications. Describe the rule you have been unable to write and we will build it in the console while you watch."
      />
      <IzFooterGrid />
    </div>
  );
}
