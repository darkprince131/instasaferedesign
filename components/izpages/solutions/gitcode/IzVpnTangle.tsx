"use client";

import { IzAvatar, IZ_USER_BY_ID } from "@/components/home2/izUsers";

import { STAGE, arcTo, globeVars } from "./gitcode-globe";
import { IzGlobe } from "./IzGlobe";
import { useLiveWhenSeen } from "./useLiveWhenSeen";

/* ============================================================
   IzVpnTangle — "Hide it behind a VPN."

   THE SAME WORLD, THE SAME CROP, THE SAME CODE PLATE as the card
   beside it. That is why the pair reads as a before and after: the
   ground is identical and the only new thing is a box in the middle,
   which is exactly what a VPN is.

   And the arcs still arrive. They stop at the box instead of the
   code — which is the whole of the card's second sentence, "safer" —
   but there are just as many of them, and the box is standing on the
   same exposed surface they came from. Nothing about the world got
   smaller.

   Around it, four people say what the box costs them. One message at
   a time, in a fixed slot: consecutive messages may overlap in TIME
   by about a second, which stops the board reading as four separate
   animations, but never in POSITION.

   ▸ THE PEOPLE ARE THE SITE'S OWN ◂ from components/home2/izUsers,
   so the offshore developer complaining here is the same person who
   appears on the third-party-access pages. Four mono annotations
   stood here first; they were accurate and inert.
   ============================================================ */

type Line = {
  /** id in the site's user registry */
  who: string;
  says: string;
  at: "tl" | "tr" | "bl" | "br";
  tone?: "deny";
};

const LINES: Line[] = [
  {
    who: "ext-dev",
    says: "VPN won't connect again. Third time this week.",
    at: "tl",
  },
  {
    who: "alen",
    says: "Another IP to allow-list. The list is 40 lines now.",
    at: "tr",
  },
  {
    who: "arjun",
    says: "Clone is crawling. Everything goes through the tunnel.",
    at: "bl",
  },
  {
    who: "neha",
    says: "The gateway is being probed. It is on the internet.",
    at: "br",
    tone: "deny",
  },
];

const HOLD = 3.4;
const STEP = 2.6;
const LOOP = STEP * LINES.length;

/* Fewer arcs than the card beside it and shorter lifts: they are
   arriving at a box halfway up rather than reaching all the way to
   the code, and the drawing has four messages to share the room
   with. */
/* Same halving as the card beside it, for the same reason. */
const ARCS: { deg: number; lift: number; bad?: boolean }[] = [
  { deg: -78, lift: 6 },
  { deg: -44, lift: 10, bad: true },
  { deg: -8, lift: 7.5 },
  { deg: 32, lift: 9.5 },
  { deg: 68, lift: 6.5 },
];

/* THE BOX AND THE PLATE BOTH SHRINK. At 26 and 20 in a stage half as
   tall they would have filled the card's middle and left the four
   complaints nowhere to stand. The box still has to read as sitting
   ON the horizon rather than beside it, so its centre is placed just
   above where the cap's top edge falls (cy 56 - r 32.4 ≈ 23.6). */
const BOX = 14;
const BOX_CY = 34;
const PLATE = 13;
const PLATE_CY = 9;
const TARGET = { x: STAGE.w / 2, y: BOX_CY + BOX / 2 };

export function IzVpnTangle() {
  const root = useLiveWhenSeen<HTMLDivElement>();

  return (
    <div
      className="izvt"
      ref={root}
      style={{
        ["--hold" as string]: `${HOLD}s`,
        ["--step" as string]: `${STEP}s`,
        ["--loop" as string]: `${LOOP}s`,
      }}
    >
      <ul className="izvt-sr">
        {LINES.map((l) => (
          <li key={l.who}>
            {IZ_USER_BY_ID[l.who]?.name ?? l.who}: {l.says}
          </li>
        ))}
      </ul>

      <div className="izvt-stage">
        {/* The field is the clipped, fixed-ratio box the globe and the
            rig live in. The complaints are a SIBLING of it, not a
            child: on a phone they have to flow out from under the
            drawing, and nothing can flow out of the box that is
            clipping the globe. */}
        <div
          className="izvt-field"
          style={{ ["--ar" as string]: `${STAGE.w} / ${STAGE.h}` }}
        >
          <div
            className="izvt-globe"
            style={globeVars("horizon")}
          >
            <IzGlobe />
          </div>

          <svg
            className="izvt-rig"
            viewBox={`0 0 ${STAGE.w} ${STAGE.h}`}
            preserveAspectRatio="xMidYMid meet"
            aria-hidden="true"
          >
            {ARCS.map(({ deg, lift, bad }) => (
              <path
                key={deg}
                className="izvt-arc"
                data-bad={bad ? "1" : undefined}
                d={arcTo("horizon", deg, TARGET, lift)}
              />
            ))}

            {/* the one wire the box lets through */}
            <path
              className="izvt-wire"
              d={`M${STAGE.w / 2} ${BOX_CY - BOX / 2}V${PLATE_CY + PLATE / 2}`}
            />

            <g className="izvt-box">
              <rect
                x={STAGE.w / 2 - BOX / 2}
                y={BOX_CY - BOX / 2}
                width={BOX}
                height={BOX}
                rx="2.5"
              />
              <text x={STAGE.w / 2} y={BOX_CY + 2.4} textAnchor="middle">
                VPN
              </text>
            </g>

            <g className="izvt-plate">
              <rect
                x={STAGE.w / 2 - PLATE / 2}
                y={PLATE_CY - PLATE / 2}
                width={PLATE}
                height={PLATE}
                rx="2.5"
              />
              <text x={STAGE.w / 2} y={PLATE_CY + 2.9} textAnchor="middle">
                &lt;/&gt;
              </text>
            </g>
          </svg>
        </div>

        {/* DOM, not SVG: an avatar is an <img> and a sentence is text
            that has to wrap at the card's own measure. */}
        <ul className="izvt-lines" aria-hidden="true">
          {LINES.map((l, i) => {
            const user = IZ_USER_BY_ID[l.who];
            return (
              <li
                key={l.who}
                className="izvt-line"
                data-at={l.at}
                data-tone={l.tone}
                style={{ ["--i" as string]: i }}
              >
                <span className="izvt-face">
                  {/* 22 -> 30: the bubbles grew, and a 22px face
                      beside 13px text read as a favicon rather than
                      a person. */}
                  {user ? <IzAvatar user={user} size={30} /> : null}
                </span>
                <span className="izvt-bubble">
                  <b>{user?.name ?? l.who}</b>
                  <span>{l.says}</span>
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
