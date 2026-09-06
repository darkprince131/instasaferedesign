"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

import { UcDeviceScreen } from "@/components/usecases/UcDeviceScreen";
import {
  registerQuad,
  screenQuad,
  type Registration,
  type Sidecar,
} from "@/components/usecases/registration";

import bankingSide from "@/public/case-studies/banking/detail.json";
import erpSide from "@/public/case-studies/erp-access/detail.json";
import govSide from "@/public/case-studies/government/detail.json";
import lifeSide from "@/public/case-studies/life-insurance/detail.json";
import realEstateSide from "@/public/case-studies/real-estate/detail.json";
import sapSide from "@/public/case-studies/sap-access/detail.json";

/* ============================================================
   CsScreenFigure — live product surface on the photographed screen.

   The detail photographs were shot with BLANK MATTE SCREENS for
   exactly this: the same registration the use-case scenes do. A screen
   in a photograph is a perspective quad, not a box, so the corners are
   carried per photo in a sidecar (public/case-studies/<key>/detail.json,
   source pixels, [TL, TR, BR, BL]) and turned into a matrix3d by the
   kit's own `registerQuad`. Nothing about the projective maths is
   re-derived here — this file owns only the measuring and the content.

   THREE THINGS IT DOES THAT UcStage DOES NOT:

   1. IT IS NOT COUPLED TO THE CUTOUT REGISTRY. The scenes look their
      photograph up in CUTOUTS; a story's photograph is a `StoryImage`
      in casestudies-data.tsx and belongs to the data, not to a
      registry of people. The sidecar and the painters arrive as props,
      and DETAIL_SCREENS below is the only place that pairs them.

   2. IT MEASURES THE IMAGE'S CONTENT BOX, NOT THE IMAGE. `.izcs-fig
      img` carries a 1px border, so the photograph's own origin sits
      one pixel inside the element's border box — register against the
      border box and every screen is a pixel high and a pixel left.

   3. IT DROPS ON THE QUAD, NOT ON THE VIEWPORT. UcStage drops the
      screen slot when the STAGE falls under a breakpoint, because the
      figure is a fixed share of it. Here the figure is a 38% column of
      a wrap that itself changes, so the honest test is the thing that
      actually decides readability: the rendered quad. Under
      `minWidth` (90px, the kit's number) the screen renders NOTHING —
      the photograph is a blank matte screen, which is what it is,
      rather than four rows of 5px type.

   NOTHING ANIMATES. There is no transition, no autoplay, no entrance:
   the surface is a still frame of the product on a still photograph,
   so reduced motion has nothing to switch off.
   ============================================================ */

/* ---------- the frame ---------- */

/**
 * A CAPTURED SURFACE INSTEAD OF FOUR ROWS OF TYPE.
 *
 * Four lines of DOM text on a 180px screen say "a screen with writing
 * on it"; a screenshot of the product says which product. So a screen
 * may be a PICTURE — either a capture of one of the site's own
 * simulators (the portal window, the session console, the audit strip,
 * the Windows sign-in) or a real app screenshot (the Authenticator) —
 * and it is registered onto the photographed glass exactly the way the
 * DOM screens are: same quad, same matrix3d, same matte behind it.
 *
 * `cover` and a TOP anchor by default, because an app screen is
 * top-anchored: what a reader recognises is the title bar and the
 * first row of content, never the bottom of a list. The image is
 * captured at the quad's own aspect wherever that was possible, so the
 * crop is a couple of percent off the padding rather than off a word.
 */
export type ScreenImage = {
  /** a path under /public — captured at ≥1200px on the long side */
  image: string;
  fit?: "cover" | "contain";
  align?: "top" | "center";
};

/** a screen is either painted from the DOM or dropped in as a picture */
export type ScreenSpec = ((reg: Registration) => ReactNode) | ScreenImage;

const isImageScreen = (s: ScreenSpec): s is ScreenImage =>
  typeof s === "object" && s !== null && typeof (s as ScreenImage).image === "string";

type FigureProps = {
  image: { src: string; alt: string; focus: [number, number] };
  sidecar: Sidecar;
  /** one painter — or one picture — per sidecar screen, in sidecar order */
  screens: ScreenSpec[];
  /** below this rendered quad width the screen is not drawn at all */
  minWidth?: number;
  caption?: ReactNode;
};

export function CsScreenFigure({ image, sidecar, screens, minWidth = 90, caption }: FigureProps) {
  const figRef = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const [regs, setRegs] = useState<(Registration | null)[]>([]);

  useEffect(() => {
    const fig = figRef.current;
    const img = imgRef.current;
    if (!fig || !img) return;

    const measure = () => {
      /* `object-fit: cover` decides which axis fills and how much comes
         off the other one, and `--focus` moves the trim around. The
         sidecar is in full-frame pixels, so cover's own arithmetic has
         to be redone here against the measured box — the same read
         UcStage does, for the same reason. */
      const boxW = img.clientWidth;
      const boxH = img.clientHeight;
      if (!boxW || !boxH) return;

      const scale = Math.max(boxW / sidecar.w, boxH / sidecar.h);
      const pos = getComputedStyle(img).objectPosition.split(" ");
      const fx = (parseFloat(pos[0] ?? "50") || 50) / 100;
      const fy = (parseFloat(pos[1] ?? "50") || 50) / 100;
      const trimX = (sidecar.w * scale - boxW) * fx;
      const trimY = (sidecar.h * scale - boxH) * fy;

      /* the photograph's content-box origin, in the figure's own
         coordinates — past the img's border and any layout offset */
      const fb = fig.getBoundingClientRect();
      const ib = img.getBoundingClientRect();
      const ox = ib.left - fb.left + img.clientLeft;
      const oy = ib.top - fb.top + img.clientTop;

      setRegs(
        (sidecar.screens ?? []).map((_, i) => {
          const quad = screenQuad(sidecar, i);
          if (!quad) return null;
          const r = registerQuad(quad, scale);
          return { ...r, left: r.left - trimX + ox, top: r.top - trimY + oy };
        }),
      );
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(fig);
    ro.observe(img);
    return () => ro.disconnect();
  }, [sidecar]);

  return (
    <figure ref={figRef} className="izcs-fig izcs-fig--detail izcs-screenfig">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={imgRef}
        src={image.src}
        alt={image.alt}
        width={1122}
        height={1402}
        loading="lazy"
        decoding="async"
        style={{ "--focus": `${image.focus[0]}% ${image.focus[1]}%` } as React.CSSProperties}
      />
      {screens.map((spec, i) => {
        const reg = regs[i];
        if (!spec || !reg || reg.width < minWidth) return null;
        return (
          <div
            key={i}
            className="izcs-screen"
            aria-hidden="true"
            style={{
              left: `${reg.left}px`,
              top: `${reg.top}px`,
              width: `${reg.width}px`,
              height: `${reg.height}px`,
              transform: reg.matrix,
            }}
          >
            {isImageScreen(spec) ? (
              <span className="izcs-screen-shot" data-fit={spec.fit} data-align={spec.align}>
                {/* DECORATIVE. The figure's own <img> carries the alt
                    that describes the photograph; this is a surface
                    inside it, and the whole `.izcs-screen` is already
                    aria-hidden. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={spec.image} alt="" loading="lazy" decoding="async" />
              </span>
            ) : (
              spec(reg)
            )}
          </div>
        );
      })}
      {caption}
    </figure>
  );
}

/* ---------- what goes behind the glass, when it is DRAWN ----------

   THE PAINTED PATH, KEPT. Every screen in the registry below is
   currently a picture: mono type at 8px on a 180px screen reads as
   "a screen with writing on it", where a capture of the product reads
   as the product. These painters stay because the painted path is
   still the right answer for a screen too small or too skewed to
   carry a screenshot — hand one to `screens[i]` instead of a
   `{ image }` and it renders exactly as before.

   REAL PRODUCT SURFACES ONLY. Every line below is something InstaSafe
   itself says — a posture verdict, a published-app tile, a sign-in
   request, a session verdict. No invented third-party app content, no
   fake dashboards, no numbers: at 120px the reader cannot check a
   claim, so the screen must not make one. Same rule as the scenes kit
   (docs/solution-scenes-direction.md).

   NO ACCENT ON THE GLASS. One orange per figure, and each of these
   photographs already spends it on a real object in the frame — the
   helmet, the strap, the tea. The screen content is therefore on the
   fixed neutral ramp only. Those values are hard-coded rather than
   themed for the reason `.uc-screen-status` hard-codes its own: the
   ground behind them is a fixed dark matte in BOTH themes, so a theme
   token that flips to near-black in paper mode would disappear. */

function ScreenRows({ rows }: { rows: [string, string][] }) {
  return (
    <dl className="izcs-screen-rows">
      {rows.map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  );
}

function ScreenPrompt({ title, rows }: { title: string; rows: [string, string][] }) {
  return (
    <div className="izcs-screen-prompt">
      <p className="izcs-screen-title">{title}</p>
      <ScreenRows rows={rows} />
    </div>
  );
}

/** Published-app tiles. `dim` is a tile the persona has but is not in
    this moment — never a greyed-out "you can't have this", which is
    the opposite of what these stories argue. */
function ScreenTiles({
  items,
  cols = 2,
}: {
  items: { name?: string; dim?: boolean }[];
  cols?: number;
}) {
  return (
    <ul className="izcs-screen-tiles" style={{ "--cols": cols } as React.CSSProperties}>
      {items.map((t, i) => (
        <li key={t.name ?? `blank-${i}`} className="izcs-screen-tile" data-dim={t.dim ? "" : undefined}>
          {t.name ?? ""}
        </li>
      ))}
    </ul>
  );
}

function ScreenList({ items }: { items: { name: string; dim?: boolean }[] }) {
  return (
    <ul className="izcs-screen-list">
      {items.map((t) => (
        <li key={t.name} data-dim={t.dim ? "" : undefined}>
          {t.name}
        </li>
      ))}
    </ul>
  );
}

/* ---------- the pictures ----------

   Captured, not drawn. The four desktop surfaces are element
   screenshots of the site's OWN simulators, taken headless at the
   quad's aspect so the crop costs padding rather than words:

     portal-tiles     UcWindow + UcTileGrid, the Portal tab
     portal-tiles-tall the same window at 2 columns, for a portrait tablet
     session-console  UcConsole, all four checks resolved
     session-log      UcLogStrip, the trail still being written
     windows-login    /multifactor-authentication/windows-login,
                      driven to the moment the second factor is asked for

   The two phones are real InstaSafe Authenticator screenshots. Every
   name on any of them is the site's own cast (Sophia, Alen) — no
   customer's data is on a photographed screen. */
const SHOT = "/case-studies/_screens";

/* ---------- the registry ----------

   Keyed by the folder in `images.detail.src`, so a story is wired by
   having a photograph and a sidecar — no new field in the story data,
   and nothing to keep in sync when a story's copy is being edited.

   TWO STORIES ARE DELIBERATELY ABSENT. `it-sector` has its screen
   mostly out of frame and `logistics` shows a scanner screen about
   140px wide in the source; both stay blank, the way cut-02 stays
   blank in the scenes kit. A screen you cannot register honestly is
   not a gap to fill. */

export const DETAIL_SCREENS: Record<
  string,
  { sidecar: Sidecar; screens: ScreenSpec[] }
> = {
  /* the phone a third-party support engineer holds — the request he is
     answering, as the Authenticator actually puts it to him */
  banking: {
    sidecar: bankingSide as Sidecar,
    screens: [{ image: `${SHOT}/phone-success.png`, fit: "cover", align: "top" }],
  },

  /* the laptop on the site table: the portal one login published, and
     the tablet beside it carrying the trail that login left */
  "real-estate": {
    sidecar: realEstateSide as Sidecar,
    screens: [
      { image: `${SHOT}/portal-tiles.png`, fit: "cover", align: "top" },
      { image: `${SHOT}/session-log.png`, fit: "cover", align: "top" },
    ],
  },

  "sap-access": {
    sidecar: sapSide as Sidecar,
    screens: [{ image: `${SHOT}/session-console.png`, fit: "cover", align: "top" }],
  },

  /* A PORTRAIT TABLET NEEDS A PORTRAIT PORTAL. Its quad is 0.64 wide
     for tall; `cover` on the landscape capture cut the window's title,
     its address bar and both outer tile columns, which read as a
     misregistration rather than as a screen. So the same window and the
     same tiles are captured again at 2 columns and the tablet's own
     aspect — the same call the painted screens made when `erp-access`
     took a column of rows where the others took a 2x2 grid. */
  "erp-access": {
    sidecar: erpSide as Sidecar,
    screens: [{ image: `${SHOT}/portal-tiles-tall.png`, fit: "cover", align: "top" }],
  },

  /* our own MFA prompt, which is the moment the photograph is of */
  government: {
    sidecar: govSide as Sidecar,
    screens: [{ image: `${SHOT}/phone-request.png`, fit: "cover", align: "top" }],
  },

  /* the Windows sign-in the second factor is attached to */
  "life-insurance": {
    sidecar: lifeSide as Sidecar,
    screens: [{ image: `${SHOT}/windows-login.png`, fit: "cover", align: "top" }],
  },
};

/** `/case-studies/banking/detail.webp` → `banking`. */
export function detailKey(src: string): string {
  return src.split("/")[2] ?? "";
}
