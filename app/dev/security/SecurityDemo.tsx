"use client";

import { useState } from "react";

import { izFontVars } from "@/lib/iz-fonts";
import { IzNav } from "@/components/home2/IzNav";
import { IzFooterGrid } from "@/components/home2/IzFooterGrid";
import { TrustCenter } from "@/components/izpages/trust/TrustCenter";

/* The shared stack, in the order every .iz page takes it: tokens,
   base, grid, then component sheets. bookcard.css is here because the
   documents panel uses the resource centre's book card.
   trust.css (the disclosure block) and trustcenter.css come in through
   their own components' imports. */
import "@/components/home2/iz-system.css";
import "@/components/home2/home2.css";
import "@/components/home2/izgrid.css";
import "@/components/home2/izfootergrid.css";
import "@/components/home2/bookcard.css";

type Theme = "dark" | "paper";

/* ============================================================
   /dev/security — the Trust Center, before it is live.

   The page carries [bracketed] inputs that only compliance, legal,
   security and infrastructure can answer. Brackets on an indexed
   trust page would be worse than missing sections, so this renders
   here — noindex, outside the sitemap and outside the link audit —
   until they are filled. The live /security still serves its old
   prose body.

   The brackets being VISIBLE is the point of this route. Do not
   "tidy" them away; each one is a question with a named owner.

   Nav and footer are mounted because two of the things worth
   checking are relationships rather than blocks: the header card
   against the site nav, and the sticky tab bar against it when the
   page scrolls.
   ============================================================ */
export function SecurityDemo() {
  const [theme, setTheme] = useState<Theme>("paper");

  return (
    <div className={`iz ${izFontVars}`} data-theme={theme} data-system="orange">
      <IzNav theme={theme} onThemeChange={setTheme} />
      {/* TrustCenter is wrapless by design — the caller owns the
          gutter. See feedback_wrapless_components. */}
      <main className="iz-section iztc-page">
        <div className="iz-wrap">
          <TrustCenter />
        </div>
      </main>
      <IzFooterGrid />
    </div>
  );
}
