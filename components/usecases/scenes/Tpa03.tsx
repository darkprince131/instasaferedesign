"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { IZ_USER_BY_ID } from "@/components/home2/izUsers";
import { UcStage } from "../UcStage";
import { UcDeviceScreen } from "../UcDeviceScreen";
import { UcPip } from "../UcPip";
import { UcSession, type SessionItem } from "../UcSession";
import { useAutoAdvance } from "../useAutoAdvance";
import { useChipEntrance } from "../useChipEntrance";

/* ============================================================
   TPA-03 · "Production is not on the list"

   Four of the six tiles answer, which makes this the scene where the
   fence is drawn between things that look alike rather than between an
   outsider and everything. He has the build chain — staging, the repo,
   the tracker, the channel the team talks in — and he does not have the
   two that would make the engagement a liability. Production and the
   customer database are not denied to him; they are absent, an empty
   dashed row with no name in it, because a door he can see and rattle
   is a weaker claim than a door that was never presented.

   THE CLIPBOARD ROW IS DOING REAL WORK HERE. Everything he legitimately
   touches is source and tickets, so the interesting control is not
   whether he gets in but whether what he reads can leave — which is why
   `clipboard · off` and `session · recorded` sit beside `scope · 4 of 6`
   rather than under a heading somewhere else.

   Mapped on his lid: the catalogue, four named and two absent.

   THE ABSENCE MOVED INTO THE RING AND THAT IS THIS SCENE'S SIGNATURE.
   Everywhere else the chips are six equal marks and the console does
   the refusing; here two of the chips are empty dashed squares with no
   pictogram in them, so the reader meets the hole before they read a
   verdict. Hover or focus one and the only thing that appears beside it
   is `no such host` — the message a resolver gives you for a name that
   was never published, and the exact opposite of a locked door. Nothing
   resolves, nothing lights, the console does not change: the gesture
   the reader makes is the one gesture in the kit that is answered with
   nothing, which is what production not being on the list feels like.
   ============================================================ */

const USER = "ext-dev";

const IC = (n: string) => `/illustrations/contexts/${n}.svg`;
const LOGO = (n: string) => `/logos/integrations/${n}.svg`;

const TARGETS: SessionItem[] = [
  { id: "staging-api", name: "staging-api", icon: IC("staging"), entitled: true },
  { id: "bitbucket", name: "bitbucket", icon: LOGO("bitbucket"), entitled: true },
  { id: "jira", name: "jira", icon: LOGO("jira"), entitled: true },
  { id: "slack", name: "slack", icon: LOGO("slack"), entitled: true },
  { id: "production", name: "production", icon: IC("production"), entitled: false },
  { id: "customer-db", name: "customer-db", icon: IC("database"), entitled: false },
];

/* SRA-01's ring again — he looks up-right, so the figure keeps the left
   column and the chips stay clear of the console's overlap */
const ORBIT = [
  { x: 8, y: 18 }, { x: 24, y: 5 }, { x: 41, y: 17 },
  { x: 57, y: 6 }, { x: 11, y: 46 }, { x: 53, y: 30 },
];

const TITLE = "InstaSafe · partner session";

export function Tpa03() {
  const user = IZ_USER_BY_ID[USER];
  const { ref, index, setIndex, pause, resume } = useAutoAdvance(TARGETS.length, 2600);
  const t = TARGETS[index];
  const chip = useChipEntrance();
  const [probed, setProbed] = useState<string | null>(null);

  const rows = [
    { k: "scope", v: "4 of 6" },
    { k: "clipboard", v: "off" },
    { k: "session", v: "recorded" },
  ];
  const verdict = t.entitled
    ? { label: "allow", tone: "allow" as const }
    : { label: "not visible", tone: "mute" as const };
  const log = t.entitled
    ? `07:12:44 · allow · ${user.handle} → ${t.name}`
    : `not presented · ${t.name} is outside this engagement`;

  return (
    <div className="uc-scene uc-scene--orbit" ref={ref} onPointerEnter={pause} onPointerLeave={resume}>
      <div className="uc-scene-grid">
        <div className="uc-scene-figure">
          <ul className="uc-orbit" role="tablist" aria-label="Systems">
            {TARGETS.map((x, i) => (
              <motion.li key={x.id} style={{ left: `${ORBIT[i].x}%`, top: `${ORBIT[i].y}%` }} {...chip(i)}>
                <button
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  className={`uc-orb${x.entitled ? "" : " uc-orb--absent"}`}
                  aria-label={x.entitled ? x.name : `${x.name} — not visible`}
                  title={x.entitled ? x.name : `${x.name} — not visible`}
                  data-on={i === index}
                  onClick={() => setIndex(i)}
                  onFocus={() => {
                    pause();
                    if (!x.entitled) setProbed(x.id);
                  }}
                  onBlur={() => {
                    resume();
                    setProbed((v) => (v === x.id ? null : v));
                  }}
                  onPointerEnter={() => {
                    if (!x.entitled) setProbed(x.id);
                  }}
                  onPointerLeave={() => setProbed((v) => (v === x.id ? null : v))}
                >
                  {x.entitled ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img className="uc-orb-pic" src={x.icon} alt="" decoding="async" />
                  ) : null}
                  <span>{x.name}</span>
                </button>
                {!x.entitled && probed === x.id ? (
                  <span className="uc-orb-pip">
                    <UcPip state="missing" label="no such host" />
                  </span>
                ) : null}
              </motion.li>
            ))}
          </ul>
          <UcStage
            cutout="cut-14"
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
                  all={TARGETS}
                  selectedId={t.id}
                />
              </UcDeviceScreen>
            )}
          />
          <p className="uc-caption">{user.handle} · partner laptop · production not visible</p>
        </div>
        <div className="uc-scene-window">
          <UcSession
            title={TITLE}
            rows={rows}
            verdict={verdict}
            log={log}
            size="big"
            who={user}
            all={TARGETS}
            selectedId={t.id}
          />
        </div>
      </div>
    </div>
  );
}
