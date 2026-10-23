"use client";

import { useId, useRef } from "react";
import {
  BellRinging,
  ChatCircleDots,
  EnvelopeSimple,
  Fingerprint,
  Key,
  Timer,
  type Icon,
} from "@phosphor-icons/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import "@/components/home2/izminidesktop.css";
import "@/components/iz-fx/explodedlaptop.css";
import "@/components/iz-fx/laptophero.css";

/* ============================================================
   LaptopHero — the scroll-driven front-elevation hero.

   A laptop that starts SHUT and drawn in blueprint outline, opens on
   the scrub, has seven cards of our own product material fly in and be
   absorbed into its screen, turns from outline into a lit machine, and
   ends on the wallpaper: the second-factor screen, and then signed in.

   THE MACHINE IS NOT NEW. Its geometry is copied from
   components/izpages/mfa/windowslogin.css (.wl-*), which is live and
   must not be edited from here. laptophero.css's header explains the
   copy and flags the shared-extraction refactor.

   ONE DRIVER, ONE VARIABLE. A single GSAP tween scrubbed by one
   ScrollTrigger writes `--izlh-p` (0 -> 1) on the pin element via
   quickSetter. Nothing else is animated in JS: the fold, the material
   cross-fade, the lighting, the screen and all seven card flights are
   pure CSS calc off that one number, which is the pattern
   explodedlaptop.css and windowslogin.css already prove.

   The laptop is decoration and aria-hidden. The h1, the lead and the
   CTA sit beside it in real DOM, are painted at full strength from the
   first frame, and are the LCP.

   ------------------------------------------------------------
   TWO VARIANTS
   ------------------------------------------------------------
   variant="hero" (default) is the above: copy column on the left, the
   machine right of it, the cards seated in the quadrants that the copy
   leaves free.

   variant="bare" is THE SAME MECHANISM WITH THE COPY REMOVED. The
   machine centres, grows by ~1.4x because the copy column's width is
   now free, and the seven cards are re-seated into a full ring around
   it at roughly twice their hero scale, so a visitor can actually READ
   what each one says instead of recognising its shape.

   `bare` IS A SHOWPIECE, NOT A STANDALONE SECTION. It carries no
   sentence of its own, so it cannot make the argument on its own and
   it must sit DIRECTLY BENEATH A SECTION WHOSE TEXT DOES — the
   intended placement is /why-instasafe fold 2, under <WhyReasons />,
   which states the claim the machine then illustrates. Dropping it on
   a page by itself leaves an unlabelled decorative band with nothing
   for a screen reader, a print stylesheet or a no-JS visitor to read.
   The <section> takes an aria-label naming what it shows (a section
   with no accessible name is not exposed as a region at all); the
   machine and the cards stay aria-hidden decoration in both variants.
   ============================================================ */

gsap.registerPlugin(useGSAP, ScrollTrigger);

/* ---------- the seven cards ----------
   All content is existing material. Nothing here is invented.

   THREE STAGES, and the middle one is the point of the section.

     arrive  card i flies in over [0.27 + i*0.03, +0.10] from beyond
             the frame edge, along a curved path, to its ORBIT seat
     hold    it SITS there until 0.60. Card 6 seats at 0.55, so all
             seven are in orbit together across 0.55 -> 0.60. That
             frame — one machine, seven things converging on it — is
             the argument of the section, so it is composed, not
             emergent.
     absorb  one shared ramp 0.60 -> 0.68 (+ i*0.008 so they do not
             land as a blob): every card travels to the screen plane,
             scales to 0.30, blooms and goes.

   x0 / y0 are where the card comes FROM, in px relative to the glass
   centre, and every one of them is outside the frame at a 1440 stage.

   ox / oy are the ORBIT SEAT, in units of --mw (the machine's own
   width) so the constellation shrinks with the machine instead of
   walking off a narrower window. The seven seats are a LAYOUT: the
   left-hand ones stay clear of `.izlh-copy`, none of them overlaps
   another, and the whole card layer still sits behind the copy
   (laptophero.css) so a stray pixel can never sit on the headline.

   s / op are the seat's scale and opacity, and they carry the DEPTH:
   the three that kiss the machine's outline (integrations at the lid's
   top-left, apps at its left edge, posture at the deck's right end)
   are the smallest and dimmest; the four out at the frame's edge are
   the largest and brightest. A constellation of seven identical cards
   is a ring; varying these makes it a space. */

/* ---------- the BARE seat, and why it is anchored differently ----------

   The hero seats are FRACTIONS OF --mw, which is right there: the
   constellation and the machine shrink together and the left-hand
   seats stay off the copy.

   That anchoring breaks in `bare`, and this is the one geometry trap
   in this variant. A bare card is ~2x its hero scale but its width is
   still a fixed px number — the card does NOT shrink with --mw. So a
   seat at a constant fraction of --mw walks INWARD as the window
   narrows while the card keeps its size, and at ~1280 the left column
   printed over the lid. Measured, not guessed: that is what the
   1280-wide check showed.

   So a bare seat is anchored to the MACHINE'S EDGE instead:

     side  which edge of the machine the card hugs
     clr   px from that edge to the card's CENTRE, i.e. the gap plus
           the card's own half-width (l/r) or half-height (t/b)
     off   px along the other axis, from the card origin

   The edge itself is still in --mw, because that is what it is:

     left / right edge   ±0.5 * --mw
     machine top         -0.33 * stage height = -(0.25529*mw + 5.28px)
     machine bottom      +0.67 * stage height = +(0.51831*mw + 10.72px)

   (stage height is 0.7736*mw + 16px — the lid, the hinge and the
   projected deck; `.izlh-stage` in laptophero.css derives the same
   number.) The result is a ring that keeps a constant real gap to the
   machine at every width, which is the only thing "no overlap" can
   mean when one side of the pair is a fixed-size card.

   WHICH CARD SITS WHERE is decided by its shape, not by taste. The
   bands above and below a 677px-wide machine in an 834px pin are only
   ~115px tall, so the two seats there have to be SHORT AND WIDE —
   integrations (one row of discs) and posture (its three checks
   re-flowed into one row of three). The five that are tall go in the
   two side bands, which are ~353px wide and the full height. */
type BareSeat = {
  x0: number;
  y0: number;
  side: "l" | "r" | "t" | "b";
  /** px from the machine's edge to the card's centre */
  clr: number;
  /** px from the card origin along the other axis */
  off: number;
  s: number;
  op: number;
  cw: number;
};

type CardDef = {
  id: string;
  i: number;
  x0: number;
  y0: number;
  /** orbit seat, in units of --mw, from the glass centre */
  ox: number;
  oy: number;
  /** seat scale and seat opacity — the depth cue */
  s: number;
  op: number;
  rot: string;
  cw: number;
  /** takes the whole row in the docked (mobile / reduced-motion) grid */
  wide?: boolean;
  /** the same card's seat in the bare variant — see BareSeat */
  bare: BareSeat;
};

const CARDS: CardDef[] = [
  // near the lid's top-left corner — smallest, dimmest
  // bare: the north seat, a strip of four discs over the lid
  { id: "integrations", i: 0, x0: -1160, y0: -164, ox: -0.473, oy: -0.292, s: 0.58, op: 0.86, rot: "-8deg", cw: 214,
    bare: { x0: -300, y0: -680, side: "t", clr: 64, off: 0, s: 1.16, op: 0.96, cw: 214 } },
  // out at the top-right corner of the frame
  // bare: top of the right column
  { id: "who", i: 1, x0: 540, y0: -524, ox: 0.422, oy: -0.543, s: 0.7, op: 1, rot: "7deg", cw: 216,
    bare: { x0: 980, y0: -420, side: "r", clr: 181, off: -168, s: 1.4, op: 1, cw: 216 } },
  // hard against the lid's left edge
  // bare: top of the left column — the tallest card, so it leads
  { id: "apps", i: 2, x0: -1200, y0: 116, ox: -0.56, oy: 0.198, s: 0.62, op: 0.92, rot: "6deg", cw: 224,
    bare: { x0: -1180, y0: -120, side: "l", clr: 169, off: -80, s: 1.24, op: 1, cw: 224 } },
  // out on the right margin
  // bare: middle of the right column, level with the glass
  { id: "check", i: 3, x0: 600, y0: -80, ox: 0.669, oy: 0.033, s: 0.66, op: 0.96, rot: "-6deg", cw: 210,
    bare: { x0: 1060, y0: 60, side: "r", clr: 169, off: 70, s: 1.32, op: 1, cw: 210 } },
  // over the lid, top of the frame — the furthest out, so the biggest
  // bare: bottom of the left column
  { id: "log", i: 4, x0: -140, y0: -584, ox: -0.237, oy: -0.56, s: 0.72, op: 1, rot: "9deg", cw: 226,
    bare: { x0: -1220, y0: 320, side: "l", clr: 193, off: 301, s: 1.44, op: 1, cw: 226 } },
  // touching the deck's right end
  // bare: the south seat — its three checks re-flow into one row, which
  // is the only shape that fits the thin band under the deck
  { id: "posture", i: 5, x0: 620, y0: 286, ox: 0.612, oy: 0.496, s: 0.58, op: 0.88, rot: "-5deg", cw: 200,
    bare: { x0: 240, y0: 760, side: "b", clr: 68, off: 0, s: 1.16, op: 0.96, cw: 470 } },
  // below the machine, on the frame's bottom edge
  // bare: bottom of the right column, six methods in two columns
  { id: "factor", i: 6, x0: -120, y0: 676, ox: -0.185, oy: 0.794, s: 0.7, op: 1, rot: "4deg", cw: 220, wide: true,
    bare: { x0: 1040, y0: 480, side: "r", clr: 184, off: 330, s: 1.4, op: 1, cw: 220 } },
];

/* The bare seat, turned into the two numbers the CSS transform wants.
   These land as inline `--tx` / `--ty`, which beat the `.izlh-card`
   rule's own `calc(var(--ox) * var(--mw))` — so the bare cards use a
   different anchoring without a second transform or a second rule. */
function bareSeat(b: BareSeat): { "--tx": string; "--ty": string } {
  switch (b.side) {
    case "l":
      return { "--tx": `calc(-0.5 * var(--mw) - ${b.clr}px)`, "--ty": `${b.off}px` };
    case "r":
      return { "--tx": `calc(0.5 * var(--mw) + ${b.clr}px)`, "--ty": `${b.off}px` };
    case "t":
      return {
        "--tx": `${b.off}px`,
        "--ty": `calc(-0.25529 * var(--mw) - ${(5.28 + b.clr).toFixed(2)}px)`,
      };
    default:
      return {
        "--tx": `${b.off}px`,
        "--ty": `calc(0.51831 * var(--mw) + ${(10.72 + b.clr).toFixed(2)}px)`,
      };
  }
}

/* Four of the 54 SVGs in public/logos/integrations — the four an IT
   team recognises fastest, on white discs so a mono mark still reads. */
const DISCS = [
  { src: "/logos/integrations/active-directory.svg", alt: "" },
  { src: "/logos/integrations/microsoft-365.svg", alt: "" },
  { src: "/logos/integrations/aws.svg", alt: "" },
  { src: "/logos/integrations/salesforce.svg", alt: "" },
];

/* The three background-removed busts that exist as -bust- crops in
   public/people/cutouts.

   WHICH BUST GETS WHICH ROLE IS READ OFF THE CUTOUT, not assigned in
   file order. cut-13 wears a company ID badge on a lanyard, which is
   the one visual thing in the set that says "on the payroll", so she
   is the employee. cut-06 has no badge, so he is the contractor. cut-03
   is the senior figure, so he is the administrator. The first cut had
   03 and 13 the other way round and the badge was arguing with the
   label. Roles, not names: the cutouts ship no names and inventing
   three would be inventing content. */
const PEOPLE = [
  { src: "/people/cutouts/cut-13-bust-rgba.webp", role: "Employee" },
  { src: "/people/cutouts/cut-06-bust-rgba.webp", role: "Contractor" },
  { src: "/people/cutouts/cut-03-bust-rgba.webp", role: "Admin" },
];

/* The six methods, verbatim from WindowsLogin.tsx's METHODS — LABEL AND
   ICON BOTH. The hero and /multifactor-authentication/windows-login
   show the same six tiles, so a visitor who sees the Timer against
   "Authenticator" here sees the same Timer there. Same Phosphor set,
   same pairing; only the sizes differ. */
const METHODS: { label: string; Icon: Icon }[] = [
  { label: "SMS", Icon: ChatCircleDots },
  { label: "Email", Icon: EnvelopeSimple },
  { label: "Authenticator", Icon: Timer },
  { label: "Push", Icon: BellRinging },
  { label: "Hardware key", Icon: Key },
  { label: "Biometric", Icon: Fingerprint },
];

/* The site's standing cast member (izUsers.tsx, IzMiniDesktop's own
   "Welcome back, Alen"). One constant, so the name is one edit. */
const PERSON = "Alen";

/* The card stills. Preloaded before the pin so nothing pops in
   mid-flight — a card that arrives blank is worse than no card. */
const PRELOAD = [
  "/case-studies/_screens/portal-tiles.png",
  ...DISCS.map((d) => d.src),
  ...PEOPLE.map((p) => p.src),
  "/brand/instasafe-mark-white.svg",
];

function CardBody({ id }: { id: string }) {
  switch (id) {
    /* 1 — public/logos/integrations, 54 SVGs on disk */
    case "integrations":
      return (
        <>
          <p className="izlh-cardhead">Integrations</p>
          <div className="izlh-discs">
            {DISCS.map((d) => (
              <span className="izlh-disc" key={d.src}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={d.src} alt="" width={17} height={17} />
              </span>
            ))}
            <span className="izlh-more">+50</span>
          </div>
        </>
      );

    /* 2 — public/people/cutouts busts */
    case "who":
      return (
        <>
          <p className="izlh-cardhead">Who is asking</p>
          <div className="izlh-people">
            {PEOPLE.map((p) => (
              <span className="izlh-person" key={p.src}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.src} alt="" width={120} height={120} />
                <span>{p.role}</span>
              </span>
            ))}
          </div>
        </>
      );

    /* 3 — the captured product screen. This one is a PNG and not live
       DOM: UcTileGrid is a nine-tile portal with its own icon set and
       state machine, it needs usecases.css, and at 0.35 scale the
       difference between the live grid and the capture is invisible.
       Importing a second stylesheet into a hero to render something
       nobody can read at final size is the wrong trade. */
    case "apps":
      return (
        <>
          <p className="izlh-cardhead">Published apps</p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="izlh-shot"
            src="/case-studies/_screens/portal-tiles.png"
            alt=""
            width={640}
            height={400}
            loading="eager"
            decoding="async"
          />
        </>
      );

    /* 4 — the four things the gateway decides, live DOM: four mono
       rows are legible at 0.35 and cost no stylesheet */
    case "check":
      return (
        <>
          <p className="izlh-cardhead">The session check</p>
          <div className="izlh-rows">
            <span className="izlh-row">
              <b>Identity</b>
              <i>verified</i>
            </span>
            <span className="izlh-row">
              <b>Device</b>
              <i>in policy</i>
            </span>
            <span className="izlh-row">
              <b>Policy</b>
              <i>matched</i>
            </span>
            <span className="izlh-row">
              <b>Route</b>
              <i>one app</i>
            </span>
          </div>
          <span className="izlh-chip">Allow</span>
        </>
      );

    /* 5 — four timestamped rows, one lit */
    case "log":
      return (
        <>
          <p className="izlh-cardhead">Activity log</p>
          <div className="izlh-rows">
            <span className="izlh-row">
              <b>09:41:02</b>
              <i>Session opened</i>
            </span>
            <span className="izlh-row is-on">
              <b>09:41:14</b>
              <i>Posture re-checked</i>
            </span>
            <span className="izlh-row">
              <b>09:44:38</b>
              <i>App reached</i>
            </span>
            <span className="izlh-row">
              <b>10:02:11</b>
              <i>Session closed</i>
            </span>
          </div>
        </>
      );

    /* 6 — three of the check families named in PostureScenes.tsx */
    case "posture":
      return (
        <>
          <p className="izlh-cardhead">Device posture</p>
          <div className="izlh-rows">
            <span className="izlh-row">
              <b>Disk encryption</b>
              <i className="izlh-tick">&#10003;</i>
            </span>
            <span className="izlh-row">
              <b>Antivirus</b>
              <i className="izlh-tick">&#10003;</i>
            </span>
            <span className="izlh-row">
              <b>OS patch level</b>
              <i className="izlh-tick">&#10003;</i>
            </span>
          </div>
        </>
      );

    /* 7 — the six methods from the Windows-login factor grid */
    case "factor":
      return (
        <>
          <p className="izlh-cardhead">Second factor</p>
          <div className="izlh-methods">
            {METHODS.map((m, n) => (
              <span
                className={n === 3 ? "izlh-method is-on" : "izlh-method"}
                key={m.label}
              >
                <m.Icon weight="regular" aria-hidden="true" />
                {m.label}
              </span>
            ))}
          </div>
        </>
      );

    default:
      return null;
  }
}

export type LaptopHeroVariant = "hero" | "bare";

/** What the section shows, for the variant that has no copy to say it.
    Long on purpose: it is the only text in the bare section. */
const BARE_LABEL =
  "Illustration: integrations, people, published apps, the session check, " +
  "the activity log, device posture and second-factor methods converging on " +
  "one laptop, which asks for a second factor and then signs the user in.";

export function LaptopHero({ variant = "hero" }: { variant?: LaptopHeroVariant } = {}) {
  const root = useRef<HTMLElement | null>(null);
  const pin = useRef<HTMLDivElement | null>(null);
  /* one gradient id per instance: the review page mounts four of them,
     and four <linearGradient id="izlh-sweep-grad"> would all resolve to
     the first */
  const sweepId = `izlh-sweep-${useId().replace(/:/g, "")}`;
  const bare = variant === "bare";

  useGSAP(
    () => {
      const sec = root.current;
      const el = pin.current;
      if (!sec || !el) return;

      /* The static twin is a MEDIA QUERY, not a branch: laptophero.css
         pins --izlh-p to 1 and unsticks the pin under 860px and under
         prefers-reduced-motion. All this has to do is not create a
         ScrollTrigger in those cases, so nothing fights the CSS. */
      const mq = window.matchMedia(
        "(min-width: 860px) and (prefers-reduced-motion: no-preference)"
      );
      if (!mq.matches) return;

      /* One quickSetter, one variable. Rounded to three places so a
         sub-pixel scroll does not invalidate style for nothing. */
      const set = gsap.quickSetter(el, "--izlh-p");
      const state = { p: 0 };
      let last = -1;

      const write = () => {
        const q = Math.round(state.p * 1000) / 1000;
        if (q === last) return;
        last = q;
        set(String(q));
        /* the cards' will-change comes off once the last one has
           landed; a composited layer per card left standing costs
           memory for nothing */
        el.classList.toggle("is-settled", q > 0.75);
      };

      /* ONE tween on the parent, scrubbed. Not seven ScrollTriggers:
         every card derives its own window from the same number. */
      gsap.to(state, {
        p: 1,
        ease: "none",
        onUpdate: write,
        scrollTrigger: {
          trigger: sec,
          start: "top top",
          end: "bottom bottom",
          pin: el,
          pinSpacing: false,
          anticipatePin: 1,
          scrub: 0.5,
          invalidateOnRefresh: true,
        },
      });

      write();
    },
    { scope: root }
  );

  return (
    <section
      className={bare ? "izlh-sec izlh-bare" : "izlh-sec"}
      ref={root}
      aria-label={bare ? BARE_LABEL : undefined}
    >
      {/* the stills, in the document before the pin can start */}
      {PRELOAD.map((href) => (
        <link key={href} rel="preload" as="image" href={href} />
      ))}

      <div className="izlh-pin xl-root" ref={pin}>
        <div className="izlh-wrap">
          {/* ---------- the meaning, in real copy ----------
              Absent in `bare` — see the variants note at the top of the
              file. The section this one sits under carries it. */}
          {!bare && (
          <div className="izlh-copy">
            <p className="izlh-eyebrow">Zero Trust access</p>
            <h1 className="izlh-h1">
              Every app, every person, every device &mdash; through <em>one gate</em>.
            </h1>
            <p className="izlh-lead">
              InstaSafe checks who is asking, what they are asking from, and whether the
              policy allows it &mdash; every single time. Then it still asks for a second
              factor before the machine lets anyone in.
            </p>
            <div className="izlh-actions">
              <a data-cta="laptop_hero" className="izlh-cta" href="/book-a-demo/">
                Book a demo
              </a>
              <a className="izlh-alt" href="/platform/">
                See the platform
              </a>
            </div>
            <p className="izlh-proof">
              Identity &middot; device &middot; policy &middot; one route per app
            </p>
          </div>
          )}

          {/* ---------- the machine ---------- */}
          <div className="izlh-stage" aria-hidden="true">
            {/* lighting layer (c): the weight of the object */}
            <span className="izlh-shadow" />
            {/* lighting layer (b): what the screen does to the room */}
            <span className="izlh-bloom" />

            {/* One machine, one camera: front elevation, hinged lid.
                Written bottom-up and laid out column-reverse — the deck
                has to be PAINTED before the lid, or a shut lid shows
                the keyboard through itself. */}
            <div className="izlh-front">
              {/* the deck: a plane exactly as long and as wide as the
                  lid, lying flat under the same camera, and the only
                  part of the machine that never moves */}
              <div className="izlh-deckwrap">
                <div className="izlh-deck">
                  <span className="izlh-keys" />
                  <span className="izlh-trackpad" />
                  <span className="izlh-lip" />
                </div>
              </div>

              <div className="izlh-hinge" />

              <div className="izlh-fold">
                <div className="izlh-lid">
                  <span className="izlh-cam" />

                  {/* lighting layer (a): the specular band, under the
                      glass so it sweeps the bezel and the chin and
                      never washes across the depicted screen */}
                  <span className="izlh-sweep">
                    <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                      <defs>
                        <linearGradient id={sweepId} x1="0" y1="0" x2="1" y2="0.35">
                          <stop offset="0" stopColor="#fff" stopOpacity="0" />
                          <stop offset="0.42" stopColor="#fff" stopOpacity="0.42" />
                          <stop offset="0.5" stopColor="#fff" stopOpacity="0.62" />
                          <stop offset="0.58" stopColor="#fff" stopOpacity="0.42" />
                          <stop offset="1" stopColor="#fff" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      <rect
                        className="izlh-sweepband"
                        x="0"
                        y="-10"
                        width="46"
                        height="120"
                        fill={`url(#${sweepId})`}
                      />
                    </svg>
                  </span>

                  <div className="izlh-glass">
                    <div className="izlh-screen">
                      {/* the wallpaper is izminidesktop.css's own, the
                          same one the unlocked desktop wears */}
                      <div className="izmd-wall">
                        <span className="izmd-bloom b1" />
                        <span className="izmd-bloom b2" />
                        <span className="izmd-bloom b3" />
                        <span className="izmd-arc" />
                      </div>

                      <div className="izlh-clock">
                        <b>10:39</b>
                        <span>Sunday, 19 July</span>
                      </div>

                      {/* the lock card, in the grammar of the live
                          Windows-login screen */}
                      <div className="izlh-lockcard">
                        <span className="izlh-lockbrand">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src="/brand/instasafe-mark-white.svg" alt="" width={16} height={16} />
                          InstaSafe
                        </span>
                        <h2 className="izlh-lockh">Prove it&rsquo;s really you</h2>
                        <p className="izlh-locks">
                          Second factor required before Windows will let you in.
                        </p>
                        <div className="izlh-factors">
                          {METHODS.map((m, n) => (
                            <span
                              className={n === 3 ? "izlh-factor is-on" : "izlh-factor"}
                              key={m.label}
                            >
                              <m.Icon weight="regular" aria-hidden="true" />
                              <b>{m.label}</b>
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* ---------- the machine ends SIGNED IN ----------
                          The lock screen is the question, not the
                          answer. It holds across 0.74-0.90, and from
                          0.93 it is replaced — same wallpaper, same
                          clock, the card swapped for the greeting — so
                          the last thing on the screen is the outcome
                          the whole scroll was about. */}
                      <div className="izlh-greet">
                        <p className="izlh-greeth">Hi, {PERSON}</p>
                        <p className="izlh-greets">
                          Signed in &middot; device registered &middot; 3 apps published
                        </p>
                      </div>

                      {/* the gloss that settles last */}
                      <span className="izlh-gloss" />
                    </div>
                  </div>

                  {/* the mark on the bezel chin, lit in phase 6 */}
                  <span className="izlh-mark">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/brand/instasafe-mark-white.svg" alt="" width={32} height={8} />
                  </span>
                </div>

                {/* The outside of the lid — what you look down on while
                    the machine is shut. It carries NO mark: the only
                    mark asset is white, and while the machine is shut
                    this face is drafting paper, so a white mark on it
                    is an invisible element that costs a request. */}
                <span className="izlh-shell" />
              </div>
            </div>

            {/* ---------- what flies in ---------- */}
            <div className="izlh-cards">
              {CARDS.map((c) => {
                const b = c.bare;
                /* One element, two seat tables. The bare seat writes
                   --tx / --ty directly — an inline custom property
                   beats the `.izlh-card` rule that derives them from
                   --ox / --oy, so the two anchorings coexist without a
                   second transform. */
                const seat: Record<string, string | number> = bare
                  ? {
                      ...bareSeat(b),
                      /* THE SEAT SCALE IS 1, AND THAT IS THE POINT.
                         A bare card used to be laid out at --cw and
                         then transform-scaled UP to b.s (1.16-1.44) to
                         reach its seat — which rasterises the card at
                         the small size and stretches the bitmap, i.e.
                         every bare card was blurry by construction.
                         The seat is scale 1 now and the card is drawn
                         at final size instead: --cw is pre-multiplied
                         and --bs steps the type, padding, gaps and
                         icons up by the same factor (see the bare
                         block in laptophero.css). Transform scale
                         survives only for the ABSORB, which shrinks —
                         and downscaling in motion is free. */
                      "--os": 1,
                      "--bs": b.s,
                      "--oop": b.op,
                      "--cw": `${Math.round(b.cw * b.s)}px`,
                    }
                  : { "--ox": c.ox, "--oy": c.oy, "--os": c.s, "--oop": c.op, "--cw": `${c.cw}px` };
                return (
                  <div
                    className={c.wide ? "izlh-card is-wide" : "izlh-card"}
                    key={c.id}
                    data-card={c.id}
                    style={
                      {
                        "--i": c.i,
                        "--x0": `${bare ? b.x0 : c.x0}px`,
                        "--y0": `${bare ? b.y0 : c.y0}px`,
                        "--rot": c.rot,
                        ...seat,
                      } as React.CSSProperties
                    }
                  >
                    <CardBody id={c.id} />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
