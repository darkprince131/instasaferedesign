"use client";

import { useMemo, useState } from "react";
import { ArrowRight } from "@phosphor-icons/react";

import { IzFinalCta } from "@/components/home2/IzFinalCta";

import { STORIES } from "./casestudies-data";
import {
  SECTOR_LABEL,
  USECASE_LABEL,
  type SectorKey,
  type Story,
  type UseCaseKey,
} from "./casestudies-types";

/* ============================================================
   CaseStudyHub — /case-studies.

   TWO ROWS OF FILTERS, NOT ONE, because two different readers arrive
   here. One is checking whether we have done this in THEIR SECTOR;
   the other has a PROBLEM (third-party access, on-premise, voice) and
   does not care whose logo is on it. A single merged row would make
   both of them read past their own filter to find it.

   ▸ THE GRID RENDERS UNFILTERED ON THE SERVER ◂ `useState` starts at
   "no filter", so the static export contains all eight cards and
   every link in the markup. That is not a nicety: the story pages
   have no other inbound link, so a grid assembled only after
   hydration would leave eight URLs reachable by nothing a crawler
   can follow. Filtering is a client-side narrowing of markup that
   already exists.

   ▸ `aria-pressed`, NOT `aria-selected` ◂ these are toggle buttons,
   not tabs — there is no tabpanel, and several can be on at once.
   The count line under the rows is `aria-live` so a screen-reader
   user hears the grid change; without it a filter press is silent.

   ▸ PLAIN CARDS, NOT BOOKCARDS ◂ BookCard's spine-and-cover metaphor
   says "this is a document you will read cover to cover". A proof
   grid is a set of claims to be scanned, so: hairline, --r-card,
   hover lifts the border. The three control marks on each card are
   `putInPlace[0..2].k` — the fastest way to see whether a story is
   about the control you came looking for.
   ============================================================ */

const SECTORS: SectorKey[] = [
  "bfsi",
  "it-bpm",
  "manufacturing",
  "logistics",
  "real-estate",
  "public-sector",
];

const USE_CASES: UseCaseKey[] = [
  "third-party",
  "remote-access",
  "device-trust",
  "sap-erp",
  "on-premise",
  "mfa",
  "voip",
  "agentless",
];

function Card({ story }: { story: Story }) {
  const marks = story.putInPlace.slice(0, 3).map((r) => r.k);
  return (
    <li className="izcs-card">
      {/* THE CHIP IS THE ONE PIECE OF TEXT ON THIS SITE THAT SITS OVER
          A PHOTOGRAPH, so it is measured rather than assumed. Sampling
          the chip's rectangle in each of the eight heroes after the 4:3
          cover crop: the accent text scores 1.46–3.77:1 against the
          darkest and lightest pixels behind it on paper, and 2.38–2.86:1
          on dark. Every one of the sixteen is under 4.5:1, and a
          gradient scrim over a photograph is not something this system
          does. So the chip carries an OPAQUE `--surface` background —
          the house treatment — and reads against a known colour instead
          of against whatever the crop happens to contain. */}
      <span className="izcs-card-media">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={story.images.hero.src}
          alt={story.images.hero.alt}
          width={1536}
          height={1024}
          loading="lazy"
          decoding="async"
          style={{ "--focus": `${story.images.hero.focus[0]}% ${story.images.hero.focus[1]}%` } as React.CSSProperties}
        />
        <span className="izcs-card-chip">{SECTOR_LABEL[story.sector[0]]}</span>
      </span>
      <h3 className="izcs-card-h">{story.headline}</h3>
      <p className="izcs-card-sub">{story.summary}</p>
      <ul className="izcs-marks">
        {marks.map((m) => (
          <li key={m}>{m}</li>
        ))}
      </ul>
      {/* The whole card is the target — the anchor stretches over it
          via `.izcs-card-cta::after`, so the visible label stays a
          link and the card does not need a click handler. */}
      <a className="izcs-card-cta" href={story.path}>
        Read the story
        <ArrowRight weight="bold" aria-hidden="true" />
      </a>
    </li>
  );
}

export function CaseStudyHub({ h1, sub }: { h1: string; sub: string }) {
  const [sectors, setSectors] = useState<SectorKey[]>([]);
  const [useCases, setUseCases] = useState<UseCaseKey[]>([]);

  const toggle = <T,>(list: T[], set: (v: T[]) => void, v: T) =>
    set(list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

  const shown = useMemo(
    () =>
      STORIES.filter(
        (s) =>
          (sectors.length === 0 || s.sector.some((x) => sectors.includes(x))) &&
          (useCases.length === 0 || s.useCases.some((x) => useCases.includes(x)))
      ),
    [sectors, useCases]
  );

  const filtered = sectors.length > 0 || useCases.length > 0;

  return (
    <>
      {/* ---------- head ---------- */}
      <section className="izcs-hubhead iz-railed">
        <div className="iz-wrap">
          <span className="izcs-hubey">Customers</span>
          <h1 className="izcs-hubh1">{h1}</h1>
          <p className="izcs-hubsub">{sub}</p>
        </div>
      </section>

      {/* ---------- filters + grid ---------- */}
      <section className="izso-sec iz-railed izcs-grid-sec" id="stories">
        <div className="iz-wrap">
          <div className="izcs-filters">
            <div className="izcs-filterrow">
              <span className="izcs-filterlab" id="cs-sector-lab">
                sector
                <i aria-hidden="true">_</i>
              </span>
              <div className="izcs-chips" role="group" aria-labelledby="cs-sector-lab">
                <button
                  type="button"
                  className="izcs-fchip"
                  aria-pressed={sectors.length === 0}
                  onClick={() => setSectors([])}
                >
                  All
                </button>
                {SECTORS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    className="izcs-fchip"
                    aria-pressed={sectors.includes(s)}
                    onClick={() => toggle(sectors, setSectors, s)}
                  >
                    {SECTOR_LABEL[s]}
                  </button>
                ))}
              </div>
            </div>

            <div className="izcs-filterrow">
              <span className="izcs-filterlab" id="cs-use-lab">
                what it solved
                <i aria-hidden="true">_</i>
              </span>
              <div className="izcs-chips" role="group" aria-labelledby="cs-use-lab">
                <button
                  type="button"
                  className="izcs-fchip"
                  aria-pressed={useCases.length === 0}
                  onClick={() => setUseCases([])}
                >
                  All
                </button>
                {USE_CASES.map((u) => (
                  <button
                    key={u}
                    type="button"
                    className="izcs-fchip"
                    aria-pressed={useCases.includes(u)}
                    onClick={() => toggle(useCases, setUseCases, u)}
                  >
                    {USECASE_LABEL[u]}
                  </button>
                ))}
              </div>
            </div>

            <p className="izcs-count" aria-live="polite">
              {shown.length} {shown.length === 1 ? "story" : "stories"}
              {filtered && (
                <button
                  type="button"
                  className="izcs-reset"
                  onClick={() => {
                    setSectors([]);
                    setUseCases([]);
                  }}
                >
                  Clear filters
                </button>
              )}
            </p>
          </div>

          <ul className="izcs-cards">
            {shown.map((s) => (
              <Card key={s.path} story={s} />
            ))}
          </ul>

          {shown.length === 0 && (
            <p className="izcs-empty">
              Nothing published against that combination yet. That does not mean it has not been done.{" "}
              <a data-cta="case_study_hub" href="/book-a-demo/">Ask us about your own case.</a>
            </p>
          )}
        </div>
      </section>

      {/* ---------- sector band ----------
          The industry pages, reachable from the hub for the reader who
          came for their vertical rather than for a story. Two of the
          eight stories have no matching industry page, which is why
          this band exists separately rather than being folded into
          each card's related rail. */}
      <section className="izcs-band iz-railed" aria-label="Sectors">
        <div className="iz-wrap">
          <p className="izcs-bandlab">
            by sector
            <i aria-hidden="true">_</i>
          </p>
          <ul className="izcs-bandrow">
            <li>
              <a href="/industries/banking/">Banking &amp; BFSI</a>
            </li>
            <li>
              <a href="/industries/insurance/">Insurance</a>
            </li>
            <li>
              <a href="/industries/it-ites/">IT &amp; ITES</a>
            </li>
            <li>
              <a href="/industries/bpo/">BPO</a>
            </li>
            <li>
              <a href="/industries/manufacturing/">Manufacturing</a>
            </li>
            <li>
              <a href="/industries/government-psu/">Government &amp; PSU</a>
            </li>
          </ul>
        </div>
      </section>

      <IzFinalCta
        reveal={false}
        title={
          <>
            Your story is the one <em>we have not written yet.</em>
          </>
        }
        sub="Bring the access problem you already have. A 30-minute walkthrough against your own applications, your own deployment model, your own auditors."
      />
    </>
  );
}
