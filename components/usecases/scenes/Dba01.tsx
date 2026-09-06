"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { IZ_USER_BY_ID, IzAvatar } from "@/components/home2/izUsers";
import { UcStage } from "../UcStage";
import { UcDeviceScreen } from "../UcDeviceScreen";
import { UcLogStrip } from "../UcLogStrip";

/* ============================================================
   DBA-01 · "The shared key retires"

   Every other scene in the kit opens something. This one CLOSES
   something, and that is the whole design: the page's argument is not
   that a DBA gets in, it is that `db_admin` stops existing as a way in.
   So the panel starts with exactly one row — a shared connection string
   that three people use and no one signed for — and the reader's press
   strikes it out.

   THE PRESS IS ONE-WAY, AND IT LOCKS. A toggle would say the shared
   string is a mode you can go back to; a button that greys out to
   `Retired` says what actually happens on the day this lands. There is
   no reset, and the scene is not poorer for it: the before state is the
   argument and the after state is the answer, and a reader who arrives
   later still finds three named sessions where a wiki password was.

   THE THREE FACES ARE THE POINT. `db_admin → reports-db` names an
   account; `alen.joseph → reports-db`, `neha.v`, `sophia.s` name three
   humans, and the avatars come from the same registry the rest of the
   site casts from, so the reader is looking at people they have already
   met on this page's neighbours. They arrive on `layout` under
   AnimatePresence, 60 ms apart, so the panel grows into them rather
   than swapping one block for another.

   THE LOG IS THE EVIDENCE AND IT SITS ON THE SECOND MONITOR. Before the
   press it carries one line with an account in it. After, three lines
   with names. Nothing else on the right-hand screen changes, because
   nothing else needed to: the delta between those two states IS human
   attribution reaching the data layer.

   NO ENGINE IS NAMED. The content master's guardrail puts beta and
   alpha status next to any engine claim, and a scene that says
   "PostgreSQL" in passing would be making one without the label. The
   target is `reports-db`, which is a host in Sophia's own record.
   ============================================================ */

const VIEWER = "alen";
const NAMED = ["alen", "neha", "sophia"];
const TARGET = "reports-db";

const KEY = "/illustrations/contexts/key.svg";
const TITLE = "InstaSafe · database access";

const EASE = [0.2, 0.7, 0.2, 1] as const;

/* the times are invented; everything else on the lines is a registry
   handle or a host from one */
const BEFORE = ["14:02:11 · connect · db_admin → reports-db"];
const AFTER = [
  "14:31:52 · connect · sophia.s → reports-db · recorded",
  "14:22:07 · connect · neha.v → reports-db · recorded",
  "14:14:36 · connect · alen.joseph → reports-db · recorded",
];

function Dots() {
  return (
    <span className="uc-dots" aria-hidden="true">
      <i style={{ background: "#FF5F57" }} />
      <i style={{ background: "#FEBC2E" }} />
      <i style={{ background: "#28C840" }} />
    </span>
  );
}

/** the panel: one shared row, then whoever replaced it */
function Retire({ retired, size }: { retired: boolean; size: "big" | "mini" }) {
  const reduce = useReducedMotion();
  return (
    <div className={`uc-console uc-console--${size}`}>
      <div className="uc-console-bar">
        <Dots />
        <span className="uc-console-title">{size === "big" ? TITLE : "InstaSafe · db"}</span>
        {size === "big" ? (
          <span className="uc-console-who">
            <IzAvatar user={IZ_USER_BY_ID[VIEWER]} size={20} />
          </span>
        ) : null}
      </div>
      <div className="uc-console-body">
        <div className="uc-retire-shared" data-gone={retired || undefined}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={KEY} alt="" decoding="async" />
          <span className="uc-retire-shared-name">db_admin · shared connection string</span>
          <span className="uc-retire-shared-v">{retired ? "retired" : "nobody named"}</span>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          {retired ? (
            <motion.ul
              key="named"
              className="uc-retire-list"
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: reduce ? 0 : 0.11 } }}
              transition={{ duration: reduce ? 0 : 0.2, ease: EASE }}
            >
              {NAMED.map((id, i) => {
                const p = IZ_USER_BY_ID[id];
                return (
                  <motion.li
                    key={id}
                    className="uc-retire-row"
                    initial={reduce ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: reduce ? 0 : 0.28, ease: EASE, delay: reduce ? 0 : i * 0.06 }}
                  >
                    <IzAvatar user={p} size={size === "mini" ? 10 : 22} />
                    <span className="uc-retire-who">{p.handle} → {TARGET}</span>
                    <span className="uc-retire-v">allow</span>
                  </motion.li>
                );
              })}
            </motion.ul>
          ) : (
            <motion.p
              key="empty"
              className="uc-retire-empty"
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: reduce ? 0 : 0.11 } }}
              transition={{ duration: reduce ? 0 : 0.2, ease: EASE }}
            >
              no named sessions
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export function Dba01() {
  const user = IZ_USER_BY_ID[VIEWER];
  const [retired, setRetired] = useState(false);

  return (
    <div className="uc-scene uc-scene--retire" data-accent="control">
      <div className="uc-scene-grid">
        <div className="uc-scene-figure">
          <UcStage
            cutout="cut-15"
            slots={{}}
            screenMinWidth={420}
            screens={[
              () => (
                <UcDeviceScreen>
                  <Retire retired={retired} size="mini" />
                </UcDeviceScreen>
              ),
              ]}
          />
          <p className="uc-caption">{user.handle} · {user.group} · named humans, not accounts</p>
        </div>

        <div className="uc-scene-window">
          <Retire retired={retired} size="big" />
          <div className="uc-retire-cta">
            <button
              type="button"
              className="uc-attempt"
              onClick={() => setRetired(true)}
              disabled={retired}
              title={retired ? "the shared string does not come back" : undefined}
            >
              {retired ? "Retired" : "Retire shared key"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
