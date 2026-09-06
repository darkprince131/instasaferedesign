"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { IzAvatar, type IzUser } from "@/components/home2/izUsers";

/* ============================================================
   UcConsole — what InstaSafe decided about the app she just opened.

   Rendered TWICE per scene from the same data: big beside the person
   (readable), and mini registered onto the photographed laptop screen
   so the machine is not blank and the two change together. Everything
   inside is sized in em, so the mini copy is the same component at a
   smaller font-size — not a second layout that could drift.

   Rows are the four checks the product actually makes (identity,
   device, policy, route) plus one log line. Values come from the
   persona record; nothing here is a number or a claim.

   THE `extra` ROW EXISTS SO SAMENESS CAN BE SHOWN. SRA-02 runs the same
   session from six networks; the four checks resolve identically every
   time, and the only thing that moves is a fifth row naming where she
   is. It carries the same `data-ok` verdict as its neighbours — reading
   `same policy` against a changing network is the whole argument, so it
   belongs in the row grid rather than in a caption underneath.
   ============================================================ */

export type ConsoleApp = {
  id: string;
  name: string;
  kind: string;      // "SAML" | "OIDC" | "TCP · 8443"
  route: string;     // "device → app, direct"
  /** logo / pictogram shown beside the name so the console matches its tile */
  icon?: string;
};

type Props = {
  app: ConsoleApp;
  user: { handle: string; device: string; policy: string };
  size: "big" | "mini";
  /** a fifth row, before the log line; verdict is always `same policy` */
  extra?: { k: string; v: string; icon?: string };
  /** the signed-in person, shown where a real app keeps its account menu */
  who?: IzUser;
  /**
   * THE LOG LINE'S CLOCK. SRA-01's only ambient move is this stamp
   * advancing on its own, so the timestamp is the caller's to own — a
   * console that hard-codes one time is a screenshot, and a screenshot
   * cannot say "the session is still being written".
   */
  stamp?: string;
};

const EASE = [0.2, 0.7, 0.2, 1] as const;

export function UcConsole({ app, user, size, extra, who, stamp = "09:41:22" }: Props) {
  const reduce = useReducedMotion();
  const dur = reduce ? 0 : 0.28;
  return (
    <div className={`uc-console uc-console--${size}`}>
      <div className="uc-console-bar">
        <span className="uc-dots" aria-hidden="true">
          <i style={{ background: "#FF5F57" }} /><i style={{ background: "#FEBC2E" }} /><i style={{ background: "#28C840" }} />
        </span>
        <span className="uc-console-title">InstaSafe · session</span>
        {who ? <span className="uc-console-who"><IzAvatar user={who} size={size === "mini" ? 12 : 20} /></span> : null}
      </div>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={app.id}
          className="uc-console-body"
          initial={{ opacity: 0, y: 3 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, transition: { duration: dur * 0.4 } }}
          transition={{ duration: dur, ease: EASE }}
        >
          <div className="uc-console-app">
            <b>{app.icon ? <img className="uc-console-pic" src={app.icon} alt="" /> : null}{app.name}</b>
            <span>{app.kind}</span>
          </div>
          <dl className="uc-console-rows">
            <div><dt>identity</dt><dd>{user.handle}</dd><dd data-ok><img className="uc-verdict-pic" src="/illustrations/contexts/ok.svg" alt="" />verified</dd></div>
            <div><dt>device</dt><dd>{user.device}</dd><dd data-ok><img className="uc-verdict-pic" src="/illustrations/contexts/ok.svg" alt="" />posture ok</dd></div>
            <div><dt>policy</dt><dd>{user.policy}</dd><dd data-ok><img className="uc-verdict-pic" src="/illustrations/contexts/ok.svg" alt="" />matched</dd></div>
            <div><dt>route</dt><dd>{app.route}</dd><dd data-ok><img className="uc-verdict-pic" src="/illustrations/contexts/ok.svg" alt="" />allow</dd></div>
            {extra ? (
              /* ONLY THIS VALUE CROSSFADES. SRA-02's argument is that
                 nothing else moves, so the body is kept on one key and
                 the network name swaps inside its own cell — the four
                 checks above it never redraw, which is the claim. */
              <div><dt>{extra.k}</dt><dd>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={extra.v}
                    className="uc-console-swap"
                    initial={{ opacity: 0, y: 2 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, transition: { duration: dur * 0.4 } }}
                    transition={{ duration: dur, ease: EASE }}
                  >
                    {extra.icon ? <img className="uc-console-pic" src={extra.icon} alt="" /> : null}{extra.v}
                  </motion.span>
                </AnimatePresence>
              </dd><dd data-ok>same policy</dd></div>
            ) : null}
          </dl>
          <div className="uc-console-log">{stamp} · allow · {user.handle} → {app.name.toLowerCase()}</div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
