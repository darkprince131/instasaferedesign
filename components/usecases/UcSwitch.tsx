"use client";

import { useId } from "react";
import { motion, useReducedMotion } from "framer-motion";

/* ============================================================
   UcSwitch — two states, and the reader owns which one is showing.

   The orbit chips answer "which thing did she open"; a switch answers a
   different and blunter question — "under which of two models". SRA-02
   and VPN-01 both make an argument that only exists in the COMPARISON
   (same policy from two places; two ways of granting reach), and a
   six-chip ring cannot hold a comparison: it offers six equal choices
   when the point is that there are exactly two sides and the reader
   should be able to flip between them at will.

   IT IS A SWITCH, NOT A TAB STRIP. role="switch" with aria-checked,
   because the two ends are not two views of one thing — they are on and
   off of a single condition, and a screen reader that says "switch,
   InstaSafe, checked" has told the whole story. Space and enter come
   free from the native button; the arrows are added so a keyboard
   reader can PICK a side rather than only toggle, which matters when
   they want to sit on one end and read the rows underneath.

   THE THUMB IS THE SCENE'S ONE ORANGE. It carries the only --accent
   border on the page it appears on, and in a scene where chips also
   exist those chips drop to --line-strong — one orange, and it belongs
   to the thing the reader is holding. layoutId does the travel, so the
   thumb is a single element that moves rather than two that swap; the
   spring is the kit's 400/28. Under prefers-reduced-motion the layout
   transition collapses to zero and the thumb is simply already there.
   ============================================================ */

export type UcSwitchEnd = {
  label: string;
  /** 20px pictogram from /illustrations/contexts — the end's subject, not decoration */
  icon?: string;
};

type Props = {
  a: UcSwitchEnd;
  b: UcSwitchEnd;
  value: "a" | "b";
  onChange: (v: "a" | "b") => void;
  /** the condition being switched, for assistive tech */
  label?: string;
};

const SPRING = { type: "spring" as const, stiffness: 400, damping: 28 };

export function UcSwitch({ a, b, value, onChange, label }: Props) {
  const reduce = useReducedMotion();
  const id = useId();
  const ends: [("a" | "b"), UcSwitchEnd][] = [["a", a], ["b", b]];

  return (
    <button
      type="button"
      role="switch"
      aria-checked={value === "b"}
      aria-label={label}
      className="uc-switch"
      onClick={() => onChange(value === "a" ? "b" : "a")}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
          e.preventDefault();
          onChange("a");
        } else if (e.key === "ArrowRight" || e.key === "ArrowDown") {
          e.preventDefault();
          onChange("b");
        }
      }}
    >
      {ends.map(([k, end]) => (
        <span key={k} className="uc-switch-end" data-on={value === k || undefined}>
          {value === k ? (
            <motion.span
              layoutId={`${id}-thumb`}
              className="uc-switch-thumb"
              transition={reduce ? { duration: 0 } : SPRING}
            />
          ) : null}
          {end.icon ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img className="uc-switch-pic" src={end.icon} alt="" decoding="async" />
          ) : null}
          <span className="uc-switch-label">{end.label}</span>
        </span>
      ))}
    </button>
  );
}
