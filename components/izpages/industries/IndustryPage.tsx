"use client";

import { ArrowRight, ArrowUpRight } from "@phosphor-icons/react";
import { ChatFaq } from "@/components/home2/ChatFaq";
import { IzProofGrid, CLAIMS } from "@/components/home2/IzProofGrid";
import { IzRelatedRail } from "@/components/home2/IzRelatedRail";
import { IzSpecTable } from "@/components/home2/IzSpecTable";
import { IzTrustBar } from "@/components/home2/IzTrustBar";
import { IzOutcomes } from "@/components/izpages/pro/IzOutcomes";
import { IzTestimonial } from "@/components/izpages/pro/IzTestimonial";
import { ARTIFACTS } from "@/components/izoutcomes/artifacts";
import { IzIndustryHero } from "@/components/scaffold/IzIndustryHero";
import { INDUSTRY_HERO } from "@/components/scaffold/industry-hero-data";
/* The band's photograph comes from the story it links to, not from a
   second copy of the path in industries-data: one file, one focus
   point, one alt sentence, wherever that story appears. */
import { CASE_STUDY } from "@/components/izpages/casestudies/casestudies-data";
import { CLEARED_QUOTES, type IndustryBody } from "./industries-data";
import "./industries.css";

/* ============================================================
   IndustryPage — ONE renderer for all eleven industry pages.

   Vol3 locks a single template across the vertical set (hero →
   regulatory strip → the sector's access problem → where InstaSafe
   lands → spec highlights → three outcomes → story band → stability
   strip → proof wall → FAQs → related), so there is one component and
   every difference lives in industries-data.tsx. If something here needs
   an `if (path === …)`, it belongs in the data instead.

   ▸ TWO HEROES, ONE H1 ◂ Eight pages have extracted plate art and
   render IzIndustryHero, which carries its own h1 AND its own proof
   rail. The other three (banking, bpo, healthcare-pharma) fall back
   to a copy of the scaffold hero using Vol3's hero lines. Exactly
   one of the two renders, so the page always has exactly one h1.

   ▸ THE REGULATORY STRIP IS NOT DUPLICATED ◂ On a plate-hero page
   the hero's marquee rail IS the regulatory strip — the regulators
   are already sliding across the bottom of the plate, and repeating
   them in a band directly underneath reads as a rendering bug. So
   the standalone strip renders ONLY on the three fallback pages.
   The plate pages' rail content lives in industry-hero-data.ts and
   was reconciled against Vol3's regulatory strips.

   ▸ THE SPEC TABLE IS THE LEDGER, THE LANDS LIST IS NOT ◂ "Where
   InstaSafe lands" is a mono key plus a paragraph plus an optional
   cross-reference link, and IzSpecTable's rows take plain strings —
   a link cannot go through them. So the lands ledger is local
   (`izin-lands`) and only the spec highlights use IzSpecTable.
   ============================================================ */

function slug(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export function IndustryPage({ path, body }: { path: string; body: IndustryBody }) {
  const hero = INDUSTRY_HERO[path];
  const Artifact = ARTIFACTS[body.outcomes.artifact];
  const quote = body.testimonial ? CLEARED_QUOTES[body.testimonial] : undefined;
  /* `?.` on both halves: a band may point at a story that has not been
     written yet, and a missing photograph must degrade to the copy-only
     band rather than throwing the page away. */
  const storyImage = body.story ? CASE_STUDY[body.story.href]?.images.hero : undefined;

  /* One or two cells of the shared fact wall carry this vertical's
     sharpest specs; the rest stay the platform defaults, which is what
     makes the wall read as one argument across eleven pages instead of
     eleven unrelated ones. */
  const claims = CLAIMS.map((c, i) => {
    const o = body.proof.claimOverrides.find((x) => x.at === i);
    return o ? o.claim : c;
  });

  return (
    <>
      {/* ---------- hero ---------- */}
      {hero ? (
        <>
          <IzIndustryHero data={hero} />
          {/* The hero's proof items, as a STATIC strip under the scene.
              They used to ride a marquee pinned to the hero's bottom
              edge and read as noise under the art; here they are the
              same hairline-cell grammar as the fallback page's
              regulatory strip, one line, no motion. */}
          <section className="izin-reg" id="regulatory" aria-label="Regulatory context">
            <div className="iz-wrap">
              <ul className="izin-reg-row">
                {hero.proof.map((r) => (
                  <li key={r} className="izin-reg-cell">
                    {r}
                    <i aria-hidden="true">_</i>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </>
      ) : (
        <>
          <section className="izsc-hero iz-railed">
            <div className="iz-wrap izsc-herowrap">
              <span className="izsc-eyebrow">{body.eyebrow}</span>
              <h1 className="izsc-h1">{body.h1}</h1>
              <p className="izsc-sub">{body.sub}</p>
              <div className="izsc-cta">
                <a data-cta="industry_page" className="izsc-btn izsc-btn--primary" href="/book-a-demo/">
                  Book a demo
                  <ArrowRight weight="bold" aria-hidden="true" />
                </a>
                <a className="izsc-btn" href="/platform/">
                  Explore the platform
                  <ArrowUpRight weight="bold" aria-hidden="true" />
                </a>
              </div>
            </div>
          </section>

          {/* The regulatory strip, in the hairline-cell grammar the plate
              pages get from their hero rail. Static here: with no plate
              behind it there is nothing for motion to sit on. */}
          <section className="izin-reg" aria-label="Regulatory context">
            <div className="iz-wrap">
              <ul className="izin-reg-row">
                {body.reg.map((r) => (
                  <li key={r} className="izin-reg-cell">
                    {r}
                    <i aria-hidden="true">_</i>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </>
      )}

      {/* ---------- the sector's access problem ---------- */}
      <section className="izin-answer iz-railed" id="the-problem">
        <div className="iz-wrap izin-answerwrap">
          <span className="izin-ey">The sector&rsquo;s access problem</span>
          <div className="izin-prose">
            {body.problem.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          {/* Manufacturing and Energy only. A bordered note, deliberately
              NOT a warning callout: saying what the product is not is a
              trust move with an audience that knows the difference, and
              dressing it as a caution would make an asset read as a
              disclaimer. */}
          {body.honestScope && (
            <aside className="izin-scope">
              <span className="izin-scope-lab">Honest scope</span>
              <p>{body.honestScope}</p>
            </aside>
          )}
        </div>
      </section>

      {/* ---------- where InstaSafe lands ---------- */}
      <section className="izin-lands iz-railed" id="where-it-lands">
        <div className="iz-wrap">
          <div className="izin-head">
            <span className="izin-ey">Where InstaSafe lands</span>
            <h2 className="izin-h2">
              The five or six places this actually <em>changes something.</em>
            </h2>
          </div>

          <ul className="izin-ledger">
            {body.lands.map((row) => {
              const RowIcon = row.Icon;
              return (
                <li className="izin-row" key={row.k}>
                  <span className="izin-k">
                    <RowIcon size={16} weight="regular" aria-hidden="true" />
                    {row.k}
                  </span>
                  <span className="izin-v">
                    {row.body}
                    {row.link && (
                      <a className="izin-xref" href={row.link.href}>
                        {row.link.title}
                        <ArrowUpRight weight="bold" aria-hidden="true" />
                      </a>
                    )}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* ---------- spec highlights ---------- */}
      <section className="izin-specs" id="spec-highlights">
        <div className="iz-wrap">
          <div className="izin-head">
            <span className="izin-ey">Spec highlights</span>
            <h2 className="izin-h2">
              The numbers this vertical <em>gets asked for.</em>
            </h2>
          </div>
          <IzSpecTable
            variant="ledger"
            label={`spec highlights _ ${slug(body.eyebrow)}`}
            rows={body.specs}
          />
        </div>
      </section>

      {/* ---------- three outcomes ----------
          One artifact per page and never the same type twice across the
          eleven — see docs/three-outcomes-rule.md and the assignment
          table in industries-data.tsx. */}
      <IzOutcomes
        side={body.outcomes.side}
        tag={body.outcomes.tag}
        title={body.outcomes.title}
        accentFrom={body.outcomes.accentFrom}
        sub={body.outcomes.sub}
        artifact={Artifact}
        outcomes={body.outcomes.items}
      />

      {/* ---------- story band ----------
          AFTER the outcomes, BEFORE the stability strip, and that beat
          is the whole point: the outcomes section claims what changes,
          the band shows who it changed for. The link to this sector's
          case study used to exist only as one card in the related rail
          at the bottom of the page — measured at 73–75% scroll depth on
          every vertical — which put the strongest asset on the page in
          its weakest slot.

          FOUR PAGES RENDER NOTHING HERE. fintech, education,
          healthcare-pharma and saas have no story in the set that is
          honestly theirs, and `body.story` is undefined for them, so
          the section omits itself rather than borrowing a customer.

          IT IS NOT ANOTHER RELATED CARD, and the markup says so: a
          full-width tinted band with its own hairlines, one h2-scale
          outcome line, and the marks in the same ledger grammar as the
          regulatory strip above. And it is WRAPPED — see the ChatFaq
          note further down for what happens on this page when a block
          goes in without `.iz-wrap`. */}
      {body.story && (
        <section className="izin-story iz-railed" id="customer-story" aria-label="Customer story">
          {/* TWO COLUMNS FROM 860px: copy left, the story's own hero
              photograph right, in the same plate chrome the story page
              gives it. The picture is the sector, not the product —
              a warehouse floor, a branch hall, a dealer's counter —
              which is the whole reason a band that used to be four
              lines of type now stops a scroll. Below 860 it is one
              column with the PHOTOGRAPH FIRST: on a phone the image is
              what says "this is somebody like you" before the reader
              decides whether to keep going. */}
          <div className="iz-wrap izin-storygrid">
            <div className="izin-storywrap">
              <span className="izin-ey">Proof &middot; {body.story.sector}</span>
              <h2 className="izin-story-h">{body.story.headline}</h2>
              <p className="izin-story-sub">{body.story.sub}</p>
            </div>

            {/* THE MARKS AND THE LINK ARE THEIR OWN ROW, spanning the
                whole band from 860px up, and that is why they are a
                sibling of the copy rather than the last two children
                of it. Inside the copy column they had ~560px to hold
                three mono cells, so "registered devices" and
                "application by application" wrapped to two lines on
                insurance and manufacturing — a ledger strip whose
                cells are different heights stops reading as a ledger.
                Across the full 1096px wrap each cell gets ~365px and
                every control name fits on its line. Under 860 the
                grid is one column and this simply follows the copy,
                which is the order it was always in. */}
            <div className="izin-storyfoot">
              <ul className="izin-story-marks">
                {body.story.marks.map((m) => (
                  <li key={m} className="izin-story-mark">
                    {m}
                    <i aria-hidden="true">_</i>
                  </li>
                ))}
              </ul>
              <a className="izin-story-link" href={body.story.href}>
                Read the story
                <ArrowRight weight="bold" aria-hidden="true" />
              </a>
            </div>

            {storyImage && (
              <div className="izin-storyplate">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={storyImage.src}
                  alt={storyImage.alt}
                  width={1536}
                  height={1024}
                  loading="lazy"
                  decoding="async"
                  style={{ "--focus": `${storyImage.focus[0]}% ${storyImage.focus[1]}%` } as React.CSSProperties}
                />
              </div>
            )}
          </div>
        </section>
      )}

      {/* ---------- stability strip ---------- */}
      <IzTrustBar />

      {/* ---------- proof wall ---------- */}
      <IzProofGrid
        eyebrow={body.proof.eyebrow}
        headline={body.proof.headline}
        claims={claims}
      />

      {/* ---------- testimonial ----------
          Only where one of the four cleared G2 quotes exists. T2 and T3
          could not be located verbatim, so five pages render nothing
          here rather than an approximation. See CLEARED_QUOTES. */}
      {quote && (
        <IzTestimonial
          customer="Verified on G2"
          quote={quote.quote}
          role={quote.name}
          org={quote.role}
          strip={{
            text: "Every review below is a verified G2 review, published as written.",
            label: "Read them on G2",
            href: "https://www.g2.com/products/instasafe-technologies-pvt-ltd-instasafe-ztaa/reviews",
          }}
        />
      )}

      {/* ---------- FAQs ----------
          ChatFaq RENDERS A BARE `div.cf` — it carries no section and no
          `.iz-wrap` of its own, so the caller owns the gutter. Every
          other page that uses it (endpoint, iam, vpn, posture, ztaa,
          sso, why, …) wraps it exactly like this; this page did not, and
          the whole block sat flush against both viewport edges while
          every neighbouring section stayed inset. Do not unwrap it. */}
      <section className="izin-faq iz-railed" id="faq">
        <div className="iz-wrap">
          <ChatFaq
            items={body.faqs}
            eyebrow="Sector FAQ"
            heading={
              <>
                {body.eyebrow}, <em>answered.</em>
              </>
            }
            sub="Tap a question. If yours is not here, a specialist for this sector can answer it."
            ctaHref="/book-a-demo/"
            ctaLabel="Talk to a specialist"
          />
        </div>
      </section>

      {/* ---------- related ---------- */}
      <section className="izin-related iz-railed">
        <div className="iz-wrap">
          <IzRelatedRail
            variant="cards"
            label={`related _ ${slug(body.eyebrow)}`}
            links={body.related}
          />
        </div>
      </section>
    </>
  );
}
