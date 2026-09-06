"use client";

import { useId, useState } from "react";
import { motion } from "framer-motion";
import { IZ_USER_BY_ID } from "@/components/home2/izUsers";
import { UcStage } from "../UcStage";
import { UcDeviceScreen } from "../UcDeviceScreen";
import { UcSession, type SessionItem } from "../UcSession";
import { useAutoAdvance } from "../useAutoAdvance";
import { useChipEntrance } from "../useChipEntrance";

/* ============================================================
   TPA-01 · "Named servers, named hours"

   SRA-01's grammar with the person swapped for someone who does not
   work here, and that swap does all the work: the same six tiles orbit
   the same way, but two of them answer and four of them are not there.
   The AMC engineer is on his own laptop — nobody in this building
   bought it, nobody can enrol it — and the console beside him spends
   every row on the fence rather than on him: how many systems, which
   dates, which hours, recording, clipboard.

   THE FOUR OUT-OF-SCOPE SYSTEMS ARE THE ARGUMENT, so they stay in the
   ring. Hiding them would show a vendor with two tiles, which is what a
   vendor with two tiles looks like in any product. Leaving them in and
   answering `not visible` shows the four he did not get, which is the
   thing worth watching.

   MINI = THE CATALOGUE. The lid is mapped, and what it carries is the
   six-row list — two named, four empty dashed outlines — because at
   that size the terms of the engagement are unreadable and the shape of
   "two of six" is not.

   THE HOURS ROW IS THE ONE THE READER CAN DISBELIEVE, so it is the one
   they get to hold. `hours · 09:00-18:00 IST` printed on a panel is a
   setting; a scrubber under the panel is a question — drag it to 03:00
   and the same in-scope system the reader watched open a moment ago
   answers `outside hours · blocked`. Nothing else on the scene moves
   with it, which is what makes the clock read as a fence rather than as
   a feature. Out of scope stays out of scope at every hour: a system he
   was never granted is not "blocked at 3 a.m.", it is not there.

   THE SLIDER THUMB IS THE SCENE'S ONE ORANGE. The chips drop to a
   --line-strong border, because the orange belongs to the control the
   reader is holding.
   ============================================================ */

const USER = "ext-amc";

const IC = (n: string) => `/illustrations/contexts/${n}.svg`;

/* His two are his registry record; the other four are the site's own
   vocabulary and none of his business. */
const SYSTEMS: SessionItem[] = [
  { id: "erp-frontend", name: "erp-frontend", icon: IC("erp"), entitled: true },
  { id: "sap", name: "sap", icon: "/logos/integrations/sap.svg", entitled: true },
  { id: "reports-db", name: "reports-db", icon: IC("database"), entitled: false },
  { id: "file-share", name: "file-share", icon: IC("fileshare"), entitled: false },
  { id: "prod-bastion", name: "prod-bastion", icon: IC("bastion"), entitled: false },
  { id: "hr-portal", name: "hr-portal", icon: IC("people"), entitled: false },
];

/* SRA-01's ring exactly: the two scenes stand in the same family and a
   second arrangement would read as a second grammar. */
const ORBIT = [
  { x: 8, y: 18 }, { x: 24, y: 5 }, { x: 41, y: 17 },
  { x: 57, y: 6 }, { x: 11, y: 46 }, { x: 53, y: 30 },
];

const TITLE = "InstaSafe · vendor session";

/* the engagement's own hours, and where the scrubber starts: mid
   afternoon, inside them, so the reader's first drag is the one that
   breaks it rather than the one that fixes it */
const OPEN = 9;
const CLOSE = 18;
const START = 14.5;

/* 14.5 → "14:30 IST" */
const readout = (h: number) => {
  const hh = String(Math.floor(h) % 24).padStart(2, "0");
  const mm = h % 1 ? "30" : "00";
  return `${hh}:${mm} IST`;
};

export function Tpa01() {
  const user = IZ_USER_BY_ID[USER];
  const { ref, index, setIndex, pause, resume } = useAutoAdvance(SYSTEMS.length, 2600);
  const sys = SYSTEMS[index];
  const chip = useChipEntrance();
  const [hour, setHour] = useState(START);
  const scrubId = useId();
  const open = hour >= OPEN && hour < CLOSE;

  const rows = [
    { k: "scope", v: "2 of 6 systems" },
    { k: "engagement", v: "01–30 Sep" },
    { k: "hours", v: "09:00–18:00 IST" },
    { k: "recording", v: "on" },
    { k: "clipboard", v: "off" },
  ];
  const verdict = !sys.entitled
    ? { label: "not visible", tone: "mute" as const }
    : open
      ? { label: "allow", tone: "allow" as const }
      : { label: "outside hours · blocked", tone: "deny" as const };
  const log = !sys.entitled
    ? `not presented · ${sys.name} is outside this engagement`
    : open
      ? `${readout(hour).slice(0, 5)}:22 · allow · ${user.handle} → ${sys.name}`
      : `${readout(hour).slice(0, 5)}:22 · deny · outside 09:00–18:00 · ${user.handle} → ${sys.name}`;

  /* the lid mirrors the clock: at 03:00 his two in-scope systems are
     in scope AND blocked, and a mapped panel still reading `allow`
     would be contradicting the console beside it */
  const mapped = SYSTEMS.map((x) =>
    x.entitled && !open
      ? { ...x, state: "deny" as const, stateLabel: "blocked" }
      : x,
  );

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
          <ul className="uc-orbit" role="tablist" aria-label="Systems">
            {SYSTEMS.map((s, i) => (
              <motion.li key={s.id} style={{ left: `${ORBIT[i].x}%`, top: `${ORBIT[i].y}%` }} {...chip(i)}>
                <button
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  className="uc-orb"
                  aria-label={s.name}
                  title={s.name}
                  data-on={i === index}
                  onClick={() => setIndex(i)}
                  onFocus={pause}
                  onBlur={resume}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img className="uc-orb-pic" src={s.icon} alt="" decoding="async" />
                  <span>{s.name}</span>
                </button>
              </motion.li>
            ))}
          </ul>
          <UcStage
            cutout="cut-11"
            slots={{}}
            screenMinWidth={420}
            screen={() => (
              <UcDeviceScreen>
                <UcSession
                  title={TITLE}
                  rows={rows}
                  verdict={verdict}
                  size="mini"
                  who={user}
                  all={mapped}
                  selectedId={sys.id}
                />
              </UcDeviceScreen>
            )}
          />
          <p className="uc-caption">{user.handle} · own laptop · time-boxed</p>
        </div>
        <div className="uc-scene-window">
          <UcSession
            title={TITLE}
            rows={rows}
            verdict={verdict}
            log={log}
            size="big"
            who={user}
            all={SYSTEMS}
            selectedId={sys.id}
          />
          <div className="uc-scrub">
            <label className="uc-scrub-head" htmlFor={scrubId}>
              <span>time of day</span>
              <span className="uc-scrub-read" data-out={open ? undefined : ""}>{readout(hour)}</span>
            </label>
            <input
              id={scrubId}
              type="range"
              min={0}
              max={24}
              step={0.5}
              value={hour}
              aria-label="Time of day"
              onChange={(e) => setHour(Number(e.target.value))}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
