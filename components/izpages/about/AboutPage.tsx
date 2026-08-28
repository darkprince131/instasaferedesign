"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Briefcase,
  Buildings,
  Certificate,
  Compass,
  GlobeHemisphereEast,
  Newspaper,
  Target,
  UsersThree,
} from "@phosphor-icons/react";

import { IzFinalCta } from "@/components/home2/IzFinalCta";
import { IzFooterGrid } from "@/components/home2/IzFooterGrid";
import { IzLogoMarquee } from "@/components/home2/IzLogoMarquee";
import { IzNav } from "@/components/home2/IzNav";
import { IzSideNav } from "@/components/home2/IzSideNav";
import { IzTrustBar } from "@/components/home2/IzTrustBar";
import { Magnetic } from "@/components/v2/Magnetic";
import { PRESS } from "@/lib/newsroom";
import { izFontVars } from "@/lib/iz-fonts";

import { AboutImage } from "./AboutImage";
import { AboutGlobeStill } from "./AboutGlobeStill";

/* ============================================================
   /about-us — SEO-locked live URL, promoted out of the [...slug]
   scaffold registry into a bespoke route (its lib/site.ts PageDef was
   removed in the same change; leaving it there would put the path in
   the catch-all's generateStaticParams and collide at export).

   COPY comes from docs/content/about-preview.html and is treated as
   finished. Two deliberate departures, both flagged where they occur:

     · the html's S1/S2/S3 section labels are preview scaffolding, not
       editorial — dropped (and the site has a standing no-index-number
       rule anyway);
     · the endpoint/Fortune-2000 counts in the html's stat strip and
       story are NOT printed. The site's standing rule is that we never
       publish device counts or customer counts; "150+ enterprises" was
       explicitly approved and is kept verbatim. Search this file for
       "VANITY" to restore them.

   LAYOUT is this page's own — the preview is a plain document. The
   chassis is the site's: IzNav, a railed hero, IzSideNav anchors,
   IzFinalCta and IzFooterGrid.
   ============================================================ */

/* ---------- the globe -------------------------------------------
   next/dynamic with ssr:false keeps three, fiber and drei out of the
   server render AND out of the initial client bundle — the chunk is
   only fetched when `GlobeSlot` decides to mount it, which is when
   the cities section is within a viewport of the fold. The drawn
   still holds the space until then, so nothing reflows and the hero
   never waits on WebGL. */
const AboutGlobe = dynamic(() => import("./AboutGlobe"), {
  ssr: false,
  loading: () => (
    <div className="ab-globe-canvas">
      <div className="ab-globe-under">
        <AboutGlobeStill label={false} />
      </div>
    </div>
  ),
});

const ANCHORS = [
  { id: "people", label: "Four contexts", icon: UsersThree },
  { id: "story", label: "The story", icon: Compass },
  { id: "platform", label: "One platform", icon: Buildings },
  { id: "purpose", label: "Mission & vision", icon: Target },
  { id: "values", label: "Values", icon: Certificate },
  { id: "where", label: "Where we are", icon: GlobeHemisphereEast },
  { id: "recognition", label: "Recognition", icon: Certificate },
  { id: "news", label: "In the news", icon: Newspaper },
  { id: "careers", label: "Careers", icon: Briefcase },
];

/* ---------- S1 · the numbers under the hero ----------
   VANITY: the preview also printed "500,000+ ENDPOINTS". Device counts
   are on the site's never-publish list, so the fourth cell states a
   platform capability instead — which is checkable, and is the claim
   the platform section goes on to make. */
const FACTS = [
  { n: "2012", k: "Founded" },
  { n: "150+", k: "Enterprises" },
  { n: "5", k: "Continents" },
  { n: "8", k: "Ways in" },
];

/* ---------- S2 · four people, four contexts ----------
   The portraits are the site's own cast (components/home2/izUsers.tsx),
   so the person answering the auditor here is the same person doing it
   in the console screenshots. The preview writes the first name as
   "Arun"; the cast — and the photograph — is Arjun M. */
const PEOPLE = [
  {
    photo: "/people/arjun-m-640.webp",
    name: "Arjun M",
    role: "The administrator",
    body: "Runs the console. Writes one policy that follows all three of the others around.",
  },
  {
    photo: "/people/sophia-s-640.webp",
    name: "Sophia S",
    role: "The security lead",
    body: "Answers to the auditor. Gets every access decision logged with the reason it was made.",
  },
  {
    photo: "/people/neha-v-640.webp",
    name: "Neha V",
    role: "The hybrid engineer",
    body: "Office laptop on Monday, home network on Tuesday. Same access depth — the device passes posture either way.",
  },
  {
    photo: "/people/alen-joseph-640.webp",
    name: "Alen Joseph",
    role: "The contractor",
    body: "Time-boxed, application-scoped, expires with the engagement. Never sees the network — only his three apps.",
  },
];

/* ---------- S3 · the record, as dates ---------- */
const TIMELINE = [
  { y: "2012", t: "Founded in Bengaluru" },
  { y: "2018", t: "Gartner ZTNA representative vendor" },
  { y: "2020", t: "DSCI + Gartner remote-work recognition" },
  { y: "Now", t: "Delivered on five continents, with partners" },
];

/* ---------- S4 · one platform, eight ways in ----------
   Module names and one-liners are the preview's rotation copy; the
   hrefs are the live routes each module already owns. */
const MODULES = [
  { k: "ZTNA", d: "Network access rebuilt on verify-then-connect.", href: "/zero-trust-network-access" },
  { k: "ZTAA", d: "Application access without network access.", href: "/zero-trust-application-access" },
  { k: "IAM", d: "One identity source of truth for every request.", href: "/platform/iam" },
  { k: "SSO", d: "Every application behind one front door.", href: "/zero-trust-features/single-sign-on" },
  { k: "MFA", d: "Six methods, applied where risk demands it.", href: "/multifactor-authentication" },
  { k: "Posture", d: "25 named device checks, re-run mid-session.", href: "/zero-trust-features/device-posture-check" },
  { k: "Sessions", d: "Privileged sessions recorded, not remembered.", href: "/platform/endpoint-controls" },
  { k: "Database", d: "Query-level access to the crown jewels.", href: "/solutions/database-access" },
];

/* ---------- S6 · values ---------- */
const VALUES = [
  {
    h: "Transparency",
    p: "We publish the numbers competitors keep vague — 25 device checks, 202 event log types, all named, all public. Pricing conversations start with a real number. When something breaks, the status page says so.",
    proof: "25 checks · 202 event types",
  },
  {
    h: "Continuous improvement",
    p: "The platform ships on a cadence, not an annual release. The 2012 architecture has been rebuilt under customers' feet more than once — without them having to migrate.",
    proof: "Rebuilt without a migration",
  },
  {
    h: "Commitment to results",
    p: "Recognition we cite is dated and sourced. Case studies name outcomes, not sentiments. If a deployment isn't working, our team is in the ticket queue — support is not a separate company.",
    proof: "Support is not outsourced",
  },
];

/* ---------- S7 · cities ----------
   FOUR cities (user, mid-build). Bengaluru, Mumbai and Delhi keep the
   preview's lines verbatim; Bhubaneswar is the confirmed second office
   and is ordered second for that reason, ahead of the two regional
   presences.

   Now that the photographs exist these are picture cards on a 2x2
   rather than a thumbnail list — four golden-hour city frames are the
   most visual thing on the page after the globe, and a 108px thumbnail
   threw that away. All four files are 3:2, which is the tile's ratio,
   so `cover` crops nothing and every composition's orange anchor
   survives. */
const CITY_CARDS = [
  {
    name: "Bengaluru",
    tag: "HQ",
    body: "Where the product is built, supported and run.",
    img: "/about/city-bengaluru.webp",
    shot: "BENGALURU",
    alt: "Vidhana Soudha in Bengaluru at golden hour, an auto-rickshaw on the road in front of it",
    focal: "50% 60%",
  },
  {
    name: "Bhubaneswar",
    tag: "Second office",
    body: "Eastern region presence.",
    img: "/about/city-bhubaneswar.webp",
    shot: "BHUBANESWAR",
    alt: "Lingaraja Temple in Bhubaneswar at golden hour, marigold garlands in the foreground",
    focal: "35% 60%",
  },
  {
    name: "Mumbai",
    tag: null,
    body: "Western region presence.",
    img: "/about/city-mumbai.webp",
    shot: "MUMBAI",
    alt: "The Gateway of India in Mumbai, a fishing boat moored in front of it",
    focal: "35% 60%",
  },
  {
    name: "Delhi",
    tag: null,
    body: "Northern region presence.",
    img: "/about/city-delhi.webp",
    shot: "DELHI",
    alt: "India Gate in Delhi at dawn, a marigold stall in the foreground",
    focal: "35% 60%",
  },
];

/** Leadership is off the page until real founder data lands — see the
 *  withheld section below. One flag drives both the section and its
 *  side-nav anchor so the two can never disagree. */
const SHOW_FOUNDERS = false;

/* ---------- S8 · founders ------------------------------------------
   ⚠ PLACEHOLDER DATA — DO NOT SHIP AS IS ⚠
   Only the CEO is confirmed. The other two founder rows are typed
   placeholders so the three-up layout is real and reviewable; their
   names and titles must be replaced with the supplied ones before this
   page goes live. Nothing here invents a name: the placeholder rows
   say so on their face, in the card.

   Portraits land at /public/about/founder-{1,2,3}.webp (4:5, dark
   duotone with an orange keyline). Until then AboutImage draws the
   monogram frame. */
const FOUNDERS = [
  {
    name: "Sandip Kumar Panda",
    initials: "SP",
    role: "Chief Executive Officer",
    body: "Leading InstaSafe since the premise was unfashionable. Bio line to be supplied with the photograph — one sentence on the founding thesis, one on what he's accountable for now.",
    img: "/about/founder-1.webp",
    placeholder: false,
  },
  {
    name: "Founder name — to be supplied",
    initials: "??",
    role: "Chief Technology Officer",
    body: "Co-founder profile pending. Name, title and bio to be confirmed before publication.",
    img: "/about/founder-2.webp",
    placeholder: true,
  },
  {
    name: "Founder name — to be supplied",
    initials: "??",
    role: "Chief Operating Officer",
    body: "Co-founder profile pending. Name, title and bio to be confirmed before publication.",
    img: "/about/founder-3.webp",
    placeholder: true,
  },
];

/* ---------- S9 · recognition, as a dated ledger ----------
   A ledger rather than a logo wall, because the claim this page makes
   about recognition is that it carries a DATE. `mark` points into
   /public/logos/recognition; the two rows without artwork are a
   certification and a standard, which have no mark to show. */
const LEDGER = [
  { when: "2018", body: "Gartner — representative vendor, Zero Trust Network Access", mark: "gartner.svg", h: 20 },
  /* dsci.png was 192x223 with the badge occupying only 101x178 of it —
     a height cap was sizing 24% of dead white on each side, so at h44
     the actual ink stood 35px tall and read as a smudge. The asset is
     cropped to its ink now, and 52 area-matches the Gartner wordmark
     beside it (4.40:1 at h20). */
  { when: "2020", body: "DSCI + Gartner — recommended for securing remote workforces", mark: "dsci.png", h: 52 },
  { when: "Now", body: "ISO 27001 certified · SOC 2 compliant — current certificates in the Trust Center", mark: null, h: 0 },
  { when: "Arch", body: "Built to NIST SP 800-207, the Zero Trust architecture standard", mark: null, h: 0 },
];

/* the remaining award artwork, shown once as a strip under the ledger */
const MARKS = [
  { file: "deloitte-fast50.png", label: "Deloitte Technology Fast 50", h: 46 },
  { file: "high-performer.webp", label: "G2 High Performer", h: 48 },
  { file: "momentum-leader.webp", label: "G2 Momentum Leader", h: 48 },
  { file: "users-love-us.webp", label: "G2 Users Love Us", h: 50 },
];

/* ---------- S11 · newsroom ----------
   Three real items out of lib/newsroom.ts rather than three invented
   ones, picked to be one of each shape the corpus has: an award, a
   company announcement, and InstaSafe quoted in someone else's story.
   The corpus carries no dates, so no card shows one. */
const NEWS_IDS = [
  "theprint-dsci-security-product-of-the-year",
  "outlookindia-middle-east-europe-expansion",
  "financialexpress-zero-trust-name-of-game",
];
const NEWS = NEWS_IDS.map((id) => PRESS.find((p) => p.id === id)).filter((p): p is (typeof PRESS)[number] => Boolean(p));

type Theme = "dark" | "paper";

/* ============================================================
   GlobeSlot — the lazy gate.

   The canvas is not mounted until the section is one viewport away,
   and never on a phone: a rotating WebGL sphere on a 390px screen
   costs a GPU and buys a shape the drawn still already gives. Both
   decisions live here so AboutGlobe itself stays a dumb renderer.
   ============================================================ */
function GlobeSlot({ theme }: { theme: Theme }) {
  const ref = useRef<HTMLDivElement>(null);
  const [mount, setMount] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(max-width: 720px)").matches) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setMount(true);
          io.disconnect();
        }
      },
      { rootMargin: "100% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div className="ab-globe" ref={ref}>
      {mount ? (
        <AboutGlobe theme={theme} />
      ) : (
        <div className="ab-globe-canvas">
          <div className="ab-globe-under">
            <AboutGlobeStill label={false} />
          </div>
        </div>
      )}
      {/* The legend, not a caption. Three tiers, named — a lit dot on a
          dark ball explains nothing on its own, and the globe now
          carries four Indian offices, not one. */}
      <ul className="ab-globe-key">
        <li>
          <span className="ab-dotkey ab-dotkey--hq" aria-hidden="true" />
          <span>
            <b>Bengaluru</b> <i>Headquarters</i>
          </span>
        </li>
        <li>
          <span className="ab-dotkey ab-dotkey--office" aria-hidden="true" />
          <span>
            <b>Bhubaneswar · Mumbai · Delhi</b> <i>InstaSafe offices</i>
          </span>
        </li>
        <li>
          <span className="ab-dotkey ab-dotkey--partner" aria-hidden="true" />
          <span>
            <b>London · New York · São Paulo · Lagos · Dubai · Manila · Sydney</b>{" "}
            <i>Partner-delivered regions</i>
          </span>
        </li>
      </ul>
    </div>
  );
}

export function AboutPage() {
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

      {/* ==================== HERO ==================== */}
      <header className="ab-hero iz-railed">
        {/* The headline is two full sentences — a billboard-scale H1
            wraps it to six lines and eats the fold. It runs the full
            column instead, at section-head scale, and the premise line
            and the photograph share the row beneath it. */}
        <div className="iz-wrap ab-hero-in">
          <span className="iz-ey">About InstaSafe</span>
          <h1 className="ab-hero-h">
            Zero Trust before it was a buzzword. <em>Honest numbers</em> before it was a strategy.
          </h1>

          <div className="ab-hero-row">
            <div className="ab-hero-copy">
              <p className="iz-lead">
                Founded in Bengaluru in 2012 on a premise the industry took another decade to accept: the perimeter was
                already dead. We&apos;ve been building what replaced it ever since — and publishing the real numbers as
                we go.
              </p>
              <div className="ab-hero-cta">
                <Magnetic>
                  <a href="/careers" className="iz-btn iz-btn-pri">
                    Join us
                  </a>
                </Magnetic>
                <a href="/why-instasafe-zero-trust" className="iz-btn iz-btn-ghost">
                  Why InstaSafe
                </a>
              </div>
            </div>

            <div className="ab-hero-visual">
              <AboutImage
                src="/about/hero-scene.webp"
                alt="Two InstaSafe colleagues working through something together at a laptop in the Bengaluru office"
                label="HQ DESK SCENE"
                ratio="3 / 2"
                eager
                wide
                sizes="(max-width: 900px) 92vw, 52vw"
              />
            </div>
          </div>
        </div>

        <div className="iz-wrap">
          <ul className="ab-facts">
            {FACTS.map((f) => (
              <li key={f.k}>
                <b>{f.n}</b>
                <span>{f.k}</span>
              </li>
            ))}
          </ul>
        </div>
      </header>

      <IzSideNav items={ANCHORS} />

      {/* ==================== FOUR CONTEXTS ==================== */}
      <section className="ab-sec ab-sec--tint iz-railed" id="people">
        <div className="iz-wrap">
          <div className="ab-head">
            <span className="iz-ey">Secure across users</span>
            <h2 className="iz-h2">
              Four people. Four contexts. <em>One decision engine.</em>
            </h2>
            <p className="iz-lead">
              Everything we build exists so that these four can work from wherever they are — with access decided by
              policy, not by which network they happen to be on.
            </p>
          </div>

          <ul className="ab-people">
            {PEOPLE.map((p) => (
              <li key={p.name} className="ab-person">
                <span className="ab-person-frame">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.photo} alt="" loading="lazy" decoding="async" />
                  <span className="iz-cross iz-cross--tl" aria-hidden="true" />
                  <span className="iz-cross iz-cross--br" aria-hidden="true" />
                </span>
                <b className="ab-person-name">{p.name}</b>
                <span className="ab-person-role">{p.role}</span>
                <p>{p.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ==================== THE STORY ==================== */}
      <section className="ab-sec iz-railed" id="story">
        <div className="iz-wrap ab-story">
          <div className="ab-story-copy">
            <span className="iz-ey">The story</span>
            <h2 className="iz-h2">
              Built on a premise the industry <em>caught up to.</em>
            </h2>
            <p>
              InstaSafe was founded in 2012 on an unfashionable idea: trust based on network location was already a
              liability. We built software-defined access — verify the person, verify the device, connect them to exactly
              what they need and nothing else — before Gartner had settled on a name for it.
            </p>
            <p>
              The name arrived: Zero Trust. The recognition followed — Gartner listed InstaSafe as a representative Zero
              Trust Access vendor in 2018, and DSCI and Gartner recommended us for remote workforce security when 2020
              made remote work everyone&apos;s problem overnight.{" "}
              {/* VANITY: the preview closed this sentence with an endpoint count and a
                  Fortune-2000 count. Both are on the never-publish list; the approved
                  enterprise figure stays. */}
              The customers compounded: 150+ enterprises, on five continents, in the most regulated industries India
              has.
            </p>
            <p>
              The premise hasn&apos;t changed, and neither has the temperament: publish the real numbers, stay out of the
              customer&apos;s data path, and make enterprise-grade security something a lean team can actually run.
              Simple, scalable, honest — in that order, and non-negotiable.
            </p>
          </div>

          {/* The record, as an object rather than four floating lines —
              a bordered ledger with the year at display scale, so the
              dates are the thing the eye lands on. */}
          <aside className="ab-timewrap">
            <span className="ab-timewrap-k">The record</span>
            <ol className="ab-time">
              {TIMELINE.map((t, i) => (
                <li key={t.y} className={i === TIMELINE.length - 1 ? "is-last" : undefined}>
                  <span className="ab-time-mark" aria-hidden="true">
                    <i />
                  </span>
                  <span className="ab-time-y">{t.y}</span>
                  <span className="ab-time-t">{t.t}</span>
                </li>
              ))}
            </ol>
          </aside>
        </div>
      </section>

      {/* ==================== ONE PLATFORM ==================== */}
      <section className="ab-sec ab-sec--tint iz-railed" id="platform">
        <div className="iz-wrap">
          <div className="ab-head">
            <span className="iz-ey">The platform</span>
            <h2 className="iz-h2">
              One platform. <em>Eight ways in.</em>
            </h2>
            <p className="iz-lead">
              Every module runs on the same policy engine and shows up in the same console. One line item, one renewal,
              one place to look when the auditor calls.
            </p>
          </div>

          <ul className="ab-mods">
            {MODULES.map((m) => (
              <li key={m.k}>
                <a href={m.href}>
                  <b>{m.k}</b>
                  <span>{m.d}</span>
                  <ArrowUpRight weight="bold" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ==================== MISSION & VISION ==================== */}
      <section className="ab-sec iz-railed" id="purpose">
        <div className="iz-wrap ab-mv">
          <article className="ab-mv-card">
            <span className="ab-mv-k">Mission</span>
            <h3>Make serious security simple enough to actually run.</h3>
            <p>
              Cybersecurity keeps failing at the same place: not in the cryptography, but in the operating of it. Tools
              too complex to configure correctly protect no one. Our mission is access security that a lean IT team
              deploys in days, understands completely, and can defend in front of an auditor — without a services army.
            </p>
          </article>
          <article className="ab-mv-card is-accent">
            <span className="ab-mv-k">Vision</span>
            <h3>An internet where trust is earned per request.</h3>
            <p>
              Safe, connected and open — with the abuse of standing trust engineered out. Every request verified against
              identity, device and context; nothing trusted because of where it sits on a network. We want that to be the
              default state of enterprise access, not the aspiration.
            </p>
          </article>
        </div>
      </section>

      {/* ==================== VALUES ==================== */}
      <section className="ab-sec ab-sec--tint iz-railed" id="values">
        <div className="iz-wrap">
          <div className="ab-head">
            <span className="iz-ey">Values</span>
            <h2 className="iz-h2">
              Values with <em>proof attached.</em>
            </h2>
          </div>
          <ul className="ab-values">
            {VALUES.map((v) => (
              <li key={v.h}>
                <h3>{v.h}</h3>
                <p>{v.p}</p>
                <span className="ab-proof">{v.proof}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ==================== WHERE WE ARE + GLOBE ==================== */}
      <section className="ab-sec iz-railed" id="where">
        <div className="iz-wrap ab-where">
          <div className="ab-where-copy">
            <span className="iz-ey">Where we are</span>
            <h2 className="iz-h2">
              Built in Bengaluru. <em>Present where you are.</em>
            </h2>

            <ul className="ab-cities">
              {CITY_CARDS.map((c) => (
                <li key={c.name}>
                  <AboutImage
                    src={c.img}
                    alt={c.alt}
                    label={c.shot}
                    ratio="3 / 2"
                    className="ab-city-img"
                    wide
                    sizes="(max-width: 640px) 92vw, (max-width: 1080px) 46vw, 28vw"
                    focal={c.focal}
                  />
                  <span className="ab-city-body">
                    <b>
                      {c.name}
                      {c.tag ? <i>{c.tag}</i> : null}
                    </b>
                    <span>{c.body}</span>
                  </span>
                </li>
              ))}
            </ul>

            <div className="ab-partner">
              <span className="ab-partner-k">Partner coverage · 5 continents</span>
              <p>
                Where we aren&apos;t, our partners are. Deployments on five continents are delivered and supported
                through a distribution network that includes Ingram Micro globally — so an InstaSafe rollout in Lagos,
                Manila or São Paulo comes with local hands, local hours and local paper.
              </p>
              <a className="ab-link" href="/partners">
                Meet the partner network <ArrowUpRight weight="bold" aria-hidden="true" />
              </a>
            </div>
          </div>

          <GlobeSlot theme={theme} />
        </div>
      </section>

      {/* ==================== FOUNDERS ====================
          WITHHELD FROM PUBLICATION (2026-08-27, user's call). Two of
          the three cards are placeholder data and Sandip's bio line is
          still a note to himself; publishing "Founder name — to be
          supplied" on a public About page is worse than having no
          leadership section at all.

          To restore: fill in real names, roles, bios and the three 4:5
          portraits at /public/about/founder-{1,2,3}.webp, drop the
          `placeholder` flags in FOUNDERS, and set SHOW_FOUNDERS true.
          The anchor is filtered out of the side nav by the same flag,
          so nothing else needs touching. */}
      {SHOW_FOUNDERS ? (
      <section className="ab-sec ab-sec--tint iz-railed" id="founders">
        <div className="iz-wrap">
          <div className="ab-head">
            <span className="iz-ey">Leadership</span>
            <h2 className="iz-h2">
              The people <em>accountable for it.</em>
            </h2>
          </div>

          <ul className="ab-founders">
            {FOUNDERS.map((f) => (
              <li key={f.role} className={f.placeholder ? "is-pending" : undefined}>
                <AboutImage src={f.img} alt={f.placeholder ? "" : f.name} label="FOUNDER PORTRAIT" ratio="4 / 5" initials={f.initials} />
                <b>{f.name}</b>
                <span className="ab-founder-role">{f.role}</span>
                {/* after the role, not before the name — otherwise the
                    two pending cards' names sit a row lower than the
                    confirmed one and the three stop lining up */}
                {f.placeholder ? <span className="ab-pending-chip">Awaiting name</span> : null}
                <p>{f.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      ) : null}

      {/* ==================== RECOGNITION ==================== */}
      <section className="ab-sec iz-railed" id="recognition">
        <div className="iz-wrap">
          <div className="ab-head">
            <span className="iz-ey">Recognition</span>
            <h2 className="iz-h2">
              Recognition we can <em>put a date on.</em>
            </h2>
          </div>

          <ol className="ab-ledger">
            {LEDGER.map((r) => (
              <li key={r.when}>
                <span className="ab-ledger-w">{r.when}</span>
                <span className="ab-ledger-b">{r.body}</span>
                <span className="ab-ledger-m">
                  {r.mark ? (
                    <span className="ab-mark-plate">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      {/* HEIGHT, NOT MAX-HEIGHT. gartner.svg carries a
                          viewBox and no width/height, so it has a ratio
                          but no intrinsic size — inside a content-sized
                          plate that resolved to a 34px sliver. A definite
                          height gives the ratio something to work from. */}
                      <img src={`/logos/recognition/${r.mark}`} alt="" loading="lazy" decoding="async" style={{ height: r.h }} />
                    </span>
                  ) : null}
                </span>
              </li>
            ))}
          </ol>

          <div className="ab-marks">
            <ul>
              {MARKS.map((m) => (
                <li key={m.file}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/logos/recognition/${m.file}`} alt={m.label} loading="lazy" decoding="async" style={{ maxHeight: m.h }} />
                </li>
              ))}
            </ul>
            <a className="ab-link" href="/awards">
              See every award and recognition <ArrowUpRight weight="bold" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* ==================== TRUSTED BY ==================== */}
      <section className="ab-sec ab-sec--slim" id="customers">
        <div className="iz-wrap ab-trusted">
          <h2 className="ab-trusted-h">150+ enterprises run access on InstaSafe.</h2>
          <a className="ab-link" href="/case-studies">
            See customer stories <ArrowUpRight weight="bold" aria-hidden="true" />
          </a>
        </div>
      </section>
      <IzLogoMarquee />
      <IzTrustBar />

      {/* ==================== NEWSROOM ==================== */}
      <section className="ab-sec iz-railed" id="news">
        <div className="iz-wrap">
          <div className="ab-head">
            <span className="iz-ey">Newsroom</span>
            <h2 className="iz-h2">
              In <em>the news.</em>
            </h2>
          </div>

          <ul className="ab-news">
            {NEWS.map((n) => (
              <li key={n.id}>
                <a href={n.url} target="_blank" rel="noopener">
                  <span className="ab-news-k">{n.kind}</span>
                  <b>{n.headline}</b>
                  <span className="ab-news-p">
                    {n.publication}
                    <ArrowUpRight weight="bold" aria-hidden="true" />
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <div className="ab-news-foot">
            <a className="ab-link" href="/instasafe-newsroom">
              All news <ArrowUpRight weight="bold" aria-hidden="true" />
            </a>
            {/* The preview's second link was "Meet us in person →", for an
                events page that does not exist on this site. Rather than
                point a real CTA at a near-miss, it goes to the awards
                index — the other place the press coverage leads. */}
            <a className="ab-link" href="/awards">
              Awards and recognition <ArrowUpRight weight="bold" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* ==================== CAREERS ==================== */}
      <section className="ab-sec ab-sec--tint iz-railed" id="careers">
        <div className="iz-wrap ab-careers">
          <div>
            <span className="iz-ey">Careers</span>
            <h2 className="iz-h2">
              The premise <em>still needs people.</em>
            </h2>
            <p className="iz-lead">
              We&apos;re a Bengaluru product company solving access for some of the largest enterprises in the country.
              If you&apos;d rather build the category than follow it, we should talk.
            </p>
            <div className="ab-hero-cta">
              <Magnetic>
                <a href="/careers" className="iz-btn iz-btn-pri">
                  Open roles
                </a>
              </Magnetic>
              <a href="/book-a-demo" className="iz-btn iz-btn-ghost">
                Book a demo
              </a>
            </div>
          </div>
          <AboutImage
            src="/about/team-collab.webp"
            alt="Two InstaSafe colleagues standing in conversation in the office"
            label="TEAM COLLAB"
            ratio="3 / 2"
            wide
            sizes="(max-width: 900px) 92vw, 44vw"
          />
        </div>
      </section>

      <IzFinalCta
        reveal={false}
        eyebrow="Since 2012"
        title={
          <>
            Same premise. <em>Now with the numbers.</em>
          </>
        }
        sub="Bring us the estate you actually have — the VPN, the contractors, the unmanaged laptops — and we will show you what verify-then-connect does to it."
        secondaryLabel="Meet the team"
        secondaryHref="/careers"
        tertiaryLabel="Regulated, air-gapped, or on-premise? See deployment options"
        tertiaryHref="/why-instasafe-zero-trust"
      />
      <IzFooterGrid />
    </div>
  );
}
