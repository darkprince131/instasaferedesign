"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { IzAvatar, type IzUser } from "@/components/home2/izUsers";

/* ============================================================
   UcReach — what the same person can REACH under the two models.

   UcConsole answers "what did InstaSafe decide about the app she
   opened". This answers a different question: with a VPN, the thing
   she asked for and the four things she did not are equally reachable,
   because network membership is the product.

   IT USED TO BE TWO COLUMNS AND THAT WAS THE WEAKER DRAWING. Side by
   side, the reader compares two static lists and the difference is a
   fact they have to assemble. One column with a switch over it makes
   the difference HAPPEN: the same six rows are on screen, the reader
   flips the model, and four of them collapse out of existence under
   their hand. Nothing about the argument changed; who performs it did.

   ABSENT, NOT STRUCK THROUGH. A crossed-out row says "you were denied"
   — a door she can see and rattle. The product's claim is stronger and
   stranger: for the four that are not hers, there is no door. So in
   InstaSafe mode those rows animate to height zero and leave, which is
   what "not visible" looks like when you watch it happen; the two that
   remain stay in place under `layout` rather than jumping up.

   REACHABLE IS NEVER GREEN. The VPN column's verdict is --tx-mute for
   every resource including the two she is entitled to, because being
   reachable is the problem being described, not a pass. Only InstaSafe
   mode spends --allow, and only on her own two.

   Sized in em like UcConsole, so the mini copy mapped onto the
   photographed laptop is this component at a smaller font-size rather
   than a second layout that could drift. Mini keeps all six rows in
   both modes — a laptop screen that empties out is just a dark
   rectangle, and the mapped pane's job is to say which model is
   showing, which it does by changing every verdict at once.
   ============================================================ */

export type ReachResource = {
  /** the pictogram the tile carries, repeated in the row so the two read as one thing */
  icon?: string;
  id: string;
  name: string;
  /** protocol · port, as the persona records spell it */
  kind: string;
};

export type ReachRow = ReachResource & { entitled: boolean };

type Props = {
  /** every resource on the network, in tile order */
  resources: ReachRow[];
  /** the chip the reader is on — highlights its row, never changes a verdict */
  selectedId?: string;
  mode: "vpn" | "instasafe";
  size: "big" | "mini";
  /** the signed-in person, shown where a real app keeps its account menu */
  who?: IzUser;
};

const EASE = [0.2, 0.7, 0.2, 1] as const;

const HEAD = {
  vpn: "VPN · network member",
  instasafe: "InstaSafe · per-app",
} as const;

const OK = "/illustrations/contexts/ok.svg";
const WARN = "/illustrations/contexts/warn.svg";

function Verdict({ mode, entitled }: { mode: "vpn" | "instasafe"; entitled: boolean }) {
  const v = mode === "vpn" ? "reachable" : entitled ? "allow" : "absent";
  return (
    <span className="uc-reach-verdict" data-v={v}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="uc-verdict-pic" src={mode === "vpn" ? WARN : OK} alt="" decoding="async" />
      {mode === "vpn" ? "reachable" : "allow"}
    </span>
  );
}

export function UcReach({ resources, selectedId, mode, size, who }: Props) {
  const reduce = useReducedMotion();
  const dur = reduce ? 0 : 0.28;
  const big = size === "big";
  /* in InstaSafe mode the four that are not hers are not rendered at
     all — AnimatePresence gives them the exit that makes the point */
  const shown = mode === "vpn" ? resources : resources.filter((r) => r.entitled);

  return (
    <div className={`uc-console uc-console--${size} uc-reach uc-reach--${size}`}>
      <div className="uc-console-bar">
        <span className="uc-dots" aria-hidden="true">
          <i style={{ background: "#FF5F57" }} />
          <i style={{ background: "#FEBC2E" }} />
          <i style={{ background: "#28C840" }} />
        </span>
        <span className="uc-console-title">InstaSafe · reach</span>
        {who ? (
          <span className="uc-console-who">
            <IzAvatar user={who} size={big ? 20 : 12} />
          </span>
        ) : null}
      </div>

      {big ? (
        <div className="uc-console-body">
          <h4 className="uc-reach-col-head">{HEAD[mode]}</h4>
          <div className="uc-reach-list">
            <AnimatePresence initial={false}>
              {shown.map((r) => (
                <motion.div
                  key={r.id}
                  layout={reduce ? false : true}
                  initial={reduce ? false : { opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0, transition: { duration: dur, ease: EASE } }}
                  transition={{ duration: dur, ease: EASE }}
                  style={{ overflow: "hidden" }}
                >
                  <div className="uc-reach-row" data-on={r.id === selectedId || undefined}>
                    <span className="uc-reach-name">
                      {r.icon ? (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img className="uc-reach-pic" src={r.icon} alt="" decoding="async" />
                      ) : null}
                      {r.name}
                    </span>
                    <span className="uc-reach-kind">{r.kind}</span>
                    <Verdict mode={mode} entitled={r.entitled} />
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
          <div className="uc-console-log">
            lateral movement · VPN: possible · InstaSafe: none
          </div>
        </div>
      ) : (
        <div className="uc-console-body uc-reach-list">
          <h4 className="uc-reach-col-head">{HEAD[mode]}</h4>
          {resources.map((r) => {
            const gone = mode === "instasafe" && !r.entitled;
            return (
              <div
                key={r.id}
                className={`uc-reach-row${gone ? " uc-reach-row--absent" : ""}`}
                data-on={r.id === selectedId || undefined}
                aria-label={gone ? `${r.name} not visible` : undefined}
              >
                <span className="uc-reach-name" aria-hidden={gone || undefined}>
                  {!gone && r.icon ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img className="uc-reach-pic" src={r.icon} alt="" decoding="async" />
                  ) : null}
                  {gone ? "" : r.name}
                </span>
                <span className="uc-reach-verdict" data-v={gone ? "absent" : mode === "vpn" ? "reachable" : "allow"}>
                  {gone ? "not visible" : mode === "vpn" ? "reachable" : "allow"}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
