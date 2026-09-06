"use client";

import { LineArt } from "@/components/lineart/LineArt";
import { PLATES, PLATE_SLUGS } from "@/components/lineart/plates";
import { izFontVars } from "@/lib/iz-fonts";

import "@/components/home2/iz-system.css";
import "@/components/home2/home2.css";
import "@/components/home2/izgrid.css";

/* ============================================================
   DEV ONLY — /dev/lineart.

   The 34 plates, paper then dark, in a grid whose column is ~ the
   answer-strip slot width (560px). `?w=760` widens the column to the
   outcomes-visual width; `?w=1` shows one plate per row at wrap width.
   Every plate fetches lazily as it scrolls near, exactly as on a page.
   ============================================================ */

const THEMES = ["paper", "dark"] as const;

export function LineArtDemo() {
  const params = typeof window !== "undefined" ? new URLSearchParams(window.location.search) : null;
  const w = params?.get("w");
  const col = w === "1" ? "minmax(0, 1fr)" : `repeat(auto-fill, minmax(${Number(w) || 540}px, 1fr))`;

  return (
    <>
      {THEMES.map((t) => (
        <div key={t} className={`iz ${izFontVars}`} data-theme={t} data-system="orange">
          <section style={{ background: "var(--bg)", color: "var(--tx)", padding: "48px 0 72px" }}>
            <div className="iz-wrap">
              <p style={{ fontFamily: "var(--mono)", fontSize: 12, letterSpacing: ".08em", textTransform: "uppercase", color: "var(--tx-mute)", margin: "0 0 24px" }}>
                lineart plates _ {t} _ {PLATE_SLUGS.length}
              </p>
              <div style={{ display: "grid", gridTemplateColumns: col, gap: "40px 32px" }}>
                {PLATE_SLUGS.map((s) => (
                  <figure key={s} style={{ margin: 0, minWidth: 0 }}>
                    <LineArt slug={s} />
                    <figcaption
                      style={{
                        fontFamily: "var(--mono)",
                        fontSize: 12,
                        lineHeight: 1.5,
                        color: "var(--tx-dim)",
                        marginTop: 10,
                        display: "flex",
                        gap: 12,
                        justifyContent: "space-between",
                      }}
                    >
                      <span>
                        <b style={{ color: "var(--tx)" }}>{s}</b> · {PLATES[s].w}×{PLATES[s].h}
                      </span>
                      <span style={{ color: "var(--tx-mute)", textAlign: "right" }}>{PLATES[s].use}</span>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </section>
        </div>
      ))}
    </>
  );
}
