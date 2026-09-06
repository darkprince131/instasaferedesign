"use client";

import type { ReactNode } from "react";

/* ============================================================
   UcPanel — the console surface a scene's argument lives on.

   The brief put the argument on the device screen. Measured, that
   screen is 206px at desktop width and 71px on a phone, so it can hold
   a hint and nothing more. The panel is the correction: it is as large
   as the layout allows, it holds real text at a readable size, it
   themes, and it survives the mobile stack. The screen keeps a
   supporting detail; the panel carries the point.

   Its surface is IzAppWindow's, deliberately — same 1px --line border,
   same --r-card radius, same --inset. A visitor who has seen the
   product console should recognise this as the same product, not as an
   illustration of one.
   ============================================================ */

type Props = {
  /** mono kicker along the panel's head */
  label?: string;
  /** right-aligned status text in the head */
  meta?: ReactNode;
  children: ReactNode;
  className?: string;
};

export function UcPanel({ label, meta, children, className }: Props) {
  return (
    <div className={`uc-panel ${className ?? ""}`}>
      {label || meta ? (
        <div className="uc-panel-head">
          {label ? <span className="uc-panel-label">{label}</span> : null}
          {meta ? <span className="uc-panel-meta">{meta}</span> : null}
        </div>
      ) : null}
      <div className="uc-panel-body">{children}</div>
    </div>
  );
}
