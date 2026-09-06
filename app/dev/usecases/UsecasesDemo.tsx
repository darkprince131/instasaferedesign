"use client";

import { useState, type ReactNode } from "react";
import { izFontVars } from "@/lib/iz-fonts";
import { Sra01 } from "@/components/usecases/scenes/Sra01";
import { Sra02 } from "@/components/usecases/scenes/Sra02";
import { Sra03 } from "@/components/usecases/scenes/Sra03";
import { Vpn01 } from "@/components/usecases/scenes/Vpn01";
import { Tpa01 } from "@/components/usecases/scenes/Tpa01";
import { Tpa02 } from "@/components/usecases/scenes/Tpa02";
import { Tpa03 } from "@/components/usecases/scenes/Tpa03";
import { Tpa04 } from "@/components/usecases/scenes/Tpa04";
import "@/components/home2/iz-system.css";
import "@/components/home2/home2.css";
import "@/components/usecases/usecases.css";

/* The scene is container-queried, so the three columns below are not a
   simulation of three viewports — they are three real widths the scene
   has to survive, side by side, in one theme at a time. 1200 is the
   full-bleed case, 760 is what a solution page's frame actually gives
   it, and 375 is the phone, where the device screen is dropped. */
const WIDTHS = [
  { w: 1200, note: "full bleed" },
  { w: 760, note: "solution page frame" },
  { w: 375, note: "phone — screen slot dropped" },
];

/* All three scenes on one page, at the same three widths, under one
   theme switch. The point is comparison: they share a grammar, so a
   tile, a caption or a panel that has drifted in one of them is
   visible here and nowhere else. */
const SCENES: { kicker: string; title: string; render: () => ReactNode }[] = [
  {
    kicker: "SRA-01 · collaboration & ERP access",
    title: "One portal, many tools",
    render: () => <Sra01 />,
  },
  {
    kicker: "SRA-02 · extend compliance outward",
    title: "The office follows the person",
    render: () => <Sra02 />,
  },
  {
    kicker: "SRA-03 · monitor everything",
    title: "The activity leaves a trail",
    render: () => <Sra03 />,
  },
  {
    kicker: "VPN-01 · network membership vs one application",
    title: "Network membership vs one application",
    render: () => <Vpn01 />,
  },
  {
    kicker: "TPA-01 · IT AMC vendor",
    title: "Named servers, named hours",
    render: () => <Tpa01 />,
  },
  {
    kicker: "TPA-02 · statutory auditor",
    title: "Evidence of the control is the control",
    render: () => <Tpa02 />,
  },
  {
    kicker: "TPA-03 · offshore dev partner",
    title: "Production is not on the list",
    render: () => <Tpa03 />,
  },
  {
    kicker: "TPA-04 · OEM support",
    title: "The window closes on its own",
    render: () => <Tpa04 />,
  },
];

const MONO = {
  fontFamily: "var(--mono)",
  fontSize: "var(--fs-mono-xs)",
  letterSpacing: "var(--ls-mono)",
  textTransform: "uppercase",
} as const;

export function UsecasesDemo() {
  const [theme, setTheme] = useState<"dark" | "paper">("dark");

  return (
    <div className={`iz ${izFontVars}`} data-theme={theme} data-system="orange" style={{ minHeight: "100vh", background: "var(--bg)" }}>
      <div style={{ padding: "24px 28px 80px", display: "grid", gap: "64px" }}>
        <div style={{ display: "flex", justifyContent: "flex-end" }}>
          <button
            type="button"
            onClick={() => setTheme((t) => (t === "dark" ? "paper" : "dark"))}
            style={{
              ...MONO,
              color: "var(--tx)", background: "var(--surface)",
              border: "1px solid var(--line-strong)", borderRadius: "999px", padding: "8px 14px", cursor: "pointer",
            }}
          >
            {theme === "dark" ? "Paper" : "Dark"}
          </button>
        </div>

        {SCENES.map(({ kicker, title, render }) => (
          <div key={kicker} style={{ display: "grid", gap: "40px" }}>
            <header>
              <div style={{ ...MONO, color: "var(--accent-text)" }}>{kicker}</div>
              <h1 style={{ fontFamily: "var(--disp)", fontSize: "var(--fs-h3)", margin: "6px 0 0", color: "var(--tx)" }}>
                {title}
              </h1>
            </header>

            {WIDTHS.map(({ w, note }) => (
              <section key={w} style={{ display: "grid", gap: 10 }}>
                <div style={{ fontFamily: "var(--mono)", fontSize: "var(--fs-3xs)", letterSpacing: "var(--ls-mono)", textTransform: "uppercase", color: "var(--tx-mute)" }}>
                  {w}px · {note}
                </div>
                <div style={{ width: w, maxWidth: "100%", border: "1px dashed var(--line)", borderRadius: "var(--r-card)", padding: "18px", background: "var(--bg-2)" }}>
                  {render()}
                </div>
              </section>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
