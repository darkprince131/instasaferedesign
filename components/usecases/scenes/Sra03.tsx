"use client";

import { motion } from "framer-motion";
import { IZ_USER_BY_ID, IzAvatar } from "@/components/home2/izUsers";
import { UcStage } from "../UcStage";
import { UcDeviceScreen } from "../UcDeviceScreen";
import { UcLogStrip, useLogStream } from "../UcLogStrip";
import { useAutoAdvance } from "../useAutoAdvance";
import { useChipEntrance } from "../useChipEntrance";

/* ============================================================
   SRA-03 · "The activity leaves a trail"

   The other two scenes are about one person getting in. This one is
   about someone else watching all of them, so the tiles are not apps
   or places — they are access paths, six of them, each a real person
   from the registry reaching real things from a real position. The
   contractor and the analyst are in the ring on purpose: a trail that
   only covers staff is not a trail.

   HE IS AT TWO MONITORS AND THAT IS THE COMPOSITION. cut-09 is the one
   photograph in the cast whose sidecar carries two quads, so the scene
   splits the argument across them the way an operator actually would:
   the left monitor is the trail (the same log strip as the big one
   beside him, mini), the right is the list of paths with the selected
   one lit. The two change together, and the big strip is what makes the
   small one readable — the reader learns the shape at full size and
   then recognises it on the glass.

   THE TILES ORBIT ABOVE THE MONITORS, never over them: the mapped
   panels are the payoff and a pill parked on top of one would hide the
   thing the scene is for. They sit behind the transparent cutout, so a
   tile passing his shoulder shares his space.

   ONE NUMBER, in the head row. Everything else on screen is a clock.

   THE STRIP WRITES ITSELF AND THAT IS THIS SCENE'S SIGNATURE. Four
   fixed lines make the claim and then sit there disproving it: a log
   the reader watches for ten seconds with nothing new in it is a log of
   a system nobody is using. So a line arrives at the top every 1.8 s
   from the selected path's pool, five are kept, the sixth leaves — and
   because it is a trail rather than a slideshow, the chips STOP
   advancing on their own. They are filters now; the reader sets one and
   the trail keeps running under it. An auto-advance would have reset
   the stream every 2.6 s and the strip would never have reached five
   lines, which is the opposite of what it is for.

   ONE STREAM, TWO PANELS. The state is lifted here and the same
   `lines` array goes to the big strip and to the mini one on his left
   monitor; two independently-ticking copies of "the same trail" would
   show the reader two different trails a second apart.
   ============================================================ */

type Path = {
  id: string;
  user: string;
  /** where this person is reaching from — not a place, a posture */
  where: string;
  /** times are invented; the apps are the persona's own records */
  events: [string, string][];
};

const PATHS: Path[] = [
  {
    id: "sophia-office", user: "sophia", where: "office",
    events: [
      ["09:41:22", "erp-frontend"], ["09:44:06", "sap"],
      ["09:52:18", "salesforce"], ["10:03:47", "reports-db"],
    ],
  },
  {
    id: "sophia-home", user: "sophia", where: "home",
    events: [
      ["20:12:09", "oracle"], ["20:18:33", "erp-frontend"],
      ["20:26:51", "quickbooks"], ["20:39:14", "docusign"],
    ],
  },
  {
    id: "alen-ssh", user: "alen", where: "SSH",
    events: [
      ["02:07:55", "prod-bastion"], ["02:11:30", "build-farm"],
      ["02:19:42", "metrics-db"], ["02:28:16", "github"],
    ],
  },
  {
    id: "arjun-contractor", user: "arjun", where: "contractor",
    events: [
      ["11:05:41", "staging-api"], ["11:14:27", "jira"],
      ["11:22:03", "bitbucket"], ["11:35:58", "slack"],
    ],
  },
  {
    id: "neha-analyst", user: "neha", where: "analyst",
    events: [
      ["14:31:12", "siem-console"], ["14:37:49", "splunk"],
      ["14:45:20", "crowdstrike"], ["14:58:05", "log-archive"],
    ],
  },
  {
    id: "olive-design", user: "olive", where: "design",
    events: [
      ["16:02:38", "asset-store"], ["16:09:11", "figma"],
      ["16:17:44", "adobe"], ["16:30:29", "canva"],
    ],
  },
];

const HEAD = "202 event types · one trail";

/* % of the figure box. The monitors start around 28% down the crop, so
   every tile is held above that line — two loose rows over his head
   rather than a ring, because the space this photograph leaves is a
   band, not a circle. */
const ORBIT = [
  /* four across the top band, two on the second row to the right of
     his head (x 8-30, y 10-40); nothing past x 79, where the console
     overlaps the figure box */
  { x: 9, y: 3 }, { x: 33, y: 3 }, { x: 57, y: 3 },
  { x: 79, y: 3 }, { x: 45, y: 15 }, { x: 69, y: 15 },
];

const label = (p: Path) => `${IZ_USER_BY_ID[p.user].handle} · ${p.where}`;

/* the pool the stream draws from: line bodies WITHOUT a timestamp,
   because the clock belongs to the stream and not to the data. The
   apps are the persona's own records; the times are invented and are
   the only invented thing on screen. */
const pool = (p: Path) =>
  p.events.map(([, app]) => `allow · ${IZ_USER_BY_ID[p.user].handle} → ${app}`);

/* where the newest seed line sits, per path — the hour each of these
   people is actually at their desk, taken from the events they were
   written with, so the night SSH session still reads as 02:xx */
const startOf = (p: Path) => {
  const [h, m, sec] = p.events[p.events.length - 1][0].split(":").map(Number);
  return h * 3600 + m * 60 + sec;
};

/* The right monitor. Six labels stacked, the selected one lit — the
   only job is to say which trail the left monitor is showing, so it
   carries a head row instead of a second title bar; two bars on two
   adjacent screens read as two apps rather than one view. */
function UcPathList({ paths, index, size }: { paths: Path[]; index: number; size: "big" | "mini" }) {
  return (
    <div className={`uc-paths uc-paths--${size}`}>
      <div className="uc-paths-head">access paths</div>
      <ul>
        {paths.map((p, i) => (
          <li key={p.id} data-on={i === index || undefined}>{label(p)}</li>
        ))}
      </ul>
    </div>
  );
}

export function Sra03() {
  const user = IZ_USER_BY_ID["alen"];
  /* enabled = false: the chips are filters the reader sets, not a
     carousel. The hook is still what tells the stream whether it may
     run — in view, not hovered, not reduced-motion. */
  const { ref, index, setIndex, pause, resume, live } = useAutoAdvance(PATHS.length, 2600, false);
  const path = PATHS[index];
  const chip = useChipEntrance();
  const lines = useLogStream({ pool: pool(path), every: 1800 }, live, startOf(path));

  return (
    <div className="uc-scene uc-scene--orbit" ref={ref} onPointerEnter={pause} onPointerLeave={resume}>
      <div className="uc-scene-grid">
        <div className="uc-scene-figure">
          <ul className="uc-orbit" role="tablist" aria-label="Access paths">
            {PATHS.map((p, i) => (
              <motion.li key={p.id} style={{ left: `${ORBIT[i].x}%`, top: `${ORBIT[i].y}%` }} {...chip(i)}>
                <button
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  className="uc-orb"
                  aria-label={label(p)}
                  title={label(p)}
                  data-on={i === index}
                  onClick={() => setIndex(i)}
                  onFocus={pause}
                  onBlur={resume}
                >
                  <IzAvatar user={IZ_USER_BY_ID[p.user]} size={22} />
                  <span>{IZ_USER_BY_ID[p.user].handle}</span>
                </button>
              </motion.li>
            ))}
          </ul>
          <UcStage
            cutout="cut-09"
            slots={{}}
            screenMinWidth={420}
            screens={[
              () => (
                <UcDeviceScreen>
                  <UcLogStrip lines={lines} streaming head={HEAD} size="mini" who={user} avatar={IZ_USER_BY_ID[path.user]} />
                </UcDeviceScreen>
              ),
              () => (
                <UcDeviceScreen>
                  <UcPathList paths={PATHS} index={index} size="mini" />
                </UcDeviceScreen>
              ),
            ]}
          />
          <p className="uc-caption">{user.handle} · {user.group} · audit view</p>
        </div>
        <div className="uc-scene-window">
          <UcLogStrip lines={lines} streaming head={HEAD} size="big" who={user} avatar={IZ_USER_BY_ID[path.user]} />
        </div>
      </div>
    </div>
  );
}
