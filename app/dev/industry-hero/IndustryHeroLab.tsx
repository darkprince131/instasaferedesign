"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { IzNav } from "@/components/home2/IzNav";
import { IzIndustryHero, type HeroCta, type HeroInk, type HeroPaper, type HeroVariant } from "@/components/scaffold/IzIndustryHero";
import "@/components/izpages/industries/industries.css";
import { INDUSTRY_HERO } from "@/components/scaffold/industry-hero-data";
import { izFontVars } from "@/lib/iz-fonts";
import "@/components/home2/iz-system.css";
import "@/components/home2/home2.css";
import "@/components/home2/izgrid.css";

type Theme = "dark" | "paper";
const VARIANTS: HeroVariant[] = ["ember", "mono", "sheet"];

/* One hero, one theme, one variant per URL — a headless browser can
   walk the matrix by URL alone. The small switcher at the bottom is for
   eyes-on comparison in a normal tab. */
export function IndustryHeroLab() {
  const sp = useSearchParams();
  const v = (sp.get("v") as HeroVariant) || "ember";
  const variant: HeroVariant = VARIANTS.includes(v) ? v : "ember";
  const plateKey = sp.get("plate") || "nbfc";
  const path = Object.keys(INDUSTRY_HERO).find((p) => INDUSTRY_HERO[p].plate === plateKey) ?? "/industries/nbfc";
  const data = INDUSTRY_HERO[path];
  const ink = (sp.get("ink") as HeroInk) || "ember";
  const cta = (sp.get("cta") as HeroCta) || "accent";
  const paper = (sp.get("paper") as HeroPaper) || "lift";
  const [theme, setTheme] = useState<Theme>(sp.get("theme") === "paper" ? "paper" : "dark");

  return (
    <div className={`iz ${izFontVars}`} data-theme={theme} data-system="orange">
      {/* dev only: the consent banner would sit on every screenshot */}
      <style>{`.consent-banner{display:none}`}</style>
      <IzNav theme={theme} onThemeChange={setTheme} overlay overlayInk="light" />
      <IzIndustryHero data={data} variant={variant} ink={ink} cta={cta} paper={paper} />
      <section className="izin-reg" aria-label="Regulatory context">
        <div className="iz-wrap">
          <ul className="izin-reg-row">
            {data.proof.map((r) => (
              <li key={r} className="izin-reg-cell">
                {r}
                <i aria-hidden="true">_</i>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <div style={{ padding: "48px var(--wrap-gutter, 28px)", fontFamily: "var(--mono)", fontSize: 12, color: "var(--tx)" }}>
        <p style={{ margin: "0 0 12px" }}>
          variant <b>{variant}</b> · ink <b>{ink}</b> · cta <b>{cta}</b> · paper <b>{paper}</b> · plate <b>{data.plate}</b> · theme <b>{theme}</b>
        </p>
        <p style={{ margin: 0, display: "flex", gap: 16, flexWrap: "wrap" }}>
          {VARIANTS.map((x) => (
            <a key={x} href={`?v=${x}&plate=${data.plate}&theme=${theme}`}>
              {x}
            </a>
          ))}
          <span>·</span>
          {Object.values(INDUSTRY_HERO).map((h) => (
            <a key={h.plate} href={`?v=${variant}&plate=${h.plate}&theme=${theme}`}>
              {h.plate}
            </a>
          ))}
        </p>
        <div style={{ height: "60vh" }} />
      </div>
    </div>
  );
}
