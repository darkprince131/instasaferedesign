"use client";

import { useState } from "react";

import { izFontVars } from "@/lib/iz-fonts";
import { IzNav } from "@/components/home2/IzNav";
import { IzFooterGrid } from "@/components/home2/IzFooterGrid";
import { TrustCenter } from "@/components/izpages/trust/TrustCenter";

/* The shared stack, in the order every .iz page takes it: tokens,
   base, grid, then component sheets. bookcard.css is here because the
   documents section uses the resource centre's book card.
   trust.css (the disclosure block), trustcenter.css and about.css
   (the G2 wall, via AwardWall) come in through their own components. */
import "@/components/home2/iz-system.css";
import "@/components/home2/home2.css";
import "@/components/home2/izgrid.css";
import "@/components/home2/izfootergrid.css";
import "@/components/home2/bookcard.css";

type Theme = "dark" | "paper";

/* ============================================================
   The Trust Center's page shell: theme state, nav, footer.

   TrustCenter is wrapless by design — the caller owns the gutter.
   See feedback_wrapless_components.

   THE PAGE STILL CARRIES [BRACKETED] INPUTS. They are questions with
   named owners, listed in docs/handover/trust-center-inputs-required
   .docx, and they render visibly on purpose: a blank is safer than a
   guess on a page whose whole job is being checkable. Do not "tidy"
   them away — fill them, or delete the line they sit in.
   ============================================================ */
export function SecurityPage() {
  const [theme, setTheme] = useState<Theme>("paper");

  return (
    <div className={`iz ${izFontVars}`} data-theme={theme} data-system="orange">
      <IzNav theme={theme} onThemeChange={setTheme} />
      <main className="iz-section iztc-page">
        <div className="iz-wrap">
          <TrustCenter />
        </div>
      </main>
      <IzFooterGrid />
    </div>
  );
}
