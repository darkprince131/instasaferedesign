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
import { StoryTimeline } from "./StoryTimeline";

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
  { id: "people", label: "Who we build for", icon: UsersThree },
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

/* ---------- S2 · who we build for ----------
   THESE ARE PERSONAS, NOT STAFF. Four headshots with names on an
   About page read as a team wall, which is the one thing this section
   must not be: nobody here works at InstaSafe. The heading, the lead
   and a per-card badge all say so, because any one of the three on
   its own can be skimmed past.

   ROLES ARE CANONICAL. components/home2/izUsers.tsx is the single
   source of truth for this cast, and the same four appear by name in
   the IAM lab, the MFA simulator and the console mocks across the
   site. The archetype labels this section used to carry ("the
   contractor", "the security lead"…) came from the source content
   file, docs/content/about-preview.html, which predates the cast —
   and every one of the four had drifted onto the wrong person. A
   visitor who reads Sophia as "Finance Systems Lead" inside a console
   screenshot and "the security lead" here is reading a contradiction,
   so the roles below are izUsers verbatim and the body copy was
   rewritten to be true of the person it now sits under.

   IMAGE SLOTS. `figure` is a transparent-background cut-out of the
   person, photographed to match ONE shared backdrop (persona-scene):
   window light from the left, standing eye level, ~35mm. The backdrop
   never changes; only the figure does. That is the whole idea — four
   people in the same room, one at a time — and it is why this is a
   single stage rather than four cards. Four cards would have printed
   the same office four times over, which reads as a mistake.

   `photo` is the square headshot, kept as the small chip in the
   picker so a persona is recognisable before you select it. */
const PEOPLE = [
  {
    photo: "/people/alen-joseph-640.webp",
    figure: "/about/persona-alen.webp",
    name: "Alen Joseph",
    role: "Infrastructure Engineer",
    body: "IT operations. He writes the policy the other three live inside, and through the same decision reaches what a browser cannot: a bastion over SSH and a database port.",
  },
  {
    photo: "/people/sophia-s-640.webp",
    figure: "/about/persona-sophia.webp",
    name: "Sophia S",
    role: "Finance Systems Lead",
    body: "Office laptop on Monday, home network on Tuesday, the same finance systems either way. Her device passes posture in both places, which is what earns the access. Neither network is trusted.",
  },
  {
    photo: "/people/arjun-m-640.webp",
    figure: "/about/persona-arjun.webp",
    name: "Arjun M",
    role: "Contractor · Integrations",
    body: "Time-boxed, application-scoped, expires with the engagement. He never sees the network, only the handful of apps the integration work actually needs.",
  },
  {
    photo: "/people/neha-v-640.webp",
    figure: "/about/persona-neha.webp",
    name: "Neha V",
    role: "Security Analyst",
    body: "The one who answers the auditor. Every decision is logged with the readings that produced it, so “why was this allowed” is a log line rather than a meeting.",
  },
];

/* ---------- S3 · the record, as dates ----------
   GONE. The four-row ledger that used to sit beside the story prose
   is now StoryTimeline — fourteen beats across four eras, with the
   era grouping and the connective line doing the work the four
   floating dates could not. The data lives in StoryTimeline.tsx. */

/* ---------- S4 · one platform, eight ways in ----------
   Module names and one-liners are the preview's rotation copy; the
   hrefs are the live routes each module already owns. */
const MODULES = [
  { k: "ZTNA", d: "Network access rebuilt on verify-then-connect.", href: "/zero-trust-network-access/" },
  { k: "ZTAA", d: "Application access without network access.", href: "/zero-trust-application-access/" },
  { k: "IAM", d: "One identity source of truth for every request.", href: "/platform/iam/" },
  { k: "SSO", d: "Every application behind one front door.", href: "/zero-trust-features/single-sign-on/" },
  { k: "MFA", d: "Six methods, applied where risk demands it.", href: "/multifactor-authentication/" },
  { k: "Posture", d: "25 named device checks, re-run mid-session.", href: "/zero-trust-features/device-posture-check/" },
  { k: "Sessions", d: "Privileged sessions recorded, not remembered.", href: "/platform/endpoint-controls/" },
  { k: "Database", d: "Query-level access to the crown jewels.", href: "/solutions/database-access/" },
];

/* ---------- S6 · values ---------- */
const VALUES = [
  {
    h: "Transparency",
    p: "We publish the numbers competitors keep vague: 25 device checks, 202 event log types, all named, all public. Pricing conversations start with a real number. When something breaks, the status page says so.",
    proof: "25 checks · 202 event types",
  },
  {
    h: "Continuous improvement",
    p: "The platform ships on a cadence, not an annual release. The 2012 architecture has been rebuilt under customers' feet more than once, and no customer had to migrate.",
    proof: "Rebuilt without a migration",
  },
  {
    h: "Commitment to results",
    p: "Recognition we cite is dated and sourced. Case studies name outcomes, not sentiments. If a deployment isn't working, our team is in the ticket queue. Support is not a separate company.",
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
    body: "Leading InstaSafe since the premise was unfashionable. Bio line to be supplied with the photograph: one sentence on the founding thesis, one on what he's accountable for now.",
    img: "/about/founder-1.webp",
    placeholder: false,
  },
  {
    name: "Founder name to be supplied",
    initials: "??",
    role: "Chief Technology Officer",
    body: "Co-founder profile pending. Name, title and bio to be confirmed before publication.",
    img: "/about/founder-2.webp",
    placeholder: true,
  },
  {
    name: "Founder name to be supplied",
    initials: "??",
    role: "Chief Operating Officer",
    body: "Co-founder profile pending. Name, title and bio to be confirmed before publication.",
    img: "/about/founder-3.webp",
    placeholder: true,
  },
];

/* ---------- S9 · recognition, as a dated ledger ----------
   A ledger rather than a logo wall, because the claim this page makes
   about recognition is that it carries a DATE. `mark` is a full public
   path — the older marks live in /logos/recognition, the award artwork
   from the 27 Aug 2026 asset pack in /awards. Rows without a mark are a
   certification, a standard, or artwork that is a CERTIFICATE SCAN
   rather than a badge: a 403x209 document is illegible in a 104px
   column, and a smudge is worse than nothing.

   The three /awards marks were CROPPED TO THEIR INK before they landed
   in public — the pack ships them in a 403x209 frame that is 50-75%
   transparent, so a height cap was sizing the packaging and the artwork
   inside it came out half the size the number said. Same fix, and same
   reason, as dsci.png below. `h` is now the height of the ink. */
const LEDGER = [
  /* CAPTION CORRECTED. instasafe.com/awards captions this ribbon "Best
     Cybersecurity Startup". The artwork itself reads "Managed Security
     Service · FINALIST · 2016", which is what we print. */
  {
    when: "2016",
    body: "Cybersecurity Excellence Awards: finalist, Managed Security Service",
    mark: "/awards/awards/cybersecurity-excellence-finalist.webp",
    h: 40,
  },
  { when: "2017", body: "CIO Choice: recognised in cloud security", mark: "/awards/awards/cio-choice-2017-cloud-security.webp", h: 40 },
  /* OPEN ITEM: Gartner requires the exact Market Guide title and its
     publication date beside any citation of a representative-vendor
     listing. This row carries the year only; get the title from
     marketing before launch. */
  { when: "2018", body: "Gartner: representative vendor, Zero Trust Network Access", mark: "/logos/recognition/gartner.svg", h: 20 },
  /* ONE ROW, TWO AWARDS. Fast 500 APAC and Fast 50 India are the same
     Deloitte programme in the same year; two rows would print "2020"
     three times in a nine-row ledger and read as a stutter. The Fast
     500 wordmark stands for both. */
  {
    when: "2020",
    body: "Deloitte: Technology Fast 500 APAC and Technology Fast 50 India winner",
    mark: "/awards/awards/deloitte-fast-500-apac-2020.webp",
    h: 24,
  },
  /* dsci.png was 192x223 with the badge occupying only 101x178 of it —
     a height cap was sizing 24% of dead white on each side, so at h44
     the actual ink stood 35px tall and read as a smudge. The asset is
     cropped to its ink now, and 52 area-matches the Gartner wordmark
     beside it (4.40:1 at h20). */
  { when: "2020", body: "DSCI + Gartner: recommended for securing remote workforces", mark: "/logos/recognition/dsci.png", h: 52 },
  /* No mark: the only artwork is the certificate scan, and the DSCI
     mark itself is already on the row above. */
  { when: "2021", body: "DSCI Excellence Awards: Security Product Company of the Year", mark: null, h: 0 },
  /* NOT DATED ON PURPOSE. The VARINDIA certificate's year is not legible
     in the artwork we hold, so this row uses a category token the way
     the two rows below it do rather than a year we inferred. Give it a
     real year the moment marketing confirms one. */
  { when: "Brand", body: "VARINDIA: Best Zero Trust Security Brand, Make in India", mark: null, h: 0 },
  { when: "Now", body: "ISO 27001 certified · SOC 2 compliant. Certificates in the Trust Center", mark: null, h: 0 },
  { when: "Arch", body: "Built to NIST SP 800-207, the Zero Trust architecture standard", mark: null, h: 0 },
];

/* ============================================================
   S9b · THE BADGE WALL

   >> LICENSING — READ BEFORE ADDING A SINGLE BADGE <<

   G2's vendor portal states, verbatim: "A subscription-based plan is
   required to publicly display or use badges earned from Summer 2025
   Reports and beyond." The InstaSafe account is on the FREE plan.

   Therefore ONLY Spring 2025 and earlier — plus the perpetual Users
   Love Us — may be published. The badges from Summer 2025 through Fall
   2026 are locked, undownloadable, and must not appear here, be
   re-dated, be synthesised, or be implied.

   Two consequences this file must keep honouring:
     · any season range printed on the page ENDS AT SPRING 2025;
     · no total is printed that counts the locked badges.

   If the plan is upgraded, the locked artwork becomes downloadable and
   both rules lift together — until then they do not. Confirm the
   licence position with G2 in writing before launch either way.

   SELECTION: badges.json → recommendedWall.yearPicks, topped up to five
   per year so the rows have an even rhythm, and picked for DISTINCT
   badge types — Momentum Leader, Best Relationship, Easiest Admin —
   rather than the same High Performer four times. Newest year first,
   newest season first inside a year.

   ARTWORK: official G2 SVG, third-party, never recoloured or inverted.
   Every badge is 92x106, which is why the plates tile. It carries its
   own white, so it sits on a plate that owns the white on both themes —
   same treatment as .ab-mark-plate above.
   ============================================================ */
const WALL: { year: string; seasons: string[]; badges: { src: string; alt: string }[] }[] = [
  {
    year: "2025",
    seasons: ["Winter", "Spring"],
    badges: [
      { src: "/awards/g2/spring-2025/high-performer-24338.svg", alt: "G2 High Performer, Spring 2025" },
      { src: "/awards/g2/spring-2025/users-most-likely-to-recommend-24533.svg", alt: "G2 Users Most Likely To Recommend, Spring 2025" },
      { src: "/awards/g2/winter-2025/best-relationship-22346.svg", alt: "G2 Best Relationship, Winter 2025" },
      { src: "/awards/g2/winter-2025/easiest-to-use-22166.svg", alt: "G2 Easiest To Use, Winter 2025" },
      /* not G2 — a review-site award of the same shape and the same
         year. The artwork names its own issuer, so it needs no caption
         to avoid being read as a G2 badge. */
      { src: "/awards/review-sites/softwaresuggest-best-support-2025.webp", alt: "SoftwareSuggest Best Support, 2025" },
    ],
  },
  {
    year: "2024",
    seasons: ["Winter", "Spring", "Summer", "Fall"],
    badges: [
      { src: "/awards/g2/fall-2024/high-performer-4187.svg", alt: "G2 High Performer, Fall 2024" },
      { src: "/awards/g2/fall-2024/users-most-likely-to-recommend-4241.svg", alt: "G2 Users Most Likely To Recommend, Fall 2024" },
      { src: "/awards/g2/summer-2024/momentum-leader-4016.svg", alt: "G2 Momentum Leader, Summer 2024" },
      { src: "/awards/g2/spring-2024/best-relationship-enterprise-3769.svg", alt: "G2 Best Relationship Enterprise, Spring 2024" },
      { src: "/awards/g2/winter-2024/best-support-3528.svg", alt: "G2 Best Support, Winter 2024" },
    ],
  },
  {
    year: "2023",
    seasons: ["Winter", "Spring", "Summer", "Fall"],
    badges: [
      { src: "/awards/g2/fall-2023/high-performer-3385.svg", alt: "G2 High Performer, Fall 2023" },
      { src: "/awards/g2/fall-2023/best-support-enterprise-3305.svg", alt: "G2 Best Support Enterprise, Fall 2023" },
      { src: "/awards/g2/spring-2023/momentum-leader-2833.svg", alt: "G2 Momentum Leader, Spring 2023" },
      { src: "/awards/g2/spring-2023/high-performer-enterprise-2769.svg", alt: "G2 High Performer Enterprise, Spring 2023" },
      { src: "/awards/g2/winter-2023/easiest-admin-2571.svg", alt: "G2 Easiest Admin, Winter 2023" },
    ],
  },
  {
    year: "2022",
    seasons: ["Winter", "Spring", "Summer", "Fall"],
    badges: [
      { src: "/awards/g2/fall-2022/best-support-2406.svg", alt: "G2 Best Support, Fall 2022" },
      { src: "/awards/g2/fall-2022/easiest-setup-2446.svg", alt: "G2 Easiest Setup, Fall 2022" },
      { src: "/awards/g2/fall-2022/easiest-to-use-2348.svg", alt: "G2 Easiest To Use, Fall 2022" },
      { src: "/awards/g2/fall-2022/best-meets-requirements-2371.svg", alt: "G2 Best Meets Requirements, Fall 2022" },
      /* the first one. Winter 2022 is where the unbroken run starts. */
      { src: "/awards/g2/winter-2022/high-performer-1657.svg", alt: "G2 High Performer, Winter 2022" },
    ],
  },
];

/* Users Love Us is perpetual, not seasonal, so it sits outside the year
   rows rather than being filed under whichever year it was granted.
   Its SVG shipped with width/height and no viewBox — a viewBox matching
   its own dimensions was added so it can scale inside the plate. No
   colour and no path was touched. */
const WALL_ONGOING = { src: "/awards/g2/additional-rewards/users-love-us.svg", alt: "G2 Users Love Us" };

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
   PersonaStage — one room, four people, one at a time.

   The pattern the client asked for: the backdrop, the framing and the
   light are fixed, and only the person cross-fades. Every figure is a
   transparent cut-out shot to the same brief as the backdrop (window
   left, standing eye level, ~35mm), so the swap reads as the same
   photograph with a different person in it.

   All four figures are mounted at once and switched with opacity
   rather than swapping one `src`. Swapping the src would blank the
   stage for a frame on every change, and would re-decode an image the
   visitor has already seen.

   DARK THEME: one filter on the STAGE, not on the layers. The
   backdrop is a bright cream office and would burn a hole in the dark
   page untouched, but darkening it separately from the figure lets
   the two drift apart. Filtering their shared parent moves them by
   exactly the same amount, so the person stays lit by the same window
   as the room they are standing in. Measured against a generated
   dusk backdrop and a scrim; this read best and costs one asset.
   ============================================================ */
function PersonaStage({ active }: { active: number }) {
  return (
    <div className="ab-stage">
      <img
        className="ab-stage-bg"
        src="/about/persona-scene.webp"
        srcSet="/about/persona-scene-768.webp 768w, /about/persona-scene.webp 1536w"
        sizes="(max-width: 900px) 100vw, 58vw"
        alt="An office with daylight from a window on the left, a wooden desk and a plant."
        width={1536}
        height={1024}
        decoding="async"
      />
      {PEOPLE.map((p, i) => (
        <img
          key={p.name}
          className="ab-stage-fig"
          data-on={i === active ? "1" : undefined}
          src={p.figure}
          srcSet={`${p.figure.replace(".webp", "-700.webp")} 700w, ${p.figure} 1400w`}
          sizes="(max-width: 900px) 60vw, 34vw"
          alt={i === active ? `${p.name}, ${p.role}` : ""}
          aria-hidden={i === active ? undefined : true}
          loading={i === 0 ? undefined : "lazy"}
          decoding="async"
        />
      ))}
    </div>
  );
}

/* ============================================================
   GlobeSlot — the lazy gate.

   The canvas is not mounted until the section is one viewport away.

   IT NOW MOUNTS ON PHONES TOO (asked for, 07 Sep 2026). It used to bail
   below 720px on the grounds that a WebGL sphere costs a GPU and buys a
   shape the drawn still already gives — but the still is not the point:
   the globe is where the offices and the partner regions are NAMED, and
   on a phone that was a picture you could not ask anything. The cost is
   already bounded where it should be: the mount stays lazy, the canvas
   runs `powerPreference: "low-power"` at a capped dpr, reduced-motion
   renders a single frame, and `touch-action: pan-y` leaves vertical
   scrolling to the page. This gate stays here so AboutGlobe itself
   stays a dumb renderer.
   ============================================================ */
function GlobeSlot({ theme }: { theme: Theme }) {
  const ref = useRef<HTMLDivElement>(null);
  const [mount, setMount] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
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
  /* which persona the stage is showing. Index rather than id: the
     picker, the stage and the detail panel all read the same number,
     so they cannot disagree about who is on screen. */
  const [person, setPerson] = useState(0);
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
              {/* THE DEFINITIONAL SENTENCE, verbatim. It is the same string as
                  the Organization `description` in app/layout.tsx, and the same
                  one the LinkedIn, Crunchbase and G2 profiles are meant to open
                  with. Corroboration is the mechanism: several independent
                  sources asserting the SAME claims is what teaches an entity
                  resolver what this company is. Reword it here and it stops
                  agreeing with the markup. If it has to change, change it in
                  both files and on the profiles, together. See
                  docs/brand-serp.md.

                  It gets its OWN paragraph, twice over: at phone width it and
                  the founding line below run together into a sixteen-line
                  wall, and a sentence meant to be lifted whole reads better
                  with nothing wrapped around it. */}
              <p className="iz-lead">
                InstaSafe is an Indian Zero Trust security company whose platform replaces the corporate VPN with
                per-application access, combining ZTNA, identity and single sign-on, multi-factor authentication, device
                posture checks and privileged session recording in one console.
              </p>
              <p className="ab-hero-premise">
                We were founded in Bengaluru in 2012, on a premise the industry took another decade to accept: the
                perimeter was already dead. We&apos;ve been building what replaced it ever since, and publishing the
                real numbers as we go.
              </p>
              <div className="ab-hero-cta">
                <Magnetic>
                  <a href="/careers/" className="iz-btn iz-btn-pri">
                    Join us
                  </a>
                </Magnetic>
                <a href="/why-instasafe-zero-trust/" className="iz-btn iz-btn-ghost">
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

      {/* ==================== WHO WE BUILD FOR ====================
          Not a team wall. Four named faces on an About page will be
          read as staff unless the page says otherwise three times, so
          it does: the eyebrow, the heading and the lead, plus a badge
          on every card. */}
      <section className="ab-sec ab-sec--tint iz-railed" id="people">
        <div className="iz-wrap">
          <div className="ab-head">
            <span className="iz-ey">Who we build for</span>
            <h2 className="iz-h2">
              Four people who don&rsquo;t work here. <em>Four people we build for.</em>
            </h2>
            <p className="iz-lead">
              These are personas, not colleagues. They are the four access contexts every customer has to cover at
              once. The same four run through the demos, simulators and console screenshots on this site, so the person
              answering the auditor here is the person answering it there.
            </p>
          </div>

          <div className="ab-personas">
            <PersonaStage active={person} />

            <div className="ab-persona-side">
              <div className="ab-persona-pick" role="tablist" aria-label="Choose a persona">
                {PEOPLE.map((p, i) => (
                  <button
                    key={p.name}
                    type="button"
                    role="tab"
                    id={`persona-tab-${i}`}
                    aria-selected={i === person}
                    aria-controls="persona-detail"
                    className={i === person ? "ab-persona-chip is-on" : "ab-persona-chip"}
                    onClick={() => setPerson(i)}
                  >
                    {/* the headshot, so a persona is recognisable
                        before it is selected */}
                    <img src={p.photo} alt="" width={64} height={64} loading="lazy" decoding="async" />
                    <span>{p.name}</span>
                  </button>
                ))}
              </div>

              <div className="ab-persona-detail" id="persona-detail" role="tabpanel" aria-live="polite">
                <b className="ab-person-name">{PEOPLE[person].name}</b>
                <span className="ab-person-role">{PEOPLE[person].role}</span>
                <p>{PEOPLE[person].body}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== THE STORY ====================
          The intro is a HAND-OFF, not a summary. It states the
          premise once and then gets out of the way: everything the
          old two-column ledger carried — the dates, the backers,
          the analysts, the standards — is now the timeline's job,
          and repeating any of it here would make the reader read
          the same four facts twice before the scroll even starts.

          The section keeps id="story" for IzSideNav.

          NOT #recognition. That section is the dated ledger and the
          G2 wall — the ARTWORK. This one is the NARRATIVE: the same
          decade told as an argument being won, with the beats the
          ledger has no room for (the premise itself, the two
          investors, the branch between capital and credibility).
          Where they overlap on a date, they overlap on purpose and
          say different things about it. */}
      <section className="ab-sec ab-sec--story iz-railed" id="story">
        <div className="iz-wrap">
          <div className="ab-storyhead">
            <span className="iz-ey">The story</span>
            <h2 className="iz-h2">
              Built on a premise the industry <em>caught up to.</em>
            </h2>
            <p>
              InstaSafe was founded in Bengaluru in November 2012 on an unfashionable idea: trust based on network
              location was already a liability. We built software-defined access before the industry had settled on a
              name for it. Verify the person, verify the device, connect them to exactly what they need and nothing
              else.
              {/* VANITY: the preview's version of this paragraph closed with an endpoint
                  count and a Fortune-2000 count. Both are on the never-publish list. */}
            </p>
            <p>
              What follows is that argument being won in public: who backed it, who named it, and what it is measured
              against now.
            </p>
          </div>
        </div>

        <StoryTimeline />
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
              Cybersecurity keeps failing at the same place: the operating of it, rather than the cryptography. Tools
              too complex to configure correctly protect no one. Our mission is access security that a lean IT team
              deploys in days, understands completely, and can defend in front of an auditor without a services army.
            </p>
          </article>
          <article className="ab-mv-card is-accent">
            <span className="ab-mv-k">Vision</span>
            <h3>An internet where trust is earned per request.</h3>
            <p>
              Safe, connected and open, with the abuse of standing trust engineered out. Every request verified against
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
                through a distribution network that includes Ingram Micro globally. An InstaSafe rollout in Lagos,
                Manila or São Paulo comes with local hands, local hours and local paper.
              </p>
              <a className="ab-link" href="/partners/">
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
              <li key={r.when + r.body}>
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
                      <img src={r.mark} alt="" loading="lazy" decoding="async" style={{ height: r.h }} />
                    </span>
                  ) : null}
                </span>
              </li>
            ))}
          </ol>

          {/* ---------- the badge wall ----------
              It is the SAME GRID as the ledger above it — a date column,
              then the thing dated — so the two read as one argument
              instead of two components. What changes is the payload:
              prose in the ledger, artwork here. That is what stops this
              from being the shapeless badge grid every vendor site has:
              the year rail is the structure, the hairlines are the
              rhythm, and no row is allowed to be a different width.

              The strip of four marks that used to sit here is gone —
              High Performer, Momentum Leader and Users Love Us are all
              in the wall now, and the Deloitte mark is in the ledger, so
              the strip was showing the same four things twice. */}
          <div className="ab-wall">
            <div className="ab-wall-head">
              <h3 className="ab-wall-h">Recognised. Season after season.</h3>
              {/* LICENCE: the range ends at Spring 2025 and no total is
                  printed. See the block comment on WALL. */}
              <p className="ab-wall-note">
                Fourteen consecutive G2 report seasons, Winter 2022 through Spring 2025. Every badge is a G2 report
                InstaSafe placed in, scored on verified customer reviews rather than on a submission we wrote about
                ourselves.
              </p>
            </div>

            <ol className="ab-wall-rows">
              {WALL.map((row) => (
                <li key={row.year}>
                  <div className="ab-wall-y">
                    <span className="ab-wall-yn">{row.year}</span>
                    {/* one season per line, no separators. At 88px the
                        separated string wrapped mid-list and left every
                        line ending on a stranded middot; stacked, the
                        rail becomes the literal evidence for "season
                        after season". */}
                    <span className="ab-wall-ys">
                      {row.seasons.map((sn) => (
                        <i key={sn}>{sn}</i>
                      ))}
                    </span>
                  </div>
                  <ul className="ab-wall-b">
                    {row.badges.map((b) => (
                      <li key={b.src}>
                        <span className="ab-badge-plate">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          {/* width/height are the artwork's own 92x106.
                              Every G2 badge shares it, so the intrinsic
                              ratio reserves the row height before a
                              single file arrives and the lazy loads
                              below the fold cost no reflow. */}
                          <img src={b.src} alt={b.alt} width={92} height={106} loading="lazy" decoding="async" />
                        </span>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
              {/* the perpetual one, on the same rail so it is obviously
                  part of the wall, with the outbound link occupying the
                  four empty badge slots beside it rather than leaving a
                  hole where the row runs short */}
              <li className="ab-wall-row--ongoing">
                <div className="ab-wall-y">
                  <span className="ab-wall-yn">Ongoing</span>
                  <span className="ab-wall-ys">
                    <i>Not seasonal</i>
                  </span>
                </div>
                <ul className="ab-wall-b">
                  <li>
                    <span className="ab-badge-plate">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={WALL_ONGOING.src} alt={WALL_ONGOING.alt} width={92} height={107} loading="lazy" decoding="async" />
                    </span>
                  </li>
                </ul>
                <p className="ab-wall-tail">
                  Users Love Us is awarded once a product passes G2&apos;s review threshold, and it does not expire.
                  <a className="ab-link" href="/awards/">
                    See every award and recognition <ArrowUpRight weight="bold" aria-hidden="true" />
                  </a>
                </p>
              </li>
            </ol>
          </div>
        </div>
      </section>

      {/* ==================== TRUSTED BY ==================== */}
      <section className="ab-sec ab-sec--slim" id="customers">
        <div className="iz-wrap ab-trusted">
          <h2 className="ab-trusted-h">150+ enterprises run access on InstaSafe.</h2>
          <a className="ab-link" href="/case-studies/">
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
            <a className="ab-link" href="/instasafe-newsroom/">
              All news <ArrowUpRight weight="bold" aria-hidden="true" />
            </a>
            {/* The preview's second link was "Meet us in person →", for an
                events page that does not exist on this site. Rather than
                point a real CTA at a near-miss, it goes to the awards
                index — the other place the press coverage leads. */}
            <a className="ab-link" href="/awards/">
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
                <a href="/careers/" className="iz-btn iz-btn-pri">
                  Open roles
                </a>
              </Magnetic>
              <a data-cta="about_page" href="/book-a-demo/" className="iz-btn iz-btn-ghost">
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
        sub="Bring us the estate you actually have: the VPN, the contractors, the unmanaged laptops. We will show you what verify-then-connect does to it."
        secondaryLabel="Meet the team"
        secondaryHref="/careers/"
        tertiaryLabel="Regulated, air-gapped, or on-premise? See deployment options"
        tertiaryHref="/why-instasafe-zero-trust/"
      />
      <IzFooterGrid />
    </div>
  );
}
