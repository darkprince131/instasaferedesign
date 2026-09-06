"use client";

import { useState } from "react";
import { IZ_USER_BY_ID } from "@/components/home2/izUsers";
import { UcStage } from "../UcStage";
import { UcConsole, type ConsoleApp } from "../UcConsole";
import { UcSwitch } from "../UcSwitch";

/* ============================================================
   SRA-02 · "The office follows the person"

   Same person, same laptop, and the question is whether where she sits
   changes anything. The answer, in the console beside her, is nothing:
   identity, device, policy and route resolve identically from the
   office LAN and from her kitchen, and the only line that moves is a
   fifth row naming where she is, carrying the same verdict as the four
   above it.

   THE SIX-CHIP RING IS GONE AND ITS ABSENCE IS THE POINT. A ring of six
   contexts offers the reader a menu, and a menu invites them to hunt
   for the one that breaks — which is exactly the wrong reading, because
   none of them do. Worse, six chips cycling on a timer made the panel
   redraw six times and turned "nothing changed" into a slideshow. Two
   ends of a switch put the comparison in the reader's own hand: they
   flip it, they watch four rows sit perfectly still, they flip it back.
   Sameness that you performed yourself is not a claim you have to be
   told; the other four contexts stay in the caption, in mono, because
   they are true and they are not worth a control each.

   ONLY THE NETWORK ROW CROSSFADES. UcConsole keeps its body on one key
   here and swaps the value inside that single cell, so there is exactly
   one moving thing on screen and it is the thing that is supposed to be
   different.

   SHE LOOKS UP-LEFT, so the console goes left, and the switch sits on
   top of it inside the window column — the control belongs to the panel
   it governs, not to the photograph. Nothing maps onto the laptop:
   cut-02's lid faces away, and painting a screen onto the back of a lid
   would be the one dishonest thing in the kit.
   ============================================================ */

const USER = "neha";

/* The one thing she reaches for, from both places. Real: it is in her
   netApps record, not invented for the scene. */
const APP = { name: "erp-frontend", kind: "TCP · 8443", route: "device → app, direct" };

/* the two ends of the switch; each id is also the pictogram file in
   /illustrations/contexts — flat Fluent Emoji (MIT), colour of their
   own, readable at 20px without a label */
const ENDS = {
  a: { id: "office", name: "Office LAN" },
  b: { id: "home", name: "Home Wi-Fi" },
} as const;

const IC = (n: string) => `/illustrations/contexts/${n}.svg`;

export function Sra02() {
  const user = IZ_USER_BY_ID[USER];
  const [side, setSide] = useState<"a" | "b">("a");
  const ctx = ENDS[side];

  /* the id is CONSTANT on purpose. It is UcConsole's crossfade key, and
     the whole argument is that the four checks do not redraw when she
     moves; only the network row's value is keyed on the context. */
  const app: ConsoleApp = { id: "sra02", name: APP.name, kind: APP.kind, route: APP.route };
  const who = { handle: user.handle, device: user.device.host, policy: "analyst access" };

  return (
    <div className="uc-scene uc-scene--orbit uc-scene--mirror">
      <div className="uc-scene-grid">
        <div className="uc-scene-figure">
          <UcStage cutout="cut-10" slots={{}} />
          <p className="uc-caption">{user.handle} · same tablet · same policy</p>
          <p className="uc-caption">also hotel · airport · mobile · client site</p>
        </div>
        <div className="uc-scene-window">
          <UcSwitch
            a={{ label: ENDS.a.name, icon: IC(ENDS.a.id) }}
            b={{ label: ENDS.b.name, icon: IC(ENDS.b.id) }}
            value={side}
            onChange={setSide}
            label="Where she is working from"
          />
          <UcConsole
            app={app}
            user={who}
            size="big"
            extra={{ k: "network", v: ctx.name, icon: IC(ctx.id) }}
            who={user}
          />
        </div>
      </div>
    </div>
  );
}
