"use client";

import { useCallback, useRef, type KeyboardEvent, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Lock } from "@phosphor-icons/react";

/* ============================================================
   UcWindow — a browser, because that is what the product actually is.

   The scenes used to paint UI onto a photographed laptop screen. At the
   size that screen really is, chrome had to be dropped, and a rectangle
   of tiles with no title bar reads as a mock-up of a desktop rather than
   as a browser. So the window comes off the laptop and stands beside the
   person at a size where it can be honest: dots, a title, a tab strip, an
   address bar. Those four things are what makes a reader believe they are
   looking at a session and not at an illustration.

   THE TAB SWITCH IS THE ARGUMENT. One sign-in, and the next tool opens in
   the same window without a second door. So the motion carries the point
   and is not decoration: the underline is a single shared element that
   travels between tabs (layoutId), the pane crossfades with a 4px lift,
   and the URL text morphs by crossfade. A reader watching the window sees
   the address change and nothing else happen — no login, no prompt.

   `active` IS AN INDEX, not an id, because it pairs directly with
   useAutoAdvance's cursor. Content is still keyed by tab id, which is
   what AnimatePresence needs to tell one pane from the next.

   THE DOTS ARE THE ONLY LITERAL COLOURS in this kit. They are the same
   three hex values IzAppWindow hardcodes; traffic lights are the same
   colour on every OS in both themes, so a token for them would be a
   token with one value.

   Keyboard: real buttons in a real tablist. Arrows move and take focus
   with them, Home/End jump, the inactive tabs are out of the tab order
   so one Tab press enters the strip and one leaves it.
   ============================================================ */

export type UcTab = {
  id: string;
  label: string;
  /** shown in the address bar; not necessarily a URL (a private host is not) */
  url: string;
  content: ReactNode;
};

type Props = {
  tabs: UcTab[];
  /** index into `tabs` */
  active: number;
  onSelect: (index: number) => void;
  title: string;
  className?: string;
};

const EASE: [number, number, number, number] = [0.2, 0.7, 0.2, 1];

export function UcWindow({ tabs, active, onSelect, title, className }: Props) {
  const reduced = useReducedMotion();
  const btns = useRef<(HTMLButtonElement | null)[]>([]);

  const tab = tabs[active] ?? tabs[0];
  const dur = reduced ? 0 : 0.32;
  const urlDur = reduced ? 0 : 0.16;

  const onKeyDown = useCallback(
    (e: KeyboardEvent<HTMLDivElement>) => {
      const last = tabs.length - 1;
      let next = -1;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") next = active >= last ? 0 : active + 1;
      else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = active <= 0 ? last : active - 1;
      else if (e.key === "Home") next = 0;
      else if (e.key === "End") next = last;
      if (next < 0) return;
      e.preventDefault();
      onSelect(next);
      btns.current[next]?.focus();
    },
    [active, onSelect, tabs.length],
  );

  return (
    <div className={`uc-win ${className ?? ""}`}>
      <div className="uc-win-bar">
        <span className="uc-dots" aria-hidden="true">
          <i style={{ background: "#FF5F57" }} />
          <i style={{ background: "#FEBC2E" }} />
          <i style={{ background: "#28C840" }} />
        </span>
        <span className="uc-win-title">{title}</span>
      </div>

      <div className="uc-win-tabs" role="tablist" aria-label={title} onKeyDown={onKeyDown}>
        {tabs.map((t, i) => {
          const on = i === active;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              id={`uc-tab-${t.id}`}
              aria-selected={on}
              aria-controls={`uc-panel-${t.id}`}
              tabIndex={on ? 0 : -1}
              data-on={on ? "true" : "false"}
              className="uc-win-tab"
              ref={(el) => {
                btns.current[i] = el;
              }}
              onClick={() => onSelect(i)}
            >
              <span className="uc-win-tab-label">{t.label}</span>
              {on ? (
                reduced ? (
                  <span className="uc-win-underline" />
                ) : (
                  <motion.span
                    layoutId="uc-tab-underline"
                    className="uc-win-underline"
                    transition={{ duration: dur, ease: EASE }}
                  />
                )
              ) : null}
            </button>
          );
        })}
      </div>

      <div className="uc-win-addr">
        <Lock weight="fill" aria-hidden="true" />
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={tab.url}
            className="uc-win-url"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: urlDur, ease: EASE }}
          >
            {tab.url}
          </motion.span>
        </AnimatePresence>
      </div>

      <div
        className="uc-win-body"
        role="tabpanel"
        id={`uc-panel-${tab.id}`}
        aria-labelledby={`uc-tab-${tab.id}`}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={tab.id}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            /* mode="wait" empties the pane for the whole exit before the
               next pane starts; at a symmetric 320ms that was a visible
               blank every 2.6s. The exit is the part nobody needs to
               watch, so it takes less than half the time the entrance
               does. */
            exit={{ opacity: 0, y: -4, transition: { duration: dur * 0.4, ease: EASE } }}
            transition={{ duration: dur, ease: EASE }}
          >
            {tab.content}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
