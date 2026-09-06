"use client";

import { IZ_USER_BY_ID } from "@/components/home2/izUsers";

/* ============================================================
   UcTileGrid — the application tiles a person sees after one login.

   Tiles come from the cast registry, not from a list invented here, so
   the apps a persona reaches in a scene are the apps that persona
   reaches everywhere else on the site. Sophia gets SAP and Oracle
   because that is what Sophia has.

   ONE VARIANT. There used to be a `compact` mark-only tile for the
   photographed laptop screen; at that size the marks were unreadable
   and a name under them would have been 6px type. The window came off
   the laptop, the size problem went with it, and a tile is now always
   a 28px mark with its name — the only form that passes a contrast
   check and the only one worth putting in front of a reader.

   OUT OF SCOPE RENDERS AS ABSENT, not greyed. The argument of most of
   these scenes is that a user cannot see what they are not entitled to;
   a greyed tile says the opposite — it says the thing is there and
   you're locked out of it. The cell is still occupied so the grid does
   not reflow into a shape that hides what was removed.
   ============================================================ */

export type TileState = "available" | "in-scope" | "out-of-scope" | "active";

type Props = {
  userId: string;
  /** how many of the persona's apps to show */
  count?: number;
  /** index of the active tile, or null */
  activeIndex?: number | null;
  states?: TileState[];
  className?: string;
};

export function UcTileGrid({ userId, count = 6, activeIndex = null, states, className }: Props) {
  const user = IZ_USER_BY_ID[userId];
  const apps = user.webApps.slice(0, count);

  return (
    <ul className={`uc-tiles ${className ?? ""}`}>
      {apps.map((app, i) => {
        const state = states?.[i] ?? "available";
        if (state === "out-of-scope") {
          return <li key={app.name} className="uc-tile uc-tile--absent" aria-hidden="true" />;
        }
        return (
          <li key={app.name} className="uc-tile" data-state={i === activeIndex ? "active" : state}>
            <span className="uc-tile-mark" aria-hidden="true">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {/* NOT lazy: a tile can sit inside an animated subtree where a
                  lazy image never enters the intersection observer's idea of
                  the viewport, and so never loads at all. */}
              <img src={`/logos/integrations/${app.logo}.svg`} alt="" decoding="async" />
            </span>
            <span className="uc-tile-name">{app.name}</span>
          </li>
        );
      })}
    </ul>
  );
}
