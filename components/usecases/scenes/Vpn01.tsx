"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { IZ_USER_BY_ID } from "@/components/home2/izUsers";
import { UcStage } from "../UcStage";
import { UcDeviceScreen } from "../UcDeviceScreen";
import { UcReach, type ReachRow } from "../UcReach";
import { UcSwitch } from "../UcSwitch";
import { useAutoAdvance } from "../useAutoAdvance";
import { useChipEntrance } from "../useChipEntrance";

/* ============================================================
   VPN-01 · "Network membership vs one application"

   SRA-01's grammar with one substitution, and the substitution is the
   whole argument: the six tiles orbiting her are not the apps she uses,
   they are things that sit on the corporate network. Two are hers. Four
   are somebody else's — HR's, the platform team's — and a VPN cannot
   tell the difference, because it hands out the network and not an
   application.

   THE COMPARISON USED TO BE TWO COLUMNS AND IT ASKED TOO LITTLE. Side
   by side, the reader reads two lists and assembles the difference
   themselves, which most of them will not do. One column under a
   switch makes the difference happen instead: six rows are on screen,
   the reader flips from VPN to InstaSafe, and four of them collapse to
   nothing under their own hand. The rows that stay do not jump — framer
   `layout` walks them up — so what the eye registers is subtraction,
   which is precisely what per-app access is.

   THE CHIPS ARE NOT THE ORANGE HERE. The switch thumb is, because it is
   the thing being held; the selected chip drops to a --line-strong
   border and lights its row instead. One orange, and it belongs to the
   control.

   THE SAME PERSON AS SRA-01, DELIBERATELY. cut-01 again, the same
   handle, the same laptop. A second face here would read as a second
   story; the same face reads as the same working day seen through a
   different question, which is what a solutions section is.

   Four of the six are not in her record and are not meant to be — they
   are the site's own vocabulary (prod-bastion and build-farm are Alen's
   netApps, file-share and hr-portal are categories the site names
   elsewhere). Nothing here is invented to lose an argument with.
   ============================================================ */

const USER = "alen";

/* The first two are hers, straight out of izUsers' netApps record; the
   other four are real things on somebody's network and none of her
   business. Ports are the site's spelling, never invented for the scene. */
const RESOURCES: ReachRow[] = [
  { id: "erp-frontend", name: "erp-frontend", kind: "TCP · 8443", entitled: false, icon: "/illustrations/contexts/erp.svg" },
  { id: "reports-db", name: "reports-db", kind: "TCP · 1521", entitled: false, icon: "/illustrations/contexts/database.svg" },
  { id: "file-share", name: "file-share", kind: "SMB · 445", entitled: false, icon: "/illustrations/contexts/fileshare.svg" },
  { id: "hr-portal", name: "hr-portal", kind: "TCP · 443", entitled: false, icon: "/illustrations/contexts/people.svg" },
  { id: "prod-bastion", name: "prod-bastion", kind: "SSH · 22", entitled: true, icon: "/illustrations/contexts/bastion.svg" },
  { id: "build-farm", name: "build-farm", kind: "RDP · 3389", entitled: true, icon: "/illustrations/contexts/build.svg" },
];

/* where each tile sits, as % of the figure box — SRA-01's ring exactly,
   because the two scenes stand on the same page family and a second
   arrangement would read as a second grammar */
const ORBIT = [
  /* her hair fills x 20-45 / y 5-45 of the box; every chip sits clear
     of it and none goes past x 66, where the console overlaps */
  { x: 8, y: 10 }, { x: 27, y: 2 }, { x: 49, y: 5 },
  { x: 66, y: 16 }, { x: 10, y: 38 }, { x: 52, y: 30 },
];

const IC = (n: string) => `/illustrations/contexts/${n}.svg`;

export function Vpn01() {
  const user = IZ_USER_BY_ID[USER];
  const { ref, index, setIndex, pause, resume } = useAutoAdvance(RESOURCES.length, 2600);
  const res = RESOURCES[index];
  const chip = useChipEntrance();
  const [side, setSide] = useState<"a" | "b">("a");
  const mode = side === "a" ? "vpn" : "instasafe";

  return (
    <div
      className="uc-scene uc-scene--orbit"
      data-accent="control"
      ref={ref}
      onPointerEnter={pause}
      onPointerLeave={resume}
    >
      <div className="uc-scene-grid">
        <div className="uc-scene-figure">
          <ul className="uc-orbit" role="tablist" aria-label="Resources on the corporate network">
            {RESOURCES.map((r, i) => (
              <motion.li key={r.id} style={{ left: `${ORBIT[i].x}%`, top: `${ORBIT[i].y}%` }} {...chip(i)}>
                <button
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  className="uc-orb"
                  aria-label={r.name}
                  title={r.name}
                  data-on={i === index}
                  onClick={() => setIndex(i)}
                  onFocus={pause}
                  onBlur={resume}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img className="uc-orb-pic" src={r.icon} alt="" decoding="async" />
                  <span>{r.name}</span>
                </button>
              </motion.li>
            ))}
          </ul>
          {/* the two monitors carry the two models SIDE BY SIDE while the
              big console flips between them: left = what a VPN would let
              him reach, right = what InstaSafe grants. The switch above the
              console picks which one the reader is arguing with. */}
          <UcStage
            cutout="cut-09"
            slots={{}}
            screenMinWidth={420}
            screens={[
              () => (
                <UcDeviceScreen>
                  <UcReach resources={RESOURCES} selectedId={res.id} mode="vpn" size="mini" who={user} />
                </UcDeviceScreen>
              ),
              () => (
                <UcDeviceScreen>
                  <UcReach resources={RESOURCES} selectedId={res.id} mode="instasafe" size="mini" who={user} />
                </UcDeviceScreen>
              ),
            ]}
          />
          <p className="uc-caption">{user.handle} · two monitors · what each model reaches</p>
        </div>
        <div className="uc-scene-window">
          <UcSwitch
            a={{ label: "VPN", icon: IC("lan") }}
            b={{ label: "InstaSafe", icon: IC("locked") }}
            value={side}
            onChange={setSide}
            label="Access model"
          />
          <UcReach resources={RESOURCES} selectedId={res.id} mode={mode} size="big" who={user} />
        </div>
      </div>
    </div>
  );
}
