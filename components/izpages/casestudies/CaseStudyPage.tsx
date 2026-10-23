"use client";

import { ArrowRight, ArrowUpRight } from "@phosphor-icons/react";

import { IzFinalCta } from "@/components/home2/IzFinalCta";
import { IzRelatedRail } from "@/components/home2/IzRelatedRail";
import { ARTIFACTS } from "@/components/izoutcomes/artifacts";
import { IzOutcomes } from "@/components/izpages/pro/IzOutcomes";
import { IzTestimonial } from "@/components/izpages/pro/IzTestimonial";
import { emph } from "@/components/izpages/solutions/Emph";
import { IzKeyedList } from "@/components/izpages/solutions/IzKeyedList";
import { docsHref } from "@/lib/docs-map";

import { CsScreenFigure, DETAIL_SCREENS, detailKey } from "./CsScreenFigure";
import { SECTOR_LABEL, type Story } from "./casestudies-types";

/* ============================================================
   CaseStudyPage — ONE renderer, eight stories.

   The opposite decision to SolutionPage, on purpose. A solution page
   argues a different way each time, so its body is an ordered list of
   tagged sections and the renderer is a switch. A case study always
   answers the same four questions in the same order — who they are,
   what was in the way, what was put in place, what changed — so the
   order is HARD-CODED here and every difference lives in
   casestudies-data.tsx, the way IndustryPage handles its locked
   template. If something in here needs an `if (path === …)`, it
   belongs in the data.

   ▸ NOTHING IS FORKED ◂ the head grammar (`.izso-head` / `.izso-ey` /
   `.izso-h2`), the keyed list, and the docs cards are the solution
   pages' components and classes, used as they are. Two page families
   sharing one treatment is what makes them read as one site; a
   `.izcs-head` that was a copy of `.izso-head` with a different
   prefix is how they drift apart six months later. `.izcs-*` exists
   only for what is genuinely new here: the hero band and its profile
   card, the situation prose, the three photo figures, and the hub's
   cards.

   ▸ THE PHOTOGRAPHS ARE DATA ◂ three per story in `images`, each with
   a focus point that drives `object-position`. Nothing here decides
   what a picture shows or where it is cropped — see StoryImage in
   casestudies-types.ts. TEXT NEVER SITS ON A PHOTOGRAPH on this page
   type: contained plates, captions underneath, no scrim.

   ▸ THE RENDERER OWNS THE GUTTER ◂ same split as SolutionPage.
   IzKeyedList and IzRelatedRail render bare elements and are wrapped
   in `Railed`; IzOutcomes, IzTestimonial and IzFinalCta carry their
   own section and wrap and are NOT wrapped, or the gutter doubles.

   ▸ THE TWO CLAIMS IN THE HERO ◂ the headline says what changed and
   the profile card says who it changed for. Neither carries a number:
   the old pages led on headcounts nobody has re-approved, and those
   live in `metrics` with `cleared: false` where nothing reads them.
   See the guardrail note in casestudies-data.tsx.

   ▸ REVEAL IS OFF ◂ IzFinalCta's reveal choreography needs Home2's
   useSectionReveals(), which this page does not mount. Without
   `reveal={false}` the whole closing panel sits at opacity 0 forever
   — the ZTNA-page bug, recorded in IzFinalCta itself.
   ============================================================ */

/** The inset shell every wrapless library component needs. Same shape
    as SolutionPage's, and deliberately reusing `.izso-sec` so the
    section rhythm on a story matches the section rhythm on a solution
    page — including the `+ .izso-sec` rule that tightens two data
    blocks back to back, which is exactly the in-the-way → put-in-place
    pair below. */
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

/** eyebrow · heading · sub, in the shared head grammar. */
function Head({ eyebrow, heading, emphasis, sub }: { eyebrow?: string; heading: string; emphasis?: string; sub?: string }) {
  return (
    <div className="izso-head">
      {eyebrow && <span className="izso-ey">{eyebrow}</span>}
      <h2 className="izso-h2">{emph(heading, emphasis)}</h2>
      {sub && <p className="izso-sub">{sub}</p>}
    </div>
  );
}

/** The h1, with the story's `highlight` substring taking the accent
    where it actually sits — appending it would print it twice. */
function Headline({ text, highlight }: { text: string; highlight?: string }) {
  if (!highlight) return <>{text}</>;
  const at = text.indexOf(highlight);
  if (at < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, at)}
      <em>{highlight}</em>
      {text.slice(at + highlight.length)}
    </>
  );
}

const DEPLOYMENT_LABEL: Record<Story["profile"]["deployment"], string> = {
  cloud: "Cloud",
  "on-premise": "On-premise",
  hybrid: "Hybrid",
};

/** `object-position` from the image's focus point. One file serves the
    4:3 plate, the 21:9 strip, the 4:3 card and the 16:9 thumb, and this
    is the only thing keeping the subject inside all four crops. */
function focusStyle(focus: [number, number]) {
  return { "--focus": `${focus[0]}% ${focus[1]}%` } as React.CSSProperties;
}

export function CaseStudyPage({ story }: { story: Story }) {
  const { profile, outcomes, images } = story;
  const screens = DETAIL_SCREENS[detailKey(images.detail.src)];

  return (
    <>
      {/* ---------- hero band ----------
          `.iz-railed` so the dashed rails run behind it like every
          other opening band on the site. The h1 is the OUTCOME; the
          sector chip above it is how a reader decides in one glance
          whether this story is theirs. */}
      <section className="izcs-hero iz-railed">
        <div className="iz-wrap izcs-herowrap">
          <div className="izcs-herolead">
            <span className="izcs-chip">{SECTOR_LABEL[story.sector[0]]}</span>
            <h1 className="izcs-h1">
              <Headline text={story.headline} highlight={story.highlight} />
            </h1>
            <p className="izcs-summary">{story.summary}</p>
            <div className="izcs-cta">
              <a data-cta="case_study_page" className="izsc-btn izsc-btn--primary" href="/book-a-demo/">
                Book a demo
                <ArrowRight weight="bold" aria-hidden="true" />
              </a>
              <a className="izsc-btn" href="/case-studies/">
                All customer stories
                <ArrowRight weight="bold" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* ---------- the media column ----------
              THE PHOTO PLATE AND THE PROFILE CARD ARE ONE COMPOSITION.
              The plate is contained rather than full-bleed and no text
              ever sits on it — the industry pages already own the
              full-bleed immersive hero, and text over photography on
              paper would need a scrim this system does not have. The
              card is 78% of the column and left-aligned, so it covers
              the plate's lower-LEFT corner only and the photograph's
              right edge stays visible past it — a card the full width
              of the plate reads as a photo header, not as a
              photograph. Under 900px both the overlap and the inset
              are removed and the plate simply sits above the card.

              THIS IMAGE IS THE LCP, and it is measured, not assumed:
              at the first geometry (1.35fr column, 3:2) the h1 beat it
              on seven of the eight story pages. Eager, high fetch
              priority, and width/height attributes so the box is
              reserved before the file arrives — a lazy hero here would
              be a layout shift and a late paint on every story page.
              The attributes carry the master's own 3:2; the 4:3 of the
              plate is reserved by `.izcs-plate`'s aspect-ratio and
              cropped by `object-fit` around `--focus`. */}
          <div className="izcs-heroaside">
            <div className="izcs-plate">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={images.hero.src}
                alt={images.hero.alt}
                width={1536}
                height={1024}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                style={focusStyle(images.hero.focus)}
              />
            </div>

            {/* The profile card — hairline and --surface, mono labels.
                Facts a reader checks before reading: is this my sector,
                my shape, my deployment model. The product rows link out
                because "Device Posture Check" is a claim the reader is
                entitled to go and verify. */}
            <aside className="izcs-profile" aria-label="Customer profile">
              <p className="izcs-profile-lab">
                customer profile
                <i aria-hidden="true">_</i>
              </p>
              <dl className="izcs-profile-rows">
                <div className="izcs-profile-row">
                  <dt>Sector</dt>
                  <dd>{profile.sector}</dd>
                </div>
                <div className="izcs-profile-row">
                  <dt>Footprint</dt>
                  <dd>{profile.footprint}</dd>
                </div>
                <div className="izcs-profile-row">
                  <dt>Geography</dt>
                  <dd>{profile.geography}</dd>
                </div>
                <div className="izcs-profile-row">
                  <dt>Deployment</dt>
                  <dd>{DEPLOYMENT_LABEL[profile.deployment]}</dd>
                </div>
              </dl>
              <p className="izcs-profile-lab izcs-profile-lab--2">
                in use
                <i aria-hidden="true">_</i>
              </p>
              <ul className="izcs-products">
                {profile.products.map((p) => (
                  <li key={p.href}>
                    <a className="izcs-product" href={p.href}>
                      {p.label}
                      <ArrowUpRight weight="bold" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </div>
      </section>

      {/* ---------- the situation ----------
          Plain prose, measure-capped. The first paragraph must be
          readable by someone who does not know what ZTNA stands for;
          the old pages opened on "Server blackening leveraged to
          conceal…" and lost that reader in a line. */}
      <Railed id="the-situation" className="izcs-situation">
        <Head eyebrow="The situation" heading="Where they started." />

        {/* The wide editorial figure, between the heading and the prose
            — the place the problem lived, before a word about it.

            NO VISIBLE CAPTION. There used to be one, carrying the alt
            sentence under the picture. The user read it as a generation
            prompt — which, in register, it was — and had it removed on
            2026-09-06. The alt stays (every image on this site carries
            one) and is now a short noun phrase, not a scene description. */}
        <figure className="izcs-fig izcs-fig--wide">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={images.situation.src}
            alt={images.situation.alt}
            width={1536}
            height={1024}
            loading="lazy"
            decoding="async"
            style={focusStyle(images.situation.focus)}
          />
        </figure>

        <div className="izcs-prose">
          {story.situation.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </Railed>

      {/* ---------- what was in the way ----------
          A GRID, because these constraints all applied at once. A rail
          here would assert an order the deployment did not have. */}
      <Railed id="in-the-way">
        <Head eyebrow="The problem" heading="What was in the way." />
        <IzKeyedList layout="grid" rows={story.inTheWay} />
      </Railed>

      {/* ---------- what was put in place ----------
          A RAIL, because this one IS an order — and every row links to
          the platform page that documents the control it names. */}
      <Railed id="put-in-place">
        <Head
          eyebrow="The build"
          heading="What was put in place."
          sub="Each control below has its own page. If a row makes a claim, the link is where you check it."
        />
        {/* The rail keeps the argument; the portrait beside it is the
            MOMENT THE CONTROL HAPPENS — a hand, a device, no interface.
            It is a 40% column only from 1100px, where the rail's
            240px key column still leaves a readable measure; below
            that the figure stacks ABOVE the rail rather than under it,
            so a phone reader meets the moment before the list. */}
        <div className="izcs-build">
          <div className="izcs-build-rail">
            <IzKeyedList layout="rail" rows={story.putInPlace} />
          </div>
          {/* THE SCREEN IN THIS PHOTOGRAPH IS BLANK ON PURPOSE. Six of
              the eight were shot with a matte screen so the product
              could be registered onto the glass — see CsScreenFigure.
              A story with no sidecar (the screen out of frame, or too
              small to hold anything) keeps the plain figure and stays
              honestly blank; there is no third state.

              minWidth 72, not the kit's 90: measured on the built page,
              the banking phone at 78px rendered its three rows and status
              cleanly, while the government phone at 57px wrapped and
              truncated. The floor sits between those two readings. */}
          {screens ? (
            <CsScreenFigure image={images.detail} sidecar={screens.sidecar} screens={screens.screens} minWidth={72} />
          ) : (
            <figure className="izcs-fig izcs-fig--detail">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={images.detail.src}
                alt={images.detail.alt}
                width={1122}
                height={1402}
                loading="lazy"
                decoding="async"
                style={focusStyle(images.detail.focus)}
              />
            </figure>
          )}
        </div>
      </Railed>

      {/* ---------- three outcomes ---------- */}
      <IzOutcomes
        side={outcomes.side}
        tag={outcomes.tag}
        title={outcomes.title}
        accentFrom={outcomes.accentFrom}
        sub={outcomes.sub}
        artifact={ARTIFACTS[outcomes.artifact]}
        outcomes={outcomes.items}
      />

      {/* ---------- the quote ----------
          `customer` is the SECTOR, never a company: the stories are
          anonymous by contract. The hand-off strip goes back to the
          hub rather than to a download, because the reader who just
          finished one story wants the one next to it. */}
      <IzTestimonial
        customer={SECTOR_LABEL[story.sector[0]]}
        quote={story.quote.text}
        role={story.quote.role}
        org={story.quote.org}
        strip={{
          text: "Seven more stories, filtered by sector and by the problem they started with.",
          label: "All customer stories",
          href: "/case-studies/",
        }}
      />

      {/* ---------- related + docs ----------
          Markup for markup with SolutionPage's related block. The docs
          cards are a SIBLING grid rather than four more rail links:
          IzRelatedRail renders `href` as-is with no target/rel and no
          external mark, so a docs link inside it would replace the page
          the reader is evaluating with nothing on the card to warn
          them. Same radius, same hairline — see `.izso-docs`. */}
      {/* `izcs-related` adds nothing but the two-up docs grid: a story
          carries two cards where a solution page carries three, and
          two cards in a three-column grid read as a missing card. */}
      <Railed className="izso-related izcs-related">
        <IzRelatedRail variant="cards" label={`related _ ${story.slug.toLowerCase()}`} links={story.related} />
        {story.docs.length > 0 && (
          <div className="izso-docs">
            <p className="izso-docs-lab">
              documentation
              <i aria-hidden="true">_</i>
            </p>
            <div className="izso-docs-grid">
              {story.docs.map((d) => (
                <a
                  key={d.url}
                  className="izso-doc"
                  href={docsHref(d.url, story.path)}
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

      <IzFinalCta reveal={false} title={<>{emph(story.cta.title, story.cta.emphasis)}</>} sub={story.cta.sub} />
    </>
  );
}
