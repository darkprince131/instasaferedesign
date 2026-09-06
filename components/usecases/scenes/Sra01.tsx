"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { IZ_USER_BY_ID } from "@/components/home2/izUsers";
import { UcStage } from "../UcStage";
import { UcDeviceScreen } from "../UcDeviceScreen";
import { UcConsole, type ConsoleApp } from "../UcConsole";
import { hhmmss, nextStamp } from "../UcLogStrip";
import { useAutoAdvance } from "../useAutoAdvance";
import { useChipEntrance } from "../useChipEntrance";

/* ============================================================
   SRA-01 · "One portal, many tools"

   Her six applications float around her, above the laptop, layered
   BEHIND the cutout — the photograph is transparent, so a tile that
   passes behind her shoulder reads as part of the same space rather
   than a sticker on top. Selecting one shows what InstaSafe decided
   about it in a console beside her, and the same console, small, is
   mapped onto her laptop's screen so the machine is never blank and
   the two change together. Under 640px the mapping is dropped; the
   tiles become a row and the console stands alone.

   ITS SIGNATURE MOVE IS THE QUIETEST IN THE KIT, deliberately: this is
   the scene that establishes the grammar, so it keeps the orbit and
   adds only a clock. The log line's timestamp advances with every tab,
   on the big console and on the mapped one together, which turns the
   panel from a screenshot of one moment into a session that is still
   being written. Anything louder here would make the seven scenes that
   follow it read as variations on a gimmick rather than on a grammar.
   ============================================================ */

const USER = "sophia";

/* 09:41:22 — the same moment every other console in the kit opens at,
   and the point the session clock walks forward from */
const BASE = 9 * 3600 + 41 * 60 + 22;

/* where each tile sits, as % of the figure box; order = webApps order */
const ORBIT = [
  /* the right half of the box sits under the big console at desktop
     width, so the ring stays left of centre and steps down her side */
  { x: 8, y: 18 }, { x: 24, y: 5 }, { x: 41, y: 17 },
  { x: 57, y: 6 }, { x: 11, y: 46 }, { x: 53, y: 30 },
];

export function Sra01() {
  const user = IZ_USER_BY_ID[USER];
  const apps: ConsoleApp[] = user.webApps.slice(0, 6).map((a) => ({
    id: a.logo, name: a.name, kind: a.kind, route: "device → app, direct", icon: `/logos/integrations/${a.logo}.svg`,
  }));
  const who = { handle: user.handle, device: user.device.host, policy: "finance access" };
  const { ref, index, setIndex, pause, resume, live } = useAutoAdvance(apps.length, 2600);
  const app = apps[index];
  const chip = useChipEntrance();

  /* the session clock. Same three conditions as the advance — in view,
     not hovered, not reduced-motion — so the panel never ticks at
     somebody who has reached for it or scrolled away from it. */
  const [clock, setClock] = useState({ t: BASE, n: 0 });
  useEffect(() => {
    if (!live) return;
    const id = window.setInterval(
      () => setClock((c) => ({ t: nextStamp(c.t, c.n), n: c.n + 1 })),
      2600,
    );
    return () => window.clearInterval(id);
  }, [live]);
  const stamp = hhmmss(clock.t);

  return (
    <div className="uc-scene uc-scene--orbit" ref={ref} onPointerEnter={pause} onPointerLeave={resume}>
      <div className="uc-scene-grid">
        <div className="uc-scene-figure">
          <ul className="uc-orbit" role="tablist" aria-label="Applications">
            {user.webApps.slice(0, 6).map((a, i) => (
              <motion.li key={a.logo} style={{ left: `${ORBIT[i].x}%`, top: `${ORBIT[i].y}%` }} {...chip(i)}>
                <button
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  className="uc-orb"
                  aria-label={a.name}
                  title={a.name}
                  data-on={i === index}
                  onClick={() => setIndex(i)}
                  onFocus={pause}
                  onBlur={resume}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/logos/integrations/${a.logo}.svg`} alt="" decoding="async" />
                  <span>{a.name}</span>
                </button>
              </motion.li>
            ))}
          </ul>
          <UcStage
            cutout="cut-01"
            slots={{}}
            screenMinWidth={420}
            screen={() => (
              <UcDeviceScreen>
                <UcConsole app={app} user={who} size="mini" who={user} stamp={stamp} />
              </UcDeviceScreen>
            )}
          />
          <p className="uc-caption">{user.handle} · managed laptop · one session</p>
        </div>
        <div className="uc-scene-window">
          <UcConsole app={app} user={who} size="big" who={user} stamp={stamp} />
        </div>
      </div>
    </div>
  );
}
