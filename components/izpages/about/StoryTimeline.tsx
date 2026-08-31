"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { Buildings, Fingerprint, Flag, UsersThree, type Icon } from "@phosphor-icons/react";

/* ============================================================
   StoryTimeline — /about-us #story
   ------------------------------------------------------------
   The page's signature moment. A scroll-driven HORIZONTAL story
   track: the reader scrolls the page, the story travels sideways
   through four eras, and the rail that joins the beats CHANGES
   CHARACTER as the company changes.

     · era 1  a 1.25px DASHED hairline — an idea nobody had named
     · era 2  the line SPLITS into two labelled strands, capital
              above and credibility below, because in 2016-17 two
              different kinds of people backed the same thesis
     · era 3  the strands REJOIN and thicken to 3px — the analysts
              arrive and the argument becomes one thing again
     · era 4  a single 5px conduit — the standards years

   That is the whole reason this is not dots on a rail: the
   connection between nodes carries the meaning, and the reader
   can read the shape of the company off the line alone.

   HOW THE SCROLL DRIVE WORKS
   The wrapper is `100vh + PIN` tall and holds a `position:sticky`
   stage. A rAF loop (gated by an IntersectionObserver, exactly as
   ScrollSteps does it) reads the wrapper's rect once per frame and
   derives p ∈ [0,1]. p is written straight to the DOM as
   transforms and custom properties — React state only changes when
   the ACTIVE BEAT changes, so a scroll costs no re-render.

     · .tl-move   translateX(-p·D)          the rail, nodes, cards
     · .tl-bg     translateX(-p·D·0.34)     dot field + ghost era word
     · --head     the lit-rail mask scaleX  the line draws itself

   Three layers at three rates is the whole parallax budget: two
   composited transforms and one masked <g>.

   READ HEAD. Everything — the active beat, the lit rail, the era
   bar — is measured from a single read head at 42% of the stage
   width. Left of centre on purpose: the active card sits where the
   eye already is and the next beat stays visible.

   NOT PINNED under `prefers-reduced-motion` or at <= 720px. Both
   fall through to `mode === "list"`, a genuine vertical telling of
   the same story with the same era grouping and the same branch —
   era 2 renders as two labelled lanes, not as a flattened list.
   The list is also what SERVER-RENDERS, so no-JS and first paint
   both get readable content and there is no hydration flash.

   PUBLICATION. Every fact below is on the cleared list. No funding
   amount, no multiple, no revenue, no device count, no Fortune
   2000 — investors are named, sums are not. Do not "improve" this
   copy with a number that is not already in it.
   ============================================================ */

/* ---------- geometry, in design units ----------
   One coordinate space for the SVG rail, the node markers and the
   cards, so a node is ON its path by construction rather than by
   eye. The whole band is scaled by `k` to fit the viewport height;
   because the scale is uniform the geometry survives it. */
const RAILH = 560;
const TRACK_W = 5190;
const CARD_W = 285;
const CARD_W_NARROW = 225;
const STEM = 42;
const HEAD = 0.42; // read head, as a fraction of stage width
const RATE = 1.25; // design px travelled per px of page scroll
const END_X = 4470; // centre of the closing plate
/* Leading/trailing inset. Without it the track's own origin sat on the
   viewport's left edge — the first card and the rail both started hard
   against the frame. PAD pushes the whole track in at rest, and the
   end offset (below) is computed to CENTRE the closing plate rather
   than to right-align the track, so the trailing inset is guaranteed
   at every width instead of being whatever is left over. */
const PAD = 110;
/* The scrub used to finish on the pin's very last scroll pixel, which
   meant the page started scrolling away at the same instant the story
   arrived — the reader never got to the closing node. The travel now
   occupies the MIDDLE of the pin: a short lead-in hold, the scrub, and
   a long settle where the track is parked on the closing plate and
   nothing moves. END_HOLD is the fix for "it does not connect to the
   last element and starts scrolling below". */
const LEAD_HOLD = 0.05;
const END_HOLD = 0.15;
const SCRUB = 1 - LEAD_HOLD - END_HOLD;

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

interface Era {
  k: string;
  title: string;
  years: string;
  blurb: string;
  x0: number;
  x1: number;
}

const ERAS: Era[] = [
  {
    k: "premise",
    title: "The premise",
    years: "2012–2014",
    blurb: "An argument, made before anyone had a name for it.",
    x0: 0,
    x1: 1200,
  },
  {
    k: "backing",
    title: "The backing",
    years: "2016–2017",
    blurb: "Capital and credibility arrive on two separate tracks.",
    x0: 1200,
    x1: 2370,
  },
  {
    k: "recognition",
    title: "The recognition",
    years: "2018–2021",
    blurb: "The analysts catch up, and the argument is given its name.",
    x0: 2370,
    x1: 3560,
  },
  {
    k: "standard",
    title: "The standard",
    /* NOT "2022–today". Read against the beats on screen — a G2 run
       labelled 2022–2025 and a node labelled Today — a closed-looking
       range invited the question "so what happened after 2022?".
       "Since 2022" is open-ended, which is what this era is. */
    years: "Since 2022",
    blurb: "Written down, audited, and re-earned season after season.",
    x0: 3560,
    x1: END_X,
  },
];

interface Beat {
  id: string;
  era: number;
  x: number;
  y: number;
  /** which side of the node the card sits on */
  side: "up" | "down";
  year: string;
  title: string;
  body: string;
  note?: string;
  hero?: boolean;
  lane?: "capital" | "credibility";
  w?: number;
}

const BEATS: Beat[] = [
  /* ---------- ERA 1 · the premise ---------- */
  {
    id: "founded",
    era: 0,
    x: 550,
    y: 352,
    side: "down",
    year: "2012",
    title: "Founded in Bengaluru",
    body: "November 2012. A security company started around an argument rather than around a product category.",
  },
  {
    id: "thesis",
    era: 0,
    x: 850,
    y: 316,
    side: "up",
    year: "2012",
    title: "Location is not identity",
    body: "Trust based on network location was already a liability. Verify the person, verify the device, connect them to exactly what they need — and to nothing else.",
    note: "The founding premise",
    hero: true,
    w: 340,
  },
  {
    id: "msv",
    era: 0,
    x: 1100,
    y: 340,
    side: "down",
    year: "2014",
    title: "Microsoft Ventures Accelerator",
    body: "The first room where the argument had to survive people equipped to take it apart.",
  },

  /* ---------- ERA 2 · the backing (the line splits) ----------
     Lower strand = credibility, upper strand = capital. Cards for
     BOTH strands sit in the corridor between the two rails, so the
     stem direction is what tells you which strand a beat is on —
     and the corridor is why nothing here is wider than 210px. */
  {
    id: "cea",
    era: 1,
    x: 1390,
    y: 444,
    side: "up",
    lane: "credibility",
    year: "2016",
    title: "Cybersecurity Excellence Awards",
    body: "Finalist, Managed Security Service. Judged from outside for the first time.",
    w: CARD_W_NARROW,
  },
  {
    id: "ian",
    era: 1,
    x: 1650,
    y: 176,
    side: "down",
    lane: "capital",
    year: "2017",
    title: "Indian Angel Network invests",
    body: "Co-invested with the CIO Angel Network, a syndicate of sitting CIOs.",
    w: CARD_W_NARROW,
  },
  {
    id: "abm",
    era: 1,
    x: 1910,
    y: 176,
    side: "down",
    lane: "capital",
    year: "2017",
    title: "ABM Knowledgeware invests",
    body: "A second backer, from the enterprise IT side of the table.",
    w: CARD_W_NARROW,
  },
  {
    id: "ciochoice",
    era: 1,
    x: 2170,
    y: 444,
    side: "up",
    lane: "credibility",
    year: "2017",
    title: "CIO Choice",
    body: "Recognised in cloud security. Two outside signals in two years.",
    w: CARD_W_NARROW,
  },

  /* ---------- ERA 3 · the recognition ---------- */
  {
    id: "gartner",
    era: 2,
    x: 2500,
    y: 330,
    side: "up",
    year: "2018",
    title: "The premise gets a name",
    body: "Gartner names InstaSafe a representative vendor for Zero Trust Network Access. Six years on, the category has a name — and we are on the list under it.",
    note: "Zero Trust Network Access",
    hero: true,
    w: 320,
  },
  {
    id: "dsci2020",
    era: 2,
    x: 2830,
    y: 276,
    side: "down",
    year: "2020",
    title: "The perimeter stops being an argument",
    body: "DSCI and Gartner recommend InstaSafe for securing remote workforces. Overnight, nobody's network had an inside.",
  },
  {
    id: "deloitte",
    era: 2,
    x: 3120,
    y: 324,
    side: "up",
    year: "2020",
    title: "Deloitte Technology Fast 50 India",
    body: "And Technology Fast 500 APAC, in the same year.",
  },
  {
    id: "dsci2021",
    era: 2,
    x: 3410,
    y: 268,
    side: "down",
    year: "2021",
    title: "DSCI Security Product Company of the Year",
    body: "India's data-protection body names the product, not the pitch.",
  },

  /* ---------- ERA 4 · the standard ---------- */
  {
    id: "g2",
    era: 3,
    x: 3710,
    y: 280,
    side: "up",
    year: "2022–2025",
    title: "Fourteen consecutive G2 seasons",
    body: "Winter 2022 through Spring 2025 — scored on verified customer reviews, not on a submission we wrote about ourselves.",
  },
  {
    id: "standards",
    era: 3,
    x: 4020,
    y: 272,
    side: "down",
    year: "Today",
    title: "Written down, and audited",
    body: "ISO 27001 certified. SOC 2 compliant. Built to NIST SP 800-207 — a standards body describing, in its own words, the architecture we started with.",
  },
];

/* ============================================================
   THE MARKS — one small artefact per beat
   ------------------------------------------------------------
   Where a real badge exists the real badge is used. Where none
   exists (the two 2017 investments, the founding, the premise)
   a Phosphor glyph in ink describes the KIND of event — never a
   fabricated logo, and never a generic "bank" glyph that would
   imply a brand nobody minted.

   SIZING. These marks disagree wildly about aspect: gartner.svg
   is a 4.40:1 wordmark, dsci.png is a 0.62:1 portrait badge, the
   G2 shields are 0.87:1. Capping HEIGHT alone would hand the
   wordmark roughly three times the ink of the badge, which is the
   bug this section exists to avoid. So every mark is sized to a
   constant optical AREA instead — h = sqrt(A / aspect), A ≈ 980,
   height clamped to 40 so a portrait badge cannot tower. Each h/w
   pair below carries the arithmetic that produced it.

   Two exceptions to plain area matching, both deliberate:
     · CIO Choice is a photographic gold medal, not flat line art,
       so it carries far more ink per px than its neighbours and is
       knocked down from 31 to 28.
     · deloitte-fast50.png ships 300x300 with the logo occupying
       only the middle 100px — 100px of dead margin top and bottom,
       i.e. 33% ink height. Sized like everything else it would
       scale the packaging rather than the logo, so it is rendered
       at 3x and the plate clips back to the band. The file is
       shared with other pages and is NOT re-cropped on disk.

   PLATE. Third-party artwork brings its own white, so it sits on
   .ab-mark-plate — the same plate the ledger above uses, which
   already flips to a light plate on the dark theme. Icons are ink,
   not artwork, so they take --tx-dim and no plate. Neither takes
   the accent: the lit node is already the one orange focal.
   ============================================================ */
interface MarkImg {
  src: string;
  /** rendered px — w/h also go on the tag so nothing reflows */
  w: number;
  h: number;
  /** "" where the mark only repeats the words beside it */
  alt: string;
}
type Mark =
  | { kind: "art"; imgs: MarkImg[]; clip?: boolean }
  | { kind: "icon"; icon: Icon };

const MARKS: Record<string, Mark> = {
  /* no artwork exists for a founding — a stake planted, in ink */
  founded: { kind: "icon", icon: Flag },
  /* the premise is about identity replacing location */
  thesis: { kind: "icon", icon: Fingerprint },
  /* logo repeats the card title verbatim, so it is decorative.
     604x129 = 4.68:1 → h = sqrt(980/4.68) = 14.5 → 15 x 70 */
  msv: {
    kind: "art",
    imgs: [{ src: "/logos/integrations/microsoft-wordmark.svg", w: 70, h: 15, alt: "" }],
  },
  /* 168x161 = 1.04:1 → h = sqrt(980/1.04) = 30.7 → 31 x 32 */
  cea: {
    kind: "art",
    imgs: [
      {
        src: "/awards/awards/cybersecurity-excellence-finalist.webp",
        w: 32,
        h: 31,
        alt: "Cybersecurity Excellence Awards 2016 finalist, Managed Security Service",
      },
    ],
  },
  /* a syndicate of sitting CIOs — people, not a logo we do not have */
  ian: { kind: "icon", icon: UsersThree },
  /* a backer from the enterprise IT side of the table */
  abm: { kind: "icon", icon: Buildings },
  /* 168x168 = 1.00:1 → 31 square by area, but this one is a
     PHOTOGRAPH of a gold medal rather than flat line art, so it
     reads heavier than its box: pulled back to 28 */
  ciochoice: {
    kind: "art",
    imgs: [
      { src: "/awards/awards/cio-choice-2017-cloud-security.webp", w: 28, h: 28, alt: "CIO Choice 2017, Cloud Security" },
    ],
  },
  /* 448.4x102 = 4.40:1 → h = sqrt(980/4.40) = 14.9 → 15 x 66.
     Height-capped at 28 this wordmark would have run 123px wide
     and eaten the card. The body already says "Gartner", so the
     wordmark adds recognition, not information → alt="" */
  gartner: {
    kind: "art",
    imgs: [{ src: "/logos/compliance/gartner.svg", w: 66, h: 15, alt: "" }],
  },
  /* 115x186 = 0.62:1 → h = sqrt(980/0.62) = 39.8 → clamp 40 x 25.
     A recommendation, not an award, and DSCI is named in the body
     → decorative here; the 2021 beat below names the award. */
  dsci2020: {
    kind: "art",
    imgs: [{ src: "/logos/compliance/dsci.png", w: 25, h: 40, alt: "" }],
  },
  /* ink is 252x100 inside a 300x300 canvas (2.52:1) →
     h = sqrt(980/2.52) = 19.7 → the INK wants 20 x 50, so the file
     runs at 60 x 60 and the plate clips to a 20px band */
  deloitte: {
    kind: "art",
    clip: true,
    imgs: [{ src: "/logos/compliance/deloitte-fast50.png", w: 60, h: 60, alt: "Deloitte Technology Fast 50 India" }],
  },
  /* same file, same 40 x 25 — here it names the awarding body */
  dsci2021: {
    kind: "art",
    imgs: [{ src: "/logos/compliance/dsci.png", w: 25, h: 40, alt: "DSCI Excellence Awards" }],
  },
  /* 92x106 = 0.87:1 → h = sqrt(980/0.87) = 33.6 → 34 x 30.
     One season stands for fourteen; the newest is the honest pick. */
  g2: {
    kind: "art",
    imgs: [
      { src: "/awards/g2/spring-2025/high-performer-24338.svg", w: 30, h: 34, alt: "G2 High Performer, Spring 2025" },
    ],
  },
  /* THREE marks share one plate, so they share one budget: A ≈ 550
     rather than 980, or this row would outweigh every single mark
     on the track.
       iso  208x202 = 1.03:1 → sqrt(550/1.03) = 23.1 → 23 x 24
       soc  219x201 = 1.09:1 → sqrt(550/1.09) = 22.5 → 23 x 25
       nist 646x170 = 3.79:1 → sqrt(550/3.79) = 12.0 → 12 x 46
     Row runs 95px of artwork + two gaps — a quarter of the card. */
  standards: {
    kind: "art",
    imgs: [
      { src: "/logos/compliance/iso-27001.webp", w: 24, h: 23, alt: "ISO 27001 certified" },
      { src: "/logos/compliance/aicpa-soc.webp", w: 25, h: 23, alt: "AICPA SOC" },
      { src: "/logos/compliance/nist.svg", w: 46, h: 12, alt: "NIST" },
    ],
  },
};

function BeatMark({ id }: { id: string }) {
  const m = MARKS[id];
  if (!m) return null;
  if (m.kind === "icon") {
    const Glyph = m.icon;
    return (
      <span className="tl-mark tl-mark--icon" aria-hidden="true">
        <Glyph size={26} weight="regular" />
      </span>
    );
  }
  return (
    <span className={`ab-mark-plate tl-mark${m.clip ? " is-clip" : ""}`}>
      {m.imgs.map((im) => (
        <img
          key={im.src}
          src={im.src}
          alt={im.alt}
          width={im.w}
          height={im.h}
          style={{ width: im.w, height: im.h }}
          loading="lazy"
          decoding="async"
        />
      ))}
    </span>
  );
}

/* ---------- the closing plate ----------
   The last node is not a fifteenth date. It reprints, word for
   word, the sentence the second beat opened with — then puts a
   different signature under it. The reader who scrolled the whole
   track earns the callback; the reader who skipped never sees the
   first half of the joke. */
const END = {
  kicker: "The premise, thirteen years on",
  quote: "Trust based on network location was already a liability.",
  then: "InstaSafe, November 2012",
  now: "ISO 27001 · SOC 2 · NIST SP 800-207, today",
  body: "Nothing about the premise changed. What changed is who signs it. The temperament did not change either — publish the real numbers, stay out of the customer's data path, and make enterprise-grade security something a lean team can actually run.",
  foot: "Bengaluru and Bhubaneswar · 150+ enterprises · five continents",
};

/* ---------- rail geometry ----------
   Each segment is drawn twice: once in --line-strong (the story
   ahead of you) and once in --orange inside the lit mask (the
   story behind you). `pathLength` is left alone; the mask does the
   revealing, which keeps the dashed era dashed while it lights. */
interface Seg {
  id: string;
  era: number;
  d: string;
  cls: string;
}
const SEGS: Seg[] = [
  {
    id: "e0",
    era: 0,
    cls: "is-hair",
    d: "M0,356 C 180,356 340,352 550,352 C 700,352 730,316 850,316 C 970,316 992,340 1100,340 C 1150,340 1172,334 1200,326",
  },
  {
    id: "e1u",
    era: 1,
    cls: "is-strand",
    d: "M1200,326 C 1248,326 1256,176 1330,176 L 2250,176 C 2320,176 2312,318 2370,318",
  },
  {
    id: "e1l",
    era: 1,
    cls: "is-strand",
    d: "M1200,326 C 1248,326 1256,444 1330,444 L 2250,444 C 2320,444 2312,318 2370,318",
  },
  {
    id: "e2",
    era: 2,
    cls: "is-trunk",
    d: "M2370,318 C 2420,318 2450,330 2500,330 C 2620,330 2700,276 2830,276 C 2940,276 3010,324 3120,324 C 3240,324 3300,268 3410,268 C 3490,268 3532,280 3560,286",
  },
  {
    id: "e3",
    era: 3,
    cls: "is-conduit",
    d: "M3560,286 C 3620,286 3660,280 3710,280 C 3830,280 3900,272 4020,272 C 4140,272 4200,266 4268,266",
  },
];

/* ============================================================ */

export function StoryTimeline() {
  /* Server render and first paint are always the list. The track
     only takes over once we know the viewport is wide enough and
     the reader has not asked for less motion. */
  const [mode, setMode] = useState<"list" | "track">("list");
  const [active, setActive] = useState(0);
  const [dims, setDims] = useState({ w: 0, h: 0 });
  const [moved, setMoved] = useState(false);

  const wrapRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const bandRef = useRef<HTMLDivElement>(null);
  const moveRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mqR = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mqN = window.matchMedia("(max-width: 720px)");
    const apply = () => setMode(mqR.matches || mqN.matches ? "list" : "track");
    apply();
    mqR.addEventListener("change", apply);
    mqN.addEventListener("change", apply);
    return () => {
      mqR.removeEventListener("change", apply);
      mqN.removeEventListener("change", apply);
    };
  }, []);

  /* ---- measure the band, derive the scale ---- */
  useEffect(() => {
    if (mode !== "track") return;
    const band = bandRef.current;
    if (!band) return;
    const read = () => {
      const r = band.getBoundingClientRect();
      setDims((p) => (Math.abs(p.w - r.width) > 0.5 || Math.abs(p.h - r.height) > 0.5 ? { w: r.width, h: r.height } : p));
    };
    read();
    const ro = new ResizeObserver(read);
    ro.observe(band);
    return () => ro.disconnect();
  }, [mode]);

  const geo = useMemo(() => {
    const SW = dims.w || 1440;
    const BH = dims.h || RAILH;
    const k = clamp(BH / RAILH, 0.6, 1);
    /* the offset that parks the closing plate in the middle of the
       stage — the scrub's definitive end value, asserted at release */
    const endOff = Math.max(1, END_X * k - SW * 0.5);
    const travel = endOff + PAD * k;
    const pin = Math.round(travel / RATE / SCRUB);
    /* q ∈ [0,1] is scrub progress; p ∈ [0,1] is pin progress */
    const offOf = (q: number) => -PAD * k + q * travel;
    const qOf = (x: number) => clamp((x * k - SW * HEAD + PAD * k) / travel, 0, 1);
    const pOfQ = (q: number) => LEAD_HOLD + q * SCRUB;
    const pOf = (x: number) => pOfQ(qOf(x));
    const bounds = ERAS.map((e, i) => ({
      p0: i === 0 ? 0 : pOf(e.x0),
      p1: i === ERAS.length - 1 ? 1 : pOf(e.x1),
    }));
    /* the ghost era word rides the 0.34 layer; this is the x that
       puts it under the read head at the same instant its era is */
    const ghostX = ERAS.map((e) => {
      const cx = (e.x0 + e.x1) / 2;
      return (0.34 * cx * k + (1 - 0.34) * SW * HEAD) / k;
    });
    const top = Math.max(0, (BH - RAILH * k) / 2);
    return { SW, k, endOff, travel, pin, offOf, pOf, bounds, ghostX, top };
  }, [dims]);

  /* ---- the drive ---- */
  useEffect(() => {
    if (mode !== "track") return;
    const wrap = wrapRef.current;
    const move = moveRef.current;
    const bg = bgRef.current;
    const stage = stageRef.current;
    const bar = barRef.current;
    if (!wrap || !move || !bg || !stage) return;

    let running = false;
    let raf = 0;
    const tick = () => {
      const total = wrap.offsetHeight - window.innerHeight;
      const rect = wrap.getBoundingClientRect();
      const p = total > 0 ? clamp(-rect.top / total, 0, 1) : 0;
      const q = clamp((p - LEAD_HOLD) / SCRUB, 0, 1);
      const off = geo.offOf(q);

      move.style.transform = `translate3d(${-off}px,0,0)`;
      bg.style.transform = `translate3d(${-off * 0.34}px,0,0)`;

      const headX = (off + geo.SW * HEAD) / geo.k;
      stage.dataset.q = q.toFixed(4);
      stage.dataset.off = off.toFixed(2);
      stage.style.setProperty("--head", (headX / TRACK_W).toFixed(5));
      if (bar) {
        geo.bounds.forEach((b, i) => {
          const f = b.p1 > b.p0 ? clamp((p - b.p0) / (b.p1 - b.p0), 0, 1) : 0;
          bar.style.setProperty(`--f${i}`, f.toFixed(4));
        });
      }

      let best = 0;
      let bd = Infinity;
      for (let i = 0; i < BEATS.length; i++) {
        const d = Math.abs(BEATS[i].x - headX);
        if (d < bd) { bd = d; best = i; }
      }
      if (Math.abs(END_X - headX) < bd) best = BEATS.length;
      setActive((prev) => (prev !== best ? best : prev));
      setMoved((prev) => (!prev && p > 0.012 ? true : prev));

      if (running) raf = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !running) { running = true; raf = requestAnimationFrame(tick); }
      else if (!e.isIntersecting && running) { running = false; cancelAnimationFrame(raf); }
    });
    io.observe(wrap);
    return () => { running = false; cancelAnimationFrame(raf); io.disconnect(); };
  }, [mode, geo]);

  const scrollToP = useCallback((target: number) => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const top = window.scrollY + wrap.getBoundingClientRect().top;
    const total = wrap.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + clamp(target, 0, 1) * total, behavior: "smooth" });
  }, []);

  const goBeat = useCallback(
    (i: number) => {
      const n = clamp(i, 0, BEATS.length);
      const x = n === BEATS.length ? END_X : BEATS[n].x;
      scrollToP(geo.pOf(x));
    },
    [geo, scrollToP],
  );

  const skip = useCallback(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    window.scrollTo({ top: window.scrollY + wrap.getBoundingClientRect().bottom - window.innerHeight, behavior: "smooth" });
  }, []);

  const onKey = useCallback(
    (e: KeyboardEvent<HTMLDivElement>) => {
      const k = e.key;
      if (k === "ArrowRight" || k === "ArrowDown") { e.preventDefault(); goBeat(active + 1); }
      else if (k === "ArrowLeft" || k === "ArrowUp") { e.preventDefault(); goBeat(active - 1); }
      else if (k === "Home") { e.preventDefault(); goBeat(0); }
      else if (k === "End") { e.preventDefault(); goBeat(BEATS.length); }
      else if (k === "Escape") { e.preventDefault(); skip(); }
    },
    [active, goBeat, skip],
  );

  /* ============================================================
     LIST — reduced motion, phones, and the server render.
     Same four eras, same branch, same closing plate. The spine
     down the left changes character era by era exactly as the
     horizontal rail does, so the shape of the story survives the
     change of axis.
     ============================================================ */
  if (mode === "list") {
    return (
      <div className="iz-wrap">
        <div className="tl-list">
        {ERAS.map((era, ei) => {
          const beats = BEATS.filter((b) => b.era === ei);
          const cap = beats.filter((b) => b.lane === "capital");
          const cred = beats.filter((b) => b.lane === "credibility");
          const branched = cap.length > 0 && cred.length > 0;
          return (
            <section className="tl-lera" key={era.k} data-era={ei}>
              <header className="tl-lera-h">
                <span className="tl-lera-y">{era.years}</span>
                <h3 className="tl-lera-t">{era.title}</h3>
                <p className="tl-lera-d">{era.blurb}</p>
              </header>
              {branched ? (
                <div className="tl-lanes">
                  {/* lanes are ordered by their EARLIEST beat, not by the
                      order they sit in on the horizontal track — on one
                      axis the two strands are simultaneous, on the other
                      they are read top to bottom and chronology wins */}
                  {[
                    { key: "capital", label: "Capital", items: cap },
                    { key: "credibility", label: "Credibility", items: cred },
                  ]
                    .sort((a, b) => BEATS.indexOf(a.items[0]) - BEATS.indexOf(b.items[0]))
                    .map((lane) => (
                    <div className="tl-lane" key={lane.key}>
                      <span className="tl-lane-k">{lane.label}</span>
                      <ol className="tl-lbeats">
                        {lane.items.map((b) => (
                          <ListBeat b={b} key={b.id} />
                        ))}
                      </ol>
                    </div>
                  ))}
                </div>
              ) : (
                <ol className="tl-lbeats">
                  {beats.map((b) => (
                    <ListBeat b={b} key={b.id} />
                  ))}
                </ol>
              )}
            </section>
          );
        })}
          <EndPlate className="tl-end tl-end--list" />
        </div>
      </div>
    );
  }

  /* ============================================================
     TRACK
     ============================================================ */
  const eraIdx = active >= BEATS.length ? ERAS.length - 1 : BEATS[active].era;
  const era = ERAS[eraIdx];
  const live =
    active >= BEATS.length
      ? `${era.title}. ${END.kicker}.`
      : `${era.title}. ${BEATS[active].year}. ${BEATS[active].title}.`;

  return (
    <div className="tl-wrap" ref={wrapRef} style={{ height: `calc(100vh + ${geo.pin}px)` }}>
      <div className="tl-pin">
        <div
          className="tl-stage"
          ref={stageRef}
          tabIndex={0}
          role="group"
          aria-roledescription="Story timeline"
          aria-label="The InstaSafe story, 2012 to today, in four eras. Use the left and right arrow keys to move between beats, Home and End to jump to either end, Escape to skip the section."
          onKeyDown={onKey}
        >
          {/* ---- far layer: dot field + the era word, at 0.34 ---- */}
          <div className="tl-bg" ref={bgRef} style={{ width: TRACK_W * geo.k }} aria-hidden="true">
            {ERAS.map((e, i) => (
              <span
                className={`tl-ghost${i === eraIdx ? " is-on" : ""}`}
                key={e.k}
                style={{ left: geo.ghostX[i] * geo.k }}
              >
                {e.title}
              </span>
            ))}
          </div>

          {/* ---- header ---- */}
          <div className="tl-top">
            <span className="tl-top-k">The story</span>
            <span className="tl-top-sep" aria-hidden="true" />
            <span className="tl-top-era" key={era.k}>
              {era.title}
              <i>{era.years}</i>
            </span>
            <button type="button" className="tl-skip" onClick={skip}>
              Skip the story ↓
            </button>
          </div>

          {/* ---- the band ---- */}
          <div className="tl-band" ref={bandRef}>
            <div className="tl-move" ref={moveRef}>
              <div
                className="tl-scale"
                style={{ width: TRACK_W, height: RAILH, transform: `scale(${geo.k})`, top: geo.top }}
              >
                <svg className="tl-svg" width={TRACK_W} height={RAILH} viewBox={`0 0 ${TRACK_W} ${RAILH}`} aria-hidden="true" focusable="false">
                  <defs>
                    {/* the trail behind the read head, at 40%… */}
                    <mask id="tl-lit" maskUnits="userSpaceOnUse" x="0" y="0" width={TRACK_W} height={RAILH}>
                      <rect className="tl-litrect" x="0" y="0" width={TRACK_W} height={RAILH} fill="#fff" fillOpacity="0.4" />
                      {/* …and a 640px window that burns up to full at the
                          head itself, so the accent has one focal point
                          instead of colouring half the track evenly */}
                      <rect className="tl-lithot" x={-640} y="0" width={640} height={RAILH} fill="url(#tl-hotgrad)" />
                    </mask>
                    <linearGradient id="tl-hotgrad" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0" stopColor="#000" />
                      <stop offset="1" stopColor="#fff" />
                    </linearGradient>
                  </defs>

                  {/* era dividers — the chapter marks */}
                  {ERAS.slice(1).map((e) => (
                    <line key={e.k} className="tl-div" x1={e.x0 + 6} x2={e.x0 + 6} y1="24" y2={RAILH - 24} />
                  ))}

                  {/* the keystone is drawn in BOTH groups so it lights with
                      the conduit instead of sitting orange in a grey rail */}
                  <g className="tl-base">
                    {SEGS.map((s) => (
                      <path key={s.id} className={`tl-seg ${s.cls}`} d={s.d} />
                    ))}
                    <rect className="tl-flare" x="4244" y="242" width="24" height="48" rx="3" />
                  </g>
                  <g className="tl-lit" mask="url(#tl-lit)">
                    {SEGS.map((s) => (
                      <path key={s.id} className={`tl-seg ${s.cls}`} d={s.d} />
                    ))}
                    <rect className="tl-flare" x="4244" y="242" width="24" height="48" rx="3" />
                  </g>

                  {/* branch and rejoin */}
                  <rect className="tl-fork" x="1194" y="320" width="12" height="12" transform="rotate(45 1200 326)" />
                  <rect className="tl-fork" x="2364" y="312" width="12" height="12" transform="rotate(45 2370 318)" />
                </svg>

                {/* strand labels — the branch is only meaningful if it is named */}
                <span className="tl-lanelab" style={{ left: 1318, top: 176 }} aria-hidden="true">Capital</span>
                <span className="tl-lanelab" style={{ left: 1318, top: 444 }} aria-hidden="true">Credibility</span>

                {/* nodes */}
                {BEATS.map((b, i) => (
                  <span
                    key={b.id}
                    className={`tl-node${b.hero ? " is-hero" : ""}${i === active ? " is-on" : i < active ? " is-past" : ""}`}
                    style={{ left: b.x, top: b.y }}
                    aria-hidden="true"
                  />
                ))}

                {/* cards */}
                {BEATS.map((b, i) => {
                  const d = Math.abs(i - active);
                  const style: CSSProperties = {
                    left: b.x,
                    width: b.w ?? CARD_W,
                    ...(b.side === "up" ? { bottom: RAILH - b.y + STEM } : { top: b.y + STEM }),
                  };
                  return (
                    <article
                      key={b.id}
                      className={`tl-card is-${b.side}${b.hero ? " is-hero" : ""}${i === active ? " is-on" : ""}`}
                      style={{ ...style, ["--d" as string]: String(Math.min(d, 3)) }}
                      aria-current={i === active ? "true" : undefined}
                    >
                      <div className="tl-card-h">
                        <span className="tl-card-y">{b.year}</span>
                        <BeatMark id={b.id} />
                      </div>
                      <h3 className="tl-card-t">{b.title}</h3>
                      <p className="tl-card-b">{b.body}</p>
                      {b.note ? <span className="tl-card-n">{b.note}</span> : null}
                    </article>
                  );
                })}

                <EndPlate
                  className={`tl-end${active >= BEATS.length ? " is-on" : ""}`}
                  style={{ left: END_X, top: 266 }}
                />
              </div>
            </div>

            <p className={`tl-hint${moved ? " is-gone" : ""}`} aria-hidden="true">
              Keep scrolling — the story runs sideways
              <i />
            </p>
          </div>

          {/* ---- era bar: progress, grouping and jump control in one ---- */}
          <div className="tl-bar" ref={barRef}>
            {ERAS.map((e, i) => (
              <button
                type="button"
                key={e.k}
                className={`tl-bar-seg${i === eraIdx ? " is-on" : ""}`}
                style={{ flexGrow: Math.max(0.06, geo.bounds[i].p1 - geo.bounds[i].p0) }}
                onClick={() => scrollToP(i === 0 ? 0 : geo.bounds[i].p0 + 0.004)}
                aria-current={i === eraIdx ? "step" : undefined}
              >
                <span className="tl-bar-track" aria-hidden="true">
                  <span className="tl-bar-fill" style={{ ["--f" as string]: `var(--f${i}, 0)` }} />
                </span>
                <span className="tl-bar-t">{e.title}</span>
                <span className="tl-bar-y">{e.years}</span>
              </button>
            ))}
          </div>

          <p className="tl-live" aria-live="polite">{live}</p>
        </div>
      </div>
    </div>
  );
}

/* ---------- shared pieces ---------- */

function ListBeat({ b }: { b: Beat }) {
  return (
    <li className={`tl-lbeat${b.hero ? " is-hero" : ""}`}>
      {/* the left rail carries the date AND the mark, so the vertical
          telling gets the same artefact the track does rather than
          being the poor relation phones actually see */}
      <div className="tl-lbeat-m">
        <span className="tl-lbeat-y">{b.year}</span>
        <BeatMark id={b.id} />
      </div>
      <div className="tl-lbeat-c">
        <h4 className="tl-lbeat-t">{b.title}</h4>
        <p className="tl-lbeat-b">{b.body}</p>
        {b.note ? <span className="tl-lbeat-n">{b.note}</span> : null}
      </div>
    </li>
  );
}

function EndPlate({ className, style }: { className: string; style?: CSSProperties }) {
  return (
    <div className={className} style={style}>
      <span className="tl-end-k">{END.kicker}</span>
      <blockquote className="tl-end-q">{END.quote}</blockquote>
      <div className="tl-end-sig">
        <span className="tl-end-then">{END.then}</span>
        <span className="tl-end-rule" aria-hidden="true" />
        <span className="tl-end-now">{END.now}</span>
      </div>
      <p className="tl-end-b">{END.body}</p>
      <span className="tl-end-f">{END.foot}</span>
    </div>
  );
}
