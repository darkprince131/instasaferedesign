"use client";

import { ExplodedUsb } from "@/components/iz-fx/ExplodedUsb";
import { izFontVars } from "@/lib/iz-fonts";

import "@/components/home2/iz-system.css";
import "@/components/home2/home2.css";

/* DEV ONLY — /dev/usb. */

function Band({ theme, children }: { theme: "dark" | "paper"; children: React.ReactNode }) {
  return (
    <div
      className={`iz ${izFontVars}`}
      data-theme={theme}
      data-system="orange"
      style={{ background: "var(--bg)", padding: "48px 24px", color: "var(--tx)" }}
    >
      {children}
    </div>
  );
}

const cap: React.CSSProperties = {
  fontFamily: "var(--mono)",
  fontSize: "12px",
  letterSpacing: "0.12em",
  textTransform: "uppercase",
  color: "var(--tx-2)",
  marginBottom: "18px",
};

export function UsbDemo() {
  return (
    <>
      {(["dark", "paper"] as const).map((t) => (
        <Band key={t} theme={t}>
          <div style={{ display: "grid", gap: "64px", gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))", maxWidth: 1400, margin: "0 auto" }}>
            <div>
              <p style={cap}>{t} · hero, 520px column</p>
              <div style={{ width: "min(100%, 520px)" }}>
                <ExplodedUsb />
              </div>
            </div>
            <div>
              <p style={cap}>{t} · annotated, full width</p>
              <ExplodedUsb labels />
            </div>
          </div>
          <div style={{ maxWidth: 420, margin: "64px auto 0" }}>
            <p style={cap}>{t} · narrow, 420px</p>
            <ExplodedUsb labels />
          </div>
        </Band>
      ))}
    </>
  );
}
