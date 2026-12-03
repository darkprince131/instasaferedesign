"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { ArrowUpRight } from "@phosphor-icons/react";

import { IzFooterGrid } from "@/components/home2/IzFooterGrid";
import { IzNav } from "@/components/home2/IzNav";
import { IzSideNav } from "@/components/home2/IzSideNav";
import { izFontVars } from "@/lib/iz-fonts";

import { PartnerForm } from "./PartnerForm";
import { PartnerObjections } from "./PartnerObjections";
import { DpdpRail, RegistrationSlip } from "./PartnerScenes";
import {
  ARGUMENTS,
  CLOCKS,
  ECOSYSTEM,
  PARTNER_LOGOS,
  ENABLEMENT,
  FAQ,
  JOIN_STEPS,
  PROOF_RAIL,
  SECTORS,
  TRACKS,
  TRIGGERS,
} from "./partners-data";

/* ============================================================
   /partners — promoted from the scaffold registry to a bespoke route.

   The page answers one question, because it is the only one a channel
   leader actually has: what am I selling, to whom, on what trigger, and
   what does the technical evaluation cost me? Everything here is
   written to be carried into a customer meeting, not to describe how we
   feel about partnership.

   The order is the argument. Why now (a clock they did not set) →
   which track fits how they already sell → what they get → what they
   SAY, which is the section the page exists for → the objections
   interactive → where the deals are → who already distributes this →
   how to start. A partner who reads only S5 and S6 has what they came
   for.

   Its registry record was removed from lib/site.ts when this route
   landed; leaving it would have put /partners in generateStaticParams
   AND in this static route and collided. Same arrangement as /careers
   and /book-a-demo.

   Copy provenance and the twelve unconfirmed claims that were softened
   or dropped: see partners-data.ts and docs/partners-open-items.md.
   ============================================================ */

type Theme = "dark" | "paper";

const HERO_STATS = [
  "Four partner tracks",
  "Deals registered on your name",
  "202 event log types · 7 SIEM formats",
  "Bengaluru-built, deployed on five continents",
];

/* THE RAIL'S CONTENTS. The sections had heading ids for
   aria-labelledby but no ids of their own, so there was nothing to
   link to; they gained them in the same change as this list, because
   a contents rail is the only thing that needs them. The hero and the
   closing band are not listed: one is where the reader starts and the
   other is a single sentence. */
const ANCHORS = [
  { id: "why", label: "Why now" },
  { id: "tracks", label: "Partner tracks" },
  { id: "enablement", label: "What you get" },
  { id: "arguments", label: "The arguments" },
  { id: "deals", label: "Where deals start" },
  { id: "ecosystem", label: "Who already sells it" },
  { id: "join", label: "How to join" },
  { id: "faq", label: "Questions" },
  { id: "apply", label: "Apply" },
];

export function PartnersPage() {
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

  /* The four tracks are peers a partner self-selects into, so the
     default is the one most visitors are: a reseller. */
  const [track, setTrack] = useState(TRACKS[0].id);
  const current = TRACKS.find((t) => t.id === track) ?? TRACKS[0];

  return (
    <div className={`iz ${izFontVars}`} data-theme={theme} data-system="orange">
      <IzNav theme={theme} onThemeChange={onThemeChange} />

      {/* ---------- S1 · hero ----------
          Centred copy over a full-bleed handshake. The photograph runs
          edge to edge because its sleeves are cropped to x=0 and x=max in
          the source: any narrower column ends them mid-page and they read
          as amputated rather than as arms entering the frame.

          `object-position: bottom` is load-bearing. The top of the plate
          is empty sleeve taper, so a short viewport crops there; cropping
          from the centre would cut the fingers off. */}
      <IzSideNav items={ANCHORS} />

      <section className="ptr-hero iz-railed">
        <div className="iz-wrap">
          <div className="ptr-herowrap">
            <p className="ptr-eyebrow">Partner program</p>
            <h1 className="ptr-h1">
              The access refresh is a channel cycle. <em>Take it.</em>
            </h1>
            <p className="ptr-herosub">
              Every VPN in a regulated Indian account now sits against a compliance calendar that
              ends 13 May 2027. Four partner tracks, registered deals protected on your name, and a
              product whose demo finishes the technical evaluation in the first call.
            </p>
            <div className="ptr-herocta">
              <a className="ptr-btn is-primary" href="#apply">
                Apply to partner
              </a>
              <a data-cta="partners_page" className="ptr-btn" href="/book-a-demo/">
                See the demo you would run
              </a>
            </div>
            <ul className="ptr-stats">
              {HERO_STATS.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Decorative: the headline above carries the meaning, so the
            photograph is alt="" rather than narrating a handshake. */}
        <div className="ptr-heroshake">
          <img
            src="/partners/handshake-1774.webp"
            srcSet="/partners/handshake-800.webp 800w, /partners/handshake-1200.webp 1200w, /partners/handshake-1774.webp 1774w"
            sizes="100vw"
            width={1774}
            height={662}
            alt=""
            decoding="async"
            fetchPriority="high"
          />
        </div>
      </section>

      {/* ---------- S2 · why now ---------- */}
      <section className="ptr-clocks iz-railed" id="why" aria-labelledby="ptr-clocks-title">
        <div className="iz-wrap">
          <p className="ptr-eyebrow">Why now</p>
          <h2 id="ptr-clocks-title" className="ptr-h2">
            Three clocks are running at once.
          </h2>
          <p className="ptr-lede">
            This is not a market-growth argument. Three specific pressures are landing on Indian
            enterprises inside the same eighteen months, and all three route budget through the
            channel.
          </p>
          <div className="ptr-clockgrid">
            {CLOCKS.map((c) => (
              <article className="ptr-clock" key={c.title}>
                <c.Icon className="ptr-clockicon" weight="light" aria-hidden="true" />
                <h3 className="ptr-clockh">{c.title}</h3>
                <p className="ptr-clockbody">{c.body}</p>
                <p className="ptr-clockstrip">{c.strip}</p>
              </article>
            ))}
          </div>

          <DpdpRail />
        </div>
      </section>

      {/* ---------- S3 · the four tracks ---------- */}
      <section className="ptr-tracks iz-railed" id="tracks" aria-labelledby="ptr-tracks-title">
        <div className="iz-wrap">
          <p className="ptr-eyebrow">The tracks</p>
          <h2 id="ptr-tracks-title" className="ptr-h2">
            Four ways to build on this. Pick the one that matches how you already sell.
          </h2>
          <p className="ptr-lede">
            We do not run a single program with tiers bolted on. The tracks are separate because a
            distributor&apos;s economics and an MSSP&apos;s economics have nothing in common.
          </p>

          <div className="ptr-trackswitch">
            <div className="ptr-tracktabs" role="tablist" aria-label="Partner tracks">
              {TRACKS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  id={`ptr-track-${t.id}`}
                  aria-selected={t.id === track}
                  aria-controls="ptr-trackpanel"
                  tabIndex={t.id === track ? 0 : -1}
                  className={`ptr-tracktab${t.id === track ? " is-on" : ""}`}
                  onClick={() => setTrack(t.id)}
                >
                  <t.Icon weight="light" aria-hidden="true" />
                  {t.name}
                </button>
              ))}
            </div>

            <div
              className="ptr-trackpanel"
              id="ptr-trackpanel"
              role="tabpanel"
              aria-labelledby={`ptr-track-${current.id}`}
            >
              <p className="ptr-trackhead">
                <current.Icon weight="light" aria-hidden="true" />
                {current.name}
              </p>
              <p className="ptr-trackwho">
                <span>For</span>
                {current.who}
              </p>
              <ul className="ptr-trackgets">
                {current.gets.map((g) => (
                  <li key={g}>{g}</li>
                ))}
              </ul>
              <p className="ptr-trackowns">
                <span>You own</span>
                {current.owns}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- S4 · enablement ---------- */}
      <section className="ptr-enable iz-railed" id="enablement" aria-labelledby="ptr-enable-title">
        <div className="iz-wrap">
          <p className="ptr-eyebrow">Enablement</p>
          <h2 id="ptr-enable-title" className="ptr-h2">
            What you get, in the order you will need it.
          </h2>
          <ul className="ptr-enablegrid">
            {ENABLEMENT.map((e) => (
              <li className="ptr-enablecell" key={e.title}>
                <e.Icon className="ptr-enableicon" weight="light" aria-hidden="true" />
                <h3 className="ptr-enableh">{e.title}</h3>
                <p>{e.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- S5 · what you carry into the room ---------- */}
      <section className="ptr-args iz-railed" id="arguments" aria-labelledby="ptr-args-title">
        <div className="iz-wrap">
          <p className="ptr-eyebrow">What you carry into the room</p>
          <h2 id="ptr-args-title" className="ptr-h2">
            Four arguments that survive a technical evaluation.
          </h2>
          <div className="ptr-arggrid">
            {ARGUMENTS.map((a) => (
              <article className="ptr-arg" key={a.title}>
                <a.Icon className="ptr-argicon" weight="light" aria-hidden="true" />
                <h3 className="ptr-argh">{a.title}</h3>
                <p className="ptr-argbody">{a.body}</p>
                <a className="ptr-arglink" href={a.href}>
                  {a.linkLabel}
                  <ArrowUpRight weight="bold" aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>
          <ul className="ptr-proof">
            {PROOF_RAIL.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- S6 · signature interactive ---------- */}
      <PartnerObjections />

      {/* ---------- S7 · where the deals are ---------- */}
      <section className="ptr-deals iz-railed" id="deals" aria-labelledby="ptr-deals-title">
        <div className="iz-wrap">
          <p className="ptr-eyebrow">Where the deals are</p>
          <h2 id="ptr-deals-title" className="ptr-h2">
            Five sectors, six trigger events.
          </h2>
          <p className="ptr-lede">
            Access budget does not move on a schedule. It moves on an event. These are the ones
            worth setting an alert for.
          </p>
          <div className="ptr-dealsplit">
            <ul className="ptr-sectors">
              {SECTORS.map((s) => (
                <li key={s.name}>
                  <s.Icon weight="light" aria-hidden="true" />
                  <span className="ptr-sectortext">
                    <strong>{s.name}</strong>
                    <span>{s.note}</span>
                  </span>
                </li>
              ))}
            </ul>
            <ul className="ptr-triggers">
              {TRIGGERS.map((t) => (
                <li key={t.text}>
                  <t.Icon weight="light" aria-hidden="true" />
                  {t.text}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ---------- S8 · ecosystem ---------- */}
      <section className="ptr-eco iz-railed" id="ecosystem" aria-labelledby="ptr-eco-title">
        <div className="iz-wrap">
          <p className="ptr-eyebrow">On record</p>
          <h2 id="ptr-eco-title" className="ptr-h2">
            Already distributing this.
          </h2>
          <h3 className="ptr-ecoh">Distribution and channel</h3>
          {/* THE WALL. Every tile is the partner's own link, so every tile
              is focusable; the mark's alt is the accessible name. The two
              numbers that matter — the mark's displayed height and the
              columns it spans — come from the data table, which explains
              the sizing law and why the ORDER of that table cannot be
              changed casually. */}
          <ul className="ptr-logowall">
            {PARTNER_LOGOS.map((partner) => (
              <li
                key={partner.name}
                style={
                  {
                    "--ptr-span": partner.span,
                    "--ptr-mh": partner.mh,
                    "--ptr-rc": partner.rc,
                    "--ptr-ach": partner.ach,
                  } as CSSProperties
                }
              >
                <a
                  className="ptr-logotile"
                  href={partner.href}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  <span
                    className={
                      partner.logo ? "ptr-logoplate" : "ptr-logoplate is-word"
                    }
                  >
                    {partner.logo ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        className="ptr-logomark"
                        src={`/logos/partners/${partner.logo}.webp`}
                        srcSet={`/logos/partners/${partner.logo}-80.webp ${Math.round(
                          partner.w / 2,
                        )}w, /logos/partners/${partner.logo}.webp ${partner.w}w`}
                        sizes={`${Math.ceil((partner.mh / partner.ach) * (partner.w / partner.h))}px`}
                        alt={partner.name}
                        width={partner.w}
                        height={partner.h}
                        loading="lazy"
                        decoding="async"
                      />
                    ) : (
                      <span className="ptr-logoword">
                        Texonic
                        <br />
                        Instruments
                      </span>
                    )}
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <div className="ptr-ecocloud">
            <h3 className="ptr-ecoh">Cloud platforms</h3>
            <ul className="ptr-ecolist">
              {ECOSYSTEM.cloud.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
            <p className="ptr-econote">
              One policy across on-premise and cloud.{" "}
              <a href="/integrations/">See the integrations</a>
            </p>
          </div>
        </div>
      </section>

      {/* ---------- S9 · how to join ---------- */}
      <section className="ptr-join iz-railed" id="join" aria-labelledby="ptr-join-title">
        <div className="iz-wrap">
          <p className="ptr-eyebrow">How to join</p>
          <h2 id="ptr-join-title" className="ptr-h2">
            Four steps. No committee.
          </h2>
          {/* A real sequence, so it is numbered — unlike every set on
              this page (docs/no-index-numbers-rule.md). */}
          <ol className="ptr-joinsteps">
            {JOIN_STEPS.map((s, i) => (
              <li key={s.title}>
                <span className="ptr-joinn" aria-hidden="true">
                  {i + 1}
                </span>
                <h3 className="ptr-joinh">{s.title}</h3>
                <p>{s.body}</p>
              </li>
            ))}
          </ol>

          {/* The slip used to sit in the hero. It reads better here: it is
              what step four produces, not an illustration of the pitch. */}
          <div className="ptr-joinslip">
            <RegistrationSlip />
          </div>
        </div>
      </section>

      {/* ---------- S10 · FAQ ---------- */}
      <section className="ptr-faq iz-railed" id="faq" aria-labelledby="ptr-faq-title">
        <div className="iz-wrap">
          <p className="ptr-eyebrow">Partner FAQ</p>
          <h2 id="ptr-faq-title" className="ptr-h2">
            The questions partners actually ask.
          </h2>
          <div className="ptr-faqgrid">
            {FAQ.map((f) => (
              <article className="ptr-faqcell" key={f.q}>
                <h3 className="ptr-faqq">{f.q}</h3>
                <p className="ptr-faqa">{f.a}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- S11 · apply ----------
          The form sits on the page rather than behind a navigation.
          It had its own route for a day; a partner convinced by the
          objection handler is convinced NOW, and spending that on a
          page load was the wrong trade. */}
      <section className="ptr-apply iz-railed" id="apply" aria-labelledby="ptr-apply-title">
        <div className="iz-wrap ptra-split">
          <div className="ptr-applycopy">
            <p className="ptr-eyebrow">Apply</p>
            <h2 id="ptr-apply-title" className="ptr-h2">
              Tell us what you sell, and to whom.
            </h2>
            <p className="ptr-lede">
              Four fields beyond your details. We read it, and if your customer base fits we
              book thirty minutes to say so. If it does not fit, we say that too, instead of
              enrolling you into a portal you will never open.
            </p>

            {/* NOT the join steps — those are two sections up. These are
                the mechanics of the next hour, which is what someone
                with a cursor in the first field is actually weighing. */}
            <ul className="ptr-applyfacts">
              <li>A person reads this, not a scoring rule.</li>
              <li>You hear back either way, including a no.</li>
              <li>Nothing is auto-enrolled. No portal login until we have spoken.</li>
              <li>Applying costs you a form. It does not cost you a pipeline review.</li>
            </ul>
          </div>

          <PartnerForm />
        </div>
      </section>

      {/* ---------- S12 · closing ---------- */}
      <section className="ptr-close iz-railed">
        <div className="iz-wrap ptr-closewrap">
          <h2 className="ptr-closeh">Bring us a deal you think we cannot win.</h2>
          <p className="ptr-closesub">
            That is a better first conversation than a program overview. Tell us the account and the
            objection, and we will show you the demo we would run.
          </p>
          <div className="ptr-herocta">
            <a className="ptr-btn is-primary" href="#apply">
              Apply to partner
            </a>
            <a data-cta="partners_page_final" className="ptr-btn" href="/book-a-demo/">
              Book a demo
            </a>
          </div>
        </div>
      </section>

      <IzFooterGrid />
    </div>
  );
}
