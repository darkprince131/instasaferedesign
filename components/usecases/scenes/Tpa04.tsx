"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { IZ_USER_BY_ID } from "@/components/home2/izUsers";
import { UcStage } from "../UcStage";
import { UcPip } from "../UcPip";
import { UcSession, type SessionItem } from "../UcSession";
import { useAutoAdvance } from "../useAutoAdvance";
import { useChipEntrance } from "../useChipEntrance";

/* ============================================================
   TPA-04 · "The window closes on its own"

   The other three scenes change because somebody selected something.
   This one has a clock in it that runs whether the reader touches the
   page or not, and when it reaches zero the verdict flips to `expired`
   — the whole argument of a maintenance window, shown rather than
   asserted. It wraps back to full afterwards, because a demo that ends
   in a dead panel teaches nobody anything the second time they scroll
   past it.

   PLANT SYSTEMS, NOT OFFICE ONES. He is at a machine on a site visit,
   so the tiles are the four things a support engineer is there for and
   the two he must never reach from them: the plant Wi-Fi and the
   corporate LAN. That pair is the supply-chain story in two chips —
   the appliance under ticket is the job; the network it sits on is what
   a VPN would have handed over with it.

   NO MAPPING. cut-13 is a handset, not a screen: the sidecar's quad is
   73 x 109 source pixels, which cannot hold a readable panel, so
   nothing is painted on it. He looks right, so the console takes the
   right column and the chips ride a band over his head — SRA-03's
   arrangement, because this photograph leaves a band and not a circle.

   THE ONE GESTURE HERE IS ASKING FOR MORE TIME, and it is the only
   place in the kit where the reader's press is not answered instantly.
   Press Request 1 h extension and the pip goes `pending · alen.joseph`
   and BREATHES for a second and a half, because somebody has to say
   yes — a panel that jumped straight to `approved` would be claiming
   approval is free, which is the claim this product exists to refuse.
   Then it lands, the clock takes an hour in one movement with the
   leading digits rolling over, and the button greys out: one extension
   per window, and the reason is on the disabled control rather than in
   a paragraph nobody reads. A fence that can be pushed back forever is
   not a fence.
   ============================================================ */

const USER = "ext-oem";

const IC = (n: string) => `/illustrations/contexts/${n}.svg`;

const SYSTEMS: SessionItem[] = [
  { id: "plc-line-3", name: "plc-line-3", icon: IC("plc"), entitled: true },
  { id: "scada-hmi", name: "scada-hmi", icon: IC("scada"), entitled: true },
  { id: "historian", name: "historian", icon: IC("historian"), entitled: true },
  { id: "vendor-portal", name: "vendor-portal", icon: IC("portal"), entitled: true },
  { id: "plant-wifi", name: "plant-wifi", icon: IC("wifi"), entitled: false },
  { id: "corporate-lan", name: "corporate-lan", icon: IC("lan"), entitled: false },
];

/* SRA-03's band: four across the top, two on a second row, nothing past
   x 79 where the console overlaps the figure box */
const ORBIT = [
  { x: 9, y: 3 }, { x: 33, y: 3 }, { x: 57, y: 3 },
  { x: 79, y: 3 }, { x: 45, y: 15 }, { x: 69, y: 15 },
];

const TITLE = "InstaSafe · maintenance window";

/* 00:14:59 — what is left of a two-hour window at the moment the reader
   arrives, and the length the demo wraps back to */
const WINDOW_LEFT = 899;

/* one hour, once — the extension the approver grants and the only one
   this window will take */
const EXTENSION = 3600;

/* how long the approver takes. Long enough to read as a person, short
   enough that nobody scrolls away mid-request. */
const PENDING_MS = 1600;

export function Tpa04() {
  const user = IZ_USER_BY_ID[USER];
  const approver = IZ_USER_BY_ID["alen"];
  const { ref, index, setIndex, pause, resume } = useAutoAdvance(SYSTEMS.length, 2600);
  const sys = SYSTEMS[index];
  const chip = useChipEntrance();

  const [extend, setExtend] = useState<"idle" | "pending" | "approved">("idle");
  const timer = useRef<number | null>(null);
  useEffect(() => () => {
    if (timer.current) window.clearTimeout(timer.current);
  }, []);
  const request = () => {
    if (extend !== "idle") return;
    setExtend("pending");
    timer.current = window.setTimeout(() => setExtend("approved"), PENDING_MS);
  };

  const rows = [
    { k: "window", v: `2h · approved by ${approver.handle}` },
    { k: "recording", v: "on" },
  ];
  const verdict = sys.entitled
    ? { label: "allow", tone: "allow" as const }
    : { label: "not visible", tone: "mute" as const };

  return (
    <div className="uc-scene uc-scene--orbit" ref={ref} onPointerEnter={pause} onPointerLeave={resume}>
      <div className="uc-scene-grid">
        <div className="uc-scene-figure">
          <ul className="uc-orbit" role="tablist" aria-label="Plant systems">
            {SYSTEMS.map((s, i) => (
              <motion.li key={s.id} style={{ "--ox": `${ORBIT[i].x}%`, "--oy": `${ORBIT[i].y}%` } as React.CSSProperties} {...chip(i)}>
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
          <UcStage cutout="cut-13" slots={{}} />
          <p className="uc-caption">{user.handle} · site visit · window closes on its own</p>
        </div>
        <div className="uc-scene-window">
          <UcSession
            title={TITLE}
            rows={rows}
            verdict={verdict}
            log="ticket · one appliance · opened per-incident"
            size="big"
            who={user}
            countdown={WINDOW_LEFT}
            grantSeconds={extend === "approved" ? EXTENSION : 0}
            all={SYSTEMS}
            selectedId={sys.id}
          />
          <div className="uc-extend">
            <button
              type="button"
              className="uc-attempt"
              onClick={request}
              disabled={extend !== "idle"}
              title={extend === "idle" ? undefined : "one extension per window"}
            >
              Request 1 h extension
            </button>
            {extend === "pending" ? (
              <UcPip state="pending" label={`pending · ${approver.handle}`} />
            ) : null}
            {extend === "approved" ? <UcPip state="approved" label="approved" /> : null}
          </div>
        </div>
      </div>
    </div>
  );
}
