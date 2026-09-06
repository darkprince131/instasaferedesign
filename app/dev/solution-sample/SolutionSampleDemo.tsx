"use client";

import { useState } from "react";

import { izFontVars } from "@/lib/iz-fonts";
import { IzNav } from "@/components/home2/IzNav";
import { IzFooterGrid } from "@/components/home2/IzFooterGrid";
import { SolutionPage } from "@/components/izpages/solutions/SolutionPage";
import { SAMPLE_BODY } from "@/components/izpages/solutions/sample-body";

/* The same sheet stack ScaffoldPage gets from app/[...slug]/page.tsx.
   Order matters: tokens, base, grid, then the component sheets, then
   the page sheet. A missing one here shows up as an unstyled block that
   looks like a renderer bug and is not. */
import "@/components/home2/iz-system.css";
import "@/components/home2/home2.css";
import "@/components/home2/izgrid.css";
import "@/components/home2/izfootergrid.css";
import "@/components/scaffold/scaffold.css";
import "@/components/home2/izproofgrid.css";
import "@/components/home2/ratingbar.css";
import "@/components/home2/izpanel.css";
import "@/components/home2/izpagekit.css";
import "@/components/home2/iznewblocks.css";
import "@/components/home2/chatfaq.css";
import "@/components/izpages/pro/outcomes.css";
import "@/components/izoutcomes/illustrations.css";
import "@/components/usecases/usecases.css";
import "@/components/usecases/usecases-a.css";
import "@/components/usecases/usecases-b.css";
import "@/components/usecases/usecases-c.css";
import "@/components/izpages/solutions/solutions.css";

type Theme = "dark" | "paper";

/* ============================================================
   /dev/solution-sample — the renderer under a full page shell.

   SAMPLE_BODY carries every member of the SolutionSection union
   exactly once, so this route is where you find out that a kind
   renders flush to the viewport edge, double-gutters, or drops its
   heading — before fourteen real pages inherit it.

   It mounts the real nav and footer rather than a bare div because
   two of the things worth checking are relationships, not blocks:
   the hero against the header, and the closing CTA against the
   footer. `path` is the real route so SOLUTION_SCENES and DOCS_MAP
   resolve exactly as they will in production.
   ============================================================ */
export function SolutionSampleDemo() {
  const [theme, setTheme] = useState<Theme>("paper");

  return (
    <div className={`iz ${izFontVars}`} data-theme={theme} data-system="orange">
      <IzNav theme={theme} onThemeChange={setTheme} />
      <SolutionPage path="/solutions/vpn-alternative" body={SAMPLE_BODY} />
      <IzFooterGrid />
    </div>
  );
}
