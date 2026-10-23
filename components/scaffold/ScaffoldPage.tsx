"use client";

import { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight, type Icon } from "@phosphor-icons/react";
import {
  Buildings,
  ChartLineUp,
  Cube,
  Fingerprint,
  GitBranch,
  GlobeHemisphereEast,
  Lightning,
  PuzzlePiece,
  Scales,
  ShieldCheck,
  Sparkle,
} from "@phosphor-icons/react";
import { IzNav } from "@/components/home2/IzNav";
import { IzFooterGrid } from "@/components/home2/IzFooterGrid";
import { IzWalkthroughDial } from "@/components/scaffold/IzWalkthroughDial";
import { IzIndustryHero } from "./IzIndustryHero";
import { INDUSTRY_HERO } from "./industry-hero-data";
import { IndustryPage } from "@/components/izpages/industries/IndustryPage";
import { INDUSTRY_BODY } from "@/components/izpages/industries/industries-data";
import { SolutionPage } from "@/components/izpages/solutions/SolutionPage";
import { SOLUTION_BODY } from "@/components/izpages/solutions/solutions-data";
import { CaseStudyHub } from "@/components/izpages/casestudies/CaseStudyHub";
import { CaseStudyPage } from "@/components/izpages/casestudies/CaseStudyPage";
import { CASE_STUDY } from "@/components/izpages/casestudies/casestudies-data";
import { SOLUTION_SCENES } from "@/components/usecases/solution-scenes";
import { izFontVars } from "@/lib/iz-fonts";
import type { PageDef, PageKind } from "@/lib/site";

/* ============================================================
   ScaffoldPage — every SEO URL that has not been bespoke-built yet.

   All 51 records in lib/site.ts render through here, so this is the
   page a visitor lands on for most of the site. It is now on the `.iz`
   orange design system — same nav, tokens, rails and footer as the
   built pages — so no URL looks like it belongs to a different
   product while it waits its turn.

   THIS IS A BASE, NOT A PLACEHOLDER. Hero, capability grid and CTA are
   real and finished; building a page "from the inside" means replacing
   the middle with bespoke sections, not rebuilding the shell.

   Theme boilerplate matches IzPlatformPage / ZtnaPage / IzSolutionsPage
   exactly, including the shared `is-theme` storage key, so a visitor
   who picked dark elsewhere keeps it here.
   ============================================================ */

type Theme = "dark" | "paper";

const KIND_ICON: Record<PageKind, Icon> = {
  platform: ShieldCheck,
  solution: Lightning,
  industry: Buildings,
  compare: Scales,
  resource: Sparkle,
  company: GlobeHemisphereEast,
  integration: PuzzlePiece,
  feature: Cube,
  legal: GitBranch,
};

const KIND_LABEL: Record<PageKind, string> = {
  platform: "Capabilities",
  solution: "What you get",
  industry: "How InstaSafe helps",
  compare: "The difference",
  resource: "Key ideas",
  company: "Highlights",
  integration: "What's enforced",
  feature: "How it works",
  legal: "On this page",
};

/** Fallback capability trios when a page record carries no points. */
function fallbackPoints(kind: PageKind): { h: string; p: string }[] {
  switch (kind) {
    case "integration":
      return [
        { h: "Identity & MFA", p: "Layer SSO, MFA and directory identity in front of the app." },
        { h: "Device posture", p: "Only trusted, compliant devices reach the application." },
        { h: "Recorded & governed", p: "Contextual access rules with full session logging." },
      ];
    case "compare":
      return [
        { h: "Inbuilt identity stack", p: "MFA, SSO and IdP are built into the platform." },
        { h: "On-premise option", p: "Full-stack deployment in your own data centre." },
        { h: "One console", p: "Network, app, device and session control in one place." },
      ];
    case "company":
      return [
        { h: "BFSI to government", p: "Built for regulated sectors: banking, government, logistics and IT/ITES." },
        { h: "Privacy by architecture", p: "Split plane: your traffic goes device to app and never transits us." },
        { h: "Gartner-recognised", p: "Representative Vendor in the ZTNA category." },
      ];
    default:
      return [
        { h: "Privacy first", p: "Traffic goes device-to-app and never routes through our machines." },
        { h: "One platform", p: "ZTNA, identity, MFA, device trust and session recording in one console." },
        { h: "Cloud or on-prem", p: "The same policy engine wherever your data has to live." },
      ];
  }
}

const POINT_ICONS: Icon[] = [Fingerprint, ShieldCheck, ChartLineUp, Cube, GitBranch, Lightning];

/** Accents the words listed in `highlight`, matched whole and case-insensitively. */
function Headline({ text, highlight }: { text: string; highlight?: string[] }) {
  if (!highlight?.length) return <>{text}</>;
  const set = new Set(highlight.map((w) => w.toLowerCase().replace(/[.,]$/, "")));
  return (
    <>
      {text.split(/(\s+)/).map((tok, i) => {
        const bare = tok.toLowerCase().replace(/[.,]$/, "");
        return set.has(bare) ? (
          <em key={i} className="izsc-hl">
            {tok}
          </em>
        ) : (
          <span key={i}>{tok}</span>
        );
      })}
    </>
  );
}

/* SOLUTION_SCENES moved to components/usecases/solution-scenes.ts when
   SolutionPage became its second importer — ScaffoldPage imports
   SolutionPage, so SolutionPage could not import back from here. */

export function ScaffoldPage({ page }: { page: PageDef }) {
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

  const Lead = KIND_ICON[page.kind];
  const points = page.points ?? fallbackPoints(page.kind);


  /* An industry page with a bespoke body renders IndustryPage for
     everything between the nav and the closing CTA — hero, regulatory
     strip, plain answer, lands ledger, spec highlights, outcomes, trust
     bar, proof wall, testimonial, FAQ and related. It supersedes the
     generic hero and the capability grid, which is the whole point: a
     built page should not carry the scaffold's fallback trio underneath
     its own use cases.

     The shell either side is untouched — same nav, same theme wiring,
     same closing CTA, same footer — so a visitor never sees a page that
     belongs to a different site.

     `industryHero` still exists separately because a plate-hero page
     with NO body data would keep the old behaviour. Today all eleven
     have bodies and ten have plates; healthcare-pharma is the one that
     renders IndustryPage with its fallback hero. */
  const industryBody = page.kind === "industry" ? INDUSTRY_BODY[page.path] : undefined;
  const industryHero = page.kind === "industry" ? INDUSTRY_HERO[page.path] : undefined;

  /* A solution page that has had its use cases drawn renders them under
     the capability grid. The grid stays: it says what the platform is,
     and the scenes say where it turns up — the two are not the same
     claim, which is why this does NOT follow the industry branch in
     replacing it. One entry per built page; the rest of the catalogue
     is unaffected. */
  const SolutionScenes = page.kind === "solution" ? SOLUTION_SCENES[page.path] : undefined;

  /* A solution page with a bespoke body renders SolutionPage for
     EVERYTHING between the nav and the footer — hero, its ordered
     sections, and its own closing IzFinalCta. It supersedes the
     scaffold hero, the capability grid, the scenes (its body carries a
     `scenes` section of its own), the hub tiles and the generic closing
     CTA, for the same reason the industry branch does: a page that has
     been written should not also carry the fallback trio and a second
     close underneath its own argument.

     This is one branch further than the industry one, which keeps the
     scaffold close. A solution body ends on IzFinalCta by contract, and
     two closing CTAs in a row is the one thing a reader notices. */
  const solutionBody = SOLUTION_BODY[page.path];
  /* Since 2026-09-06 the body map is keyed by PATH and not gated by
     kind: a guide, a company page, a platform page and the legal set
     all take the same renderer (data-d.tsx). A page is built the day
     it has a body, whatever the registry calls it. */

  /* The customer stories, and the hub they hang off. Both take the
     solution branch's shape rather than the industry branch's: they
     end on their own IzFinalCta, so the scaffold's closing CTA would
     be a second close in a row — the one thing a reader notices.

     The hub is matched by PATH, not by `kind`. All seven stories and
     the hub are registered as kind "industry" (they were scaffolded
     before /industries/* existed), so keying off the kind here would
     also catch the eleven real industry pages. The path is the honest
     discriminator, and CASE_STUDY is the registry of what has been
     written — a story with no entry keeps the scaffold body. */
  const isCaseStudyHub = page.path === "/case-studies";
  const caseStudy = CASE_STUDY[page.path];

  return (
    <div className={`iz ${izFontVars}`} data-theme={theme} data-system="orange">
      {/* Plate heroes own the first screen: the bar floats transparent
          over them with white ink on both themes (the field is dark on
          both), and turns solid once the page scrolls. */}
      <IzNav
        theme={theme}
        onThemeChange={onThemeChange}
        overlay={!!industryHero}
        overlayInk={industryHero ? "light" : undefined}
      />

      {/* ---------- body ----------
          An industry page with bespoke content replaces the hero AND the
          capability grid: the grid is the scaffold's fallback trio, and
          leaving it under a page that already enumerates its own use
          cases would say the same thing twice, more weakly the second
          time. Everything outside this branch — nav, closing CTA,
          footer, theme wiring — is identical either way. */}
      {isCaseStudyHub ? (
        <CaseStudyHub h1={page.h1} sub={page.sub} />
      ) : caseStudy ? (
        <CaseStudyPage story={caseStudy} />
      ) : solutionBody ? (
        <SolutionPage path={page.path} body={solutionBody} />
      ) : (
        <>
      {industryBody ? (
        <IndustryPage path={page.path} body={industryBody} />
      ) : (
        <>
        {/* ---------- hero ----------
            The industry variant carries its own h1, so only one of these
            two ever renders — the page keeps exactly one h1. */}
        {industryHero ? (
          <IzIndustryHero data={industryHero} />
        ) : (
          <section className="izsc-hero iz-railed">
            <div className="iz-wrap izsc-herowrap">
              <span className="izsc-eyebrow">
                <Lead weight="regular" aria-hidden="true" />
                {page.eyebrow}
              </span>
              <h1 className="izsc-h1">
                <Headline text={page.h1} highlight={page.highlight} />
              </h1>
              <p className="izsc-sub">{page.sub}</p>
              <div className="izsc-cta">
                <a data-cta="scaffold_page_hero" className="izsc-btn izsc-btn--primary" href="/book-a-demo/">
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
        )}

        {/* ---------- capability grid ---------- */}
        <section className="izsc-points iz-railed">
          <div className="iz-wrap">
            <div className="izsc-head">
              <span className="izsc-kicker">{KIND_LABEL[page.kind]}</span>
              <h2 className="izsc-h2">
                Built on the same policy engine: network, identity, device and session in{" "}
                <em>one place.</em>
              </h2>
            </div>
            <ul className="izsc-grid">
              {points.map((it, i) => {
                const PointIcon = POINT_ICONS[i % POINT_ICONS.length];
                return (
                  <li className="izsc-point" key={it.h}>
                    <span className="izsc-point-ic" aria-hidden="true">
                      <PointIcon weight="regular" />
                    </span>
                    <h3>{it.h}</h3>
                    <p>{it.p}</p>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* ---------- drawn use cases ---------- */}
        {SolutionScenes ? <SolutionScenes /> : null}

        {/* ---------- hub tiles ----------
            Only hub-shaped records carry `tiles`; everything else skips
            this section entirely. Destinations here are often off-site
            (meetups, external programmes), so each tile states where it
            goes rather than implying another page of this site. */}
        {page.tiles?.length ? (
          <section className="izsc-tiles iz-railed">
            <div className="iz-wrap">
              <div className="izsc-head">
                <span className="izsc-kicker">Also here</span>
                <h2 className="izsc-h2">
                  More from <em>Resources.</em>
                </h2>
              </div>
              <ul className="izsc-tilegrid">
                {page.tiles.map((t) => {
                  const external = t.href.startsWith("http");
                  return (
                    <li className="izsc-tile" key={t.href}>
                      <h3>{t.h}</h3>
                      <p>{t.p}</p>
                      <span className="izsc-tile-links">
                        <a className="izsc-tile-cta" href={t.href}>
                          {t.cta}
                          {external ? (
                            <ArrowUpRight weight="bold" aria-hidden="true" />
                          ) : (
                            <ArrowRight weight="bold" aria-hidden="true" />
                          )}
                        </a>
                        {t.altHref && t.altLabel && (
                          <a className="izsc-tile-alt" href={t.altHref}>
                            {t.altLabel}
                          </a>
                        )}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </section>
        ) : null}
        </>
      )}

      {/* ---------- closing CTA ----------
          Inside the non-solution branch: a solution body ends on its own
          IzFinalCta, and stacking this one under it would close the page
          twice. Industry and scaffold pages are unchanged. */}
      <section className="izsc-close iz-railed">
        <div className="iz-wrap izsc-closewrap">
          <div className="izsc-closecopy">
            <h2 className="izsc-h2">
              See it running against <em>your own apps.</em>
            </h2>
            <p className="izsc-sub">
              A 30-minute walkthrough, tailored to your stack and deployment: cloud, on-premise or hybrid.
            </p>
            <a data-cta="scaffold_page_final" className="izsc-btn izsc-btn--primary" href="/book-a-demo/">
              Book a demo
              <ArrowRight weight="bold" aria-hidden="true" />
            </a>
          </div>
          {/* the thirty minutes the line above promises, drawn — the
              right half of this band was empty next to every other
              page's closing field (2026-09-06) */}
          <div className="izsc-closeart">
            <IzWalkthroughDial />
          </div>
        </div>
      </section>
        </>
      )}

      <IzFooterGrid />
    </div>
  );
}
