"use client";

import { LaptopHero } from "@/components/iz-fx/LaptopHero";
import { izFontVars } from "@/lib/iz-fonts";

import "@/components/home2/iz-system.css";
import "@/components/home2/home2.css";

/* ============================================================
   DEV ONLY — /dev/laptop-hero.

   The scroll-driven hero in BOTH VARIANTS and BOTH THEMES, with copy
   above and below each one so every pin enters and exits a real page
   flow, exactly as app/dev/laptop/LaptopDemo.tsx does for the exploded
   figure.

   Order is fixed and the capture scripts index `.izlh-sec` by it:

     0  paper · hero
     1  paper · bare
     2  dark  · hero
     3  dark  · bare
   ============================================================ */

function Spacer({ label }: { label: string }) {
  return (
    <div
      style={{
        minHeight: "60vh",
        display: "grid",
        placeItems: "center",
        color: "var(--tx-mute)",
        fontFamily: "var(--mono)",
        fontSize: "var(--fs-mono)",
        letterSpacing: "var(--ls-mono)",
        textTransform: "uppercase",
      }}
    >
      {label}
    </div>
  );
}

function Theme({
  theme,
  children,
}: {
  theme: "paper" | "dark";
  children: React.ReactNode;
}) {
  return (
    <div
      className={`iz ${izFontVars}`}
      data-theme={theme}
      data-system="orange"
      style={{ background: "var(--bg)" }}
    >
      {children}
    </div>
  );
}

export function LaptopHeroDemo() {
  return (
    <>
      <Theme theme="paper">
        <Spacer label="scroll ↓ · paper · variant=hero" />
        <LaptopHero />
        <Spacer label="unpinned · paper · next: variant=bare" />
        <LaptopHero variant="bare" />
        <Spacer label="unpinned · next section" />
      </Theme>
      <Theme theme="dark">
        <Spacer label="scroll ↓ · dark · variant=hero" />
        <LaptopHero />
        <Spacer label="unpinned · dark · next: variant=bare" />
        <LaptopHero variant="bare" />
        <Spacer label="unpinned · next section" />
      </Theme>
    </>
  );
}
