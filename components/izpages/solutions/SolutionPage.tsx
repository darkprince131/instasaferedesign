"use client";

import { ArrowRight, ArrowUpRight } from "@phosphor-icons/react";

import { ChatFaq } from "@/components/home2/ChatFaq";
import { IzAnswerStrip } from "@/components/home2/IzAnswerStrip";
import { IzFinalCta } from "@/components/home2/IzFinalCta";
import { IzProblemCards } from "@/components/home2/IzProblemCards";
import { IzRelatedRail } from "@/components/home2/IzRelatedRail";
import { IzSpecTable } from "@/components/home2/IzSpecTable";
import { IzOutcomes } from "@/components/izpages/pro/IzOutcomes";
import { ARTIFACTS } from "@/components/izoutcomes/artifacts";
import { SOLUTION_SCENES } from "@/components/usecases/solution-scenes";
import { DOCS_MAP, docsHref } from "@/lib/docs-map";

import { IzAccessMatrix } from "./IzAccessMatrix";
import { IzAside } from "./IzAside";
import { IzKeyedList } from "./IzKeyedList";
import type { SolutionSection, SolutionBody, SolutionHeroArt } from "./solutions-types";
import { IzDocNav } from "./IzDocNav";
import { emph } from "./Emph";

/* ============================================================
   SolutionPage — ONE renderer, fourteen bodies.

   The industry set is a locked template, so IndustryPage can hard-
   code its order. The solution set is not: a page is chosen by
   PREDICAMENT, and the master gives each one a different argument —
   a comparison table here, a five-step pattern there, an engine
   support ledger somewhere else. So a body is an ORDERED LIST of
   tagged sections and this is a switch over it. Variety comes from
   which kinds a page uses and in what order; consistency comes from
   every kind having exactly one layout. If something here needs an
   `if (path === …)` it belongs in the data instead.

   ▸ THE RENDERER OWNS THE GUTTER ◂ the library is split between
   components that carry their own `<section>` + `.iz-wrap`
   (IzProblemCards, IzOutcomes, IzFinalCta, the scene modules) and
   components that render a BARE element and expect the caller to
   inset them (IzAnswerStrip → div.izans, IzSpecTable → div.izst,
   ChatFaq → div.cf, IzRelatedRail → nav.izrr). The three new
   components here are deliberately in the second group. `Railed`
   below is the wrapper; anything not wrapped in it is wrapped
   already, and double-wrapping would double the gutter.

   ▸ EVERY SECTION IS AN ANCHOR ◂ hero CTAs are written as `#compare`
   in the master, so each section carries an id — the author's `id`
   where given, a slug of the heading otherwise.

   ▸ KNOWN LIBRARY LIMIT, recorded rather than worked around ◂
   IzAnswerStrip's `band` variant renders full-width with no proof
   slot: `variant === "band"` short-circuits before the two-column
   branch, so a band section's `slot` and `points` are dropped. Four
   pages in the build plan ask for band + slot. The fix belongs in
   IzAnswerStrip (a band layout that can carry a slot underneath),
   not in a cast here — the renderer passes the data through as
   authored so the gap stays visible.
   ============================================================ */

function slug(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

/** The inset shell every wrapless library component needs. */
function Railed({
  id,
  className,
  children,
}: {
  id?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={className ? `izso-sec iz-railed ${className}` : "izso-sec iz-railed"}>
      <div className="iz-wrap">{children}</div>
    </section>
  );
}

/** eyebrow · heading · sub, in the industry pages' head grammar. */
function Head({
  eyebrow,
  heading,
  emphasis,
  sub,
}: {
  eyebrow?: string;
  heading?: string;
  emphasis?: string;
  sub?: string;
}) {
  if (!heading && !eyebrow && !sub) return null;
  return (
    <div className="izso-head">
      {eyebrow && <span className="izso-ey">{eyebrow}</span>}
      {heading && (
        <h2 className="izso-h2">{emph(heading, emphasis)}</h2>
      )}
      {sub && <p className="izso-sub">{sub}</p>}
    </div>
  );
}

/** The h1, with the master's `highlight` substring taking the accent. */
function Headline({ text, highlight }: { text: string; highlight?: string }) {
  if (!highlight) return <>{text}</>;
  const at = text.indexOf(highlight);
  if (at < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, at)}
      <em className="izsc-hl">{highlight}</em>
      {text.slice(at + highlight.length)}
    </>
  );
}

/* ---------- the hero artwork ----------

   INTRINSIC SIZES, READ OFF THE FILES. The fourteen masters were trimmed
   individually and are NOT one ratio — 1.424 (devops) to 1.545 (m&a) —
   so a single hard-coded 3:2 would letterbox some and crop others. Each
   `<img>` carries its own width/height (no layout shift, correct
   `srcset` selection) and hands the stage its own ratio as `--izso-ar`.

   THE STAGE IS THE PICTURE, not a window onto it. The artist cut each
   scene off at the desk, and that cut is the composition: it has to land
   ON the hero's bottom edge so the section boundary reads as the frame.
   So the stage is sized to the artwork's own ratio and the artwork is
   never cropped — see `.izso-hero-stage` in solutions.css for the one
   formula that does it (width = min(column, cap × ratio)). Cropping the
   bottom to force a shorter stage was measured against all fourteen
   files and would cut through the laptop on most of them; every scene
   uses 87–100% of its own height. */
const HERO_ART_SIZE: Record<string, { w: number; h: number }> = {
  "clientless-remote-access": { w: 1536, h: 1024 },
  "vpn-alternative": { w: 1536, h: 1003 },
  "secure-remote-access": { w: 1536, h: 1024 },
  "third-party-access": { w: 1536, h: 1024 },
  byod: { w: 1536, h: 1003 },
  "secure-cloud-access": { w: 1536, h: 1024 },
  "devops-security": { w: 1458, h: 1024 },
  "secure-voip": { w: 1526, h: 1024 },
  "hybrid-work": { w: 1518, h: 1024 },
  "privileged-access": { w: 1528, h: 1003 },
  compliance: { w: 1489, h: 1018 },
  "mergers-acquisitions": { w: 1516, h: 981 },
  "legacy-apps": { w: 1484, h: 1004 },
  "database-access": { w: 1504, h: 1015 },
  "vdi-alternative": { w: 1501, h: 1015 },
};

function HeroArt({ art }: { art: SolutionHeroArt }) {
  /* A drawn hero rather than a rendered one. It gets the same grid
     column as a raster stage and none of the stage's machinery: no
     intrinsic ratio to honour, no dashed field behind it, and no crop
     on the hero's bottom edge, because the figure is complete rather
     than a scene cut off by the section boundary. */
  if ("node" in art) {
    const Node = art.node;
    return (
      <div className="izso-hero-node">
        <Node />
      </div>
    );
  }

  const size = HERO_ART_SIZE[art.slug];
  if (!size) return null;

  const src = `/solutions/hero/${art.slug}.webp`;
  const small = `/solutions/hero/${art.slug}-1024.webp`;

  return (
    <div
      className="izso-hero-stage"
      style={{
        "--izso-ar": (size.w / size.h).toFixed(4),
        "--izso-show": art.show ?? 0.66,
        "--izso-focus": art.focus ?? "0%",
      } as React.CSSProperties}
    >
      {/* the artwork is transparent, so the site's own dashed field sits
          behind it rather than a slab of flat paper — the same texture
          every panel on the page uses, at a fraction of its weight */}
      <span className="izso-hero-field iz-gridfield" aria-hidden="true" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        className="izso-hero-art"
        src={src}
        srcSet={`${small} 1024w, ${src} ${size.w}w`}
        /* the stage is capped at 560px tall, so its widest is roughly
           560 × ratio ≈ 860px on the wide layout and one grid column on
           the side layout — never the full 1200 wrap. `sizes` says that
           rather than 100vw, so a desktop at 1× fetches the 1024 file. */
        sizes={
          art.layout === "side"
            ? "(max-width: 899px) 92vw, (max-width: 1303px) 43vw, 516px"
            : "(max-width: 960px) 92vw, 860px"
        }
        width={size.w}
        height={size.h}
        alt={art.alt}
        /* the LCP element on all fourteen pages — eager, high priority,
           and deliberately NOT lazy */
        fetchPriority="high"
        decoding="async"
      />
    </div>
  );
}

function sectionId(s: SolutionSection, i: number): string {
  if ("id" in s && s.id) return s.id;
  if ("heading" in s && s.heading) return slug(s.heading);
  return `${s.kind}-${i}`;
}

export function SolutionPage({ path, body }: { path: string; body: SolutionBody }) {
  const { hero } = body;
  const Scenes = SOLUTION_SCENES[path];
  const docs = DOCS_MAP[path] ?? [];
  const key = slug(hero.eyebrow);

  const primary = hero.primary ?? { label: "Book a demo", href: "/book-a-demo/" };

  return (
    <div className={body.docNav ? "izso--tech" : undefined}>
      {/* The always-open contents rail, on the technical pages only.
          It is fixed in the left gutter rather than a layout column,
          so nothing below has to move to make room for it. */}
      {body.docNav && <IzDocNav items={body.docNav} />}

      {/* ---------- hero ----------
          Still the scaffold's `izsc-*` hero — same eyebrow chip, same h1
          size, same buttons — so a page that gains a bespoke body does
          not also gain a different hero on the same day. What is new is
          `.izso-hero` + `data-layout`, which adds the artwork stage and
          the two compositions it can take. Everything the new classes
          change is scoped under `.izso-hero`, so `.izsc-hero` on the
          other fifty-one scaffold routes is untouched.

          Without `hero.art` this renders exactly what it rendered
          before: one left-aligned column, the scaffold's own padding. */}
      <section
        className="izsc-hero izso-hero iz-railed"
        data-layout={hero.art?.layout}
        data-art={hero.art && "node" in hero.art ? "node" : undefined}
        data-align={hero.align}
      >
        <div className="iz-wrap izsc-herowrap izso-herowrap">
          <div className="izso-hero-copy">
            <span className="izsc-eyebrow">{hero.eyebrow}</span>
            <h1 className="izsc-h1">
              <Headline text={hero.h1} highlight={hero.highlight} />
            </h1>
            <p className="izsc-sub">{hero.sub}</p>
            <div className="izsc-cta">
              <a className="izsc-btn izsc-btn--primary" href={primary.href}>
                {primary.label}
                <ArrowRight weight="bold" aria-hidden="true" />
              </a>
              {hero.secondary && (
                <a className="izsc-btn" href={hero.secondary.href}>
                  {hero.secondary.label}
                  {/* `#compare` is an in-page jump, not a departure — a
                      diagonal arrow on it would promise another page. */}
                  {hero.secondary.href.startsWith("#") ? (
                    <ArrowRight weight="bold" aria-hidden="true" />
                  ) : (
                    <ArrowUpRight weight="bold" aria-hidden="true" />
                  )}
                </a>
              )}
            </div>
          </div>
          {/* A `side` node, and every raster, is a column IN the wrap. */}
          {hero.art && !(("node" in hero.art) && hero.art.layout === "wide") && (
            <HeroArt art={hero.art} />
          )}
        </div>

        {/* A `wide` node is the hero's GROUND, not a column in it: it is
            positioned over the whole section, edge to edge, and the copy
            sits on top of it. Rendering it inside `.iz-wrap` would inset
            it by the wrap's own gutter and cap it at the copy's width,
            which is exactly what a backdrop must not be. */}
        {hero.art && "node" in hero.art && hero.art.layout === "wide" && (
          <HeroArt art={hero.art} />
        )}
        {/* The edge the artwork lands on — see `.izso-hero-rule`. For a
            rendered scene that is the cut the artist made; for the drawn
            hero it is the ground its pedestal stands on. Both want it. */}
        {hero.art && <span className="izso-hero-rule" aria-hidden="true" />}
      </section>

      {/* ---------- the body, in the order the master wrote it ---------- */}
      {body.sections.map((s, i) => {
        const id = sectionId(s, i);

        switch (s.kind) {
          /* IzAnswerStrip renders a bare div.izans — wrapped. */
          case "answer":
            return (
              <Railed key={id} id={id} className="izso-answer">
                <IzAnswerStrip
                  variant={s.variant ?? "proof"}
                  eyebrow={s.eyebrow}
                  heading={s.heading}
                  headingEmphasis={s.headingEmphasis}
                  answer={s.answer}
                  facts={s.facts}
                  points={s.points}
                  long={s.long}
                  slot={s.slot}
                />
              </Railed>
            );

          /* IzSpecTable renders a bare div.izst — wrapped. */
          case "versus":
            return (
              <Railed key={id} id={id}>
                <Head heading={s.heading} emphasis={s.emphasis} sub={s.sub} />
                <IzSpecTable
                  variant="versus"
                  label={s.label ?? `compare _ ${key}`}
                  rows={s.rows}
                  usLabel={s.usLabel}
                  legacyLabel={s.legacyLabel}
                  footNote={s.footNote}
                />
              </Railed>
            );

          case "ledger":
            return (
              <Railed key={id} id={id}>
                <Head heading={s.heading} emphasis={s.emphasis} sub={s.sub} />
                <IzSpecTable
                  variant={s.variant ?? "ledger"}
                  label={s.label ?? `quick scan _ ${key}`}
                  rows={s.rows}
                  footNote={s.footNote}
                />
              </Railed>
            );

          /* The three new components are wrapless by design — wrapped. */
          case "keyed":
            return (
              <Railed key={id} id={id}>
                <Head heading={s.heading} emphasis={s.emphasis} sub={s.sub} />
                <IzKeyedList layout={s.layout} rows={s.rows} footNote={s.footNote} />
              </Railed>
            );

          case "matrix":
            return (
              <Railed key={id} id={id}>
                <Head heading={s.heading} emphasis={s.emphasis} sub={s.sub} />
                <IzAccessMatrix rows={s.rows} label={s.heading} />
              </Railed>
            );

          case "aside":
            return (
              <Railed key={id} id={id} className="izso-sec--tight">
                <IzAside label={s.label} text={s.text} href={s.href} />
              </Railed>
            );

          /* IzProblemCards carries its own section AND its own .iz-wrap.
             It takes no id, so a bare div holds the anchor — a second
             section with a second wrap would inset it twice. */
          case "cards":
            return (
              <div key={id} id={id}>
                <IzProblemCards
                  band={false}
                  heading={s.heading}
                  emphasis={s.emphasis}
                  headingTail={s.headingTail}
                  cards={s.cards.map((c) => ({ icon: c.Icon, title: c.title, body: c.body }))}
                />
              </div>
            );

          /* Each scene module owns `section.uc-section.iz-railed` and its
             own wrap, including the `use-cases` anchor — not wrapped. */
          case "scenes":
            return Scenes ? <Scenes key={id} /> : null;

          /* IzOutcomes owns its section and wrap — not wrapped. */
          case "outcomes":
            return (
              <IzOutcomes
                key={id}
                side={s.side}
                tag={s.tag}
                title={s.title}
                accentFrom={s.accentFrom}
                sub={s.sub}
                artifact={ARTIFACTS[s.artifact]}
                outcomes={s.items}
              />
            );

          /* ChatFaq renders a bare div.cf — wrapped. Do not unwrap it:
             the industry pages shipped it flush to both viewport edges
             exactly once, and that is the bug this comment prevents. */
          case "faq":
            return (
              <Railed key={id} id="faq" className="izso-faq">
                <ChatFaq
                  items={s.items}
                  eyebrow="FAQ"
                  heading={
                    s.heading ? (
                      <>{s.heading}</>
                    ) : (
                      <>
                        {hero.eyebrow.toLowerCase()}, <em>answered.</em>
                      </>
                    )
                  }
                  sub="Tap a question. If yours is not here, a specialist can answer it."
                  ctaHref="/book-a-demo/"
                  ctaLabel="Talk to a specialist"
                />
              </Railed>
            );

          /* IzRelatedRail renders a bare nav.izrr — wrapped. The docs
             cards are a SIBLING grid rather than four more rail links:
             the rail's card renders `href` as-is with no target/rel and
             no external mark, so a docs link inside it would open the
             documentation in place of the page the reader is evaluating,
             with nothing on the card to warn them. Same radius, same
             hairline, same kicker treatment — see `.izso-docs` — so the
             two grids read as one block with two kinds of destination. */
          case "related":
            return (
              <Railed key={id} className="izso-related">
                <IzRelatedRail variant="cards" label={`related _ ${key}`} links={s.links} />
                {docs.length > 0 && (
                  <div className="izso-docs">
                    <p className="izso-docs-lab">
                      documentation
                      <i aria-hidden="true">_</i>
                    </p>
                    <div className="izso-docs-grid">
                      {docs.map((d) => (
                        <a
                          key={d.url}
                          className="izso-doc"
                          href={docsHref(d.url, path)}
                          target="_blank"
                          rel="noopener"
                        >
                          <span className="izso-doc-kind">docs</span>
                          <span className="izso-doc-title">
                            {d.label}
                            <i aria-hidden="true">↗</i>
                          </span>
                          <span className="izso-doc-desc">docs.instasafe.com, opens in a new tab</span>
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </Railed>
            );

          /* IzFinalCta owns its own section. `reveal={false}` is not
             optional here: the reveal choreography needs Home2's
             useSectionReveals(), which this page does not mount, and
             without it the whole panel sits at opacity 0 forever. */
          case "cta":
            return (
              <IzFinalCta
                key={id}
                reveal={false}
                title={
                  <>{emph(s.title, s.emphasis)}</>
                }
                sub={s.sub}
              />
            );

          case "node":
            /* A node that brings its own section and wrap gets neither
               from here. Keyed on the id so the list key is stable
               either way. */
            if (s.bare) {
              return (
                <div key={id} id={s.id} className="izso-bare">
                  {s.node}
                </div>
              );
            }
            return (
              <Railed key={id} id={s.id} className="izso-built">
                {s.node}
              </Railed>
            );
          default:
            return null;
        }
      })}
    </div>
  );
}
