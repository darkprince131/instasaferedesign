"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { IzAvatar, IZ_USER_BY_ID } from "@/components/home2/izUsers";
import { UcStage } from "../UcStage";
import { useChipEntrance } from "../useChipEntrance";

/* ============================================================
   MNA-01 · "Day-one bridge"

   Two groups of applications with a dashed line between them, and the
   whole scene is one question: what has to cross that line for work to
   start on Monday? The traditional answer is the line itself — join the
   networks, remediate the IP conflicts, do the firewall archaeology,
   and hand each company the other's attack surface before anybody has
   read the other's posture report. So the gesture here moves the tiles
   and NOT the line. Press Publish and three applications travel from
   the acquired side into the acquirer's portal; the dashed boundary is
   exactly where it was, and the row under each group still says the
   networks are separate. Those two rows never change, in either state.
   A thing that never moves while everything around it does is a
   stronger claim than a sentence saying it did not move.

   THE TILES TRAVEL RATHER THAN APPEARING. `layoutId` is the only honest
   spelling of a publish: the application is not created, it is not
   copied, it is the SAME object now visible from the other side of the
   line, and framer carrying one element between two lists says that
   where a fade-out and a fade-in would have said something else. What
   they leave behind is a dashed empty slot — this kit's spelling for
   "there is no door here" since the first absent row — so the group
   keeps its shape and the reader can see the count change.

   AND IT REVERSES. Unpublish is the same button, and it is in the scene
   because divestiture is the same play backwards and because a
   provisioning event that cannot be undone is a project. One press each
   way; nothing is left over.

   HE IS WALKING IN. cut-08 is Alen with a bag and no device — day one,
   arriving, before anything has been set up. No sidecar screens, so
   nothing is painted on anything, and the panel takes the width the
   two groups need.
   ============================================================ */

const USER = "alen";

const IC = (n: string) => `/illustrations/contexts/${n}.svg`;

type Tile = { id: string; name: string; icon: string };

/* what the acquirer already runs */
const HOME: Tile[] = [
  { id: "erp-frontend", name: "erp-frontend", icon: IC("erp") },
  { id: "reports-db", name: "reports-db", icon: IC("database") },
  { id: "file-share", name: "file-share", icon: IC("fileshare") },
];

/* what the acquired side runs, and what day one needs across the line:
   the ledger to consolidate, the record to reconcile against, and the
   environment the integration team has to work in */
const CROSSING: Tile[] = [
  { id: "general-ledger", name: "general-ledger", icon: IC("ledger") },
  { id: "policy-register", name: "policy-register", icon: IC("clipboard") },
  { id: "staging-api", name: "staging-api", icon: IC("staging") },
];

const EASE = [0.2, 0.7, 0.2, 1] as const;

function Chip({ tile, reduce }: { tile: Tile; reduce: boolean }) {
  return (
    <motion.li
      layoutId={`mna-${tile.id}`}
      transition={reduce ? { duration: 0 } : { duration: 0.42, ease: EASE }}
    >
      <span className="uc-orb uc-bridge-tile" title={tile.name}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="uc-orb-pic" src={tile.icon} alt="" decoding="async" />
        <span>{tile.name}</span>
      </span>
    </motion.li>
  );
}

export function Mna01() {
  const user = IZ_USER_BY_ID[USER];
  const reduce = useReducedMotion() ?? false;
  const chip = useChipEntrance();
  const [published, setPublished] = useState(false);

  const left = published ? [...HOME, ...CROSSING] : HOME;
  const right = published ? [] : CROSSING;

  return (
    <div className="uc-scene uc-scene--bridge">
      <div className="uc-scene-grid">
        <div className="uc-scene-figure">
          <UcStage cutout="cut-08" slots={{}} />
          <p className="uc-caption">{user.handle} · day one · networks never merged</p>
        </div>

        <div className="uc-scene-window">
          <div className="uc-console uc-bridge">
            <div className="uc-console-bar">
              <span className="uc-dots" aria-hidden="true">
                <i style={{ background: "#FF5F57" }} />
                <i style={{ background: "#FEBC2E" }} />
                <i style={{ background: "#28C840" }} />
              </span>
              <span className="uc-console-title">InstaSafe · day one</span>
              <span className="uc-console-who">
                <IzAvatar user={user} size={20} />
              </span>
            </div>

            <div className="uc-console-body">
              <div className="uc-bridge-cols">
                <motion.div className="uc-bridge-col" {...chip(0)}>
                  <p className="uc-bridge-col-head">acquirer portal</p>
                  <ul className="uc-bridge-tiles">
                    {left.map((t) => (
                      <Chip key={t.id} tile={t} reduce={reduce} />
                    ))}
                  </ul>
                  <p className="uc-bridge-note">networks · separate</p>
                </motion.div>

                <motion.div className="uc-bridge-col uc-bridge-col--far" {...chip(1)}>
                  <p className="uc-bridge-col-head">acquired systems</p>
                  <ul className="uc-bridge-tiles">
                    {right.map((t) => (
                      <Chip key={t.id} tile={t} reduce={reduce} />
                    ))}
                    {published
                      ? CROSSING.map((t) => (
                          <li key={`slot-${t.id}`} className="uc-bridge-slot" aria-hidden="true" />
                        ))
                      : null}
                  </ul>
                  <p className="uc-bridge-note">networks · separate</p>
                </motion.div>
              </div>

              <p className="uc-console-log">
                {published
                  ? `published · three applications · ${user.handle} · unpublish reverses it`
                  : "day one · publish the applications, not the network"}
              </p>
            </div>
          </div>

          <div className="uc-attempts">
            <button
              type="button"
              className="uc-attempt uc-attempt--go"
              aria-pressed={published}
              onClick={() => setPublished((p) => !p)}
            >
              {published ? "Unpublish" : "Publish"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
