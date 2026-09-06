"use client";

import type { ReactNode } from "react";

/* ============================================================
   UcDeviceScreen — what sits inside the photographed bezel.

   The stage has already done the hard part (the matrix3d); this is the
   surface treatment that makes a DOM rectangle look like it is behind
   glass rather than pasted on top: a dark ground the photograph's
   blank matte screen was shot to match, and a 1px inner edge so the
   content stops short of the bezel the way real content does.

   IT IS DELIBERATELY THIN. A 206px surface holds a few marks and a
   status line. Anything more becomes unreadable at the width a scene
   actually gets, so the panels beside the person carry the argument
   and this carries the evidence that the argument is happening on a
   real machine.
   ============================================================ */

type Props = {
  children: ReactNode;
  /** a mono line along the bottom of the screen */
  status?: ReactNode;
};

export function UcDeviceScreen({ children, status }: Props) {
  return (
    <div className="uc-screen">
      <div className="uc-screen-body">{children}</div>
      {status ? <div className="uc-screen-status">{status}</div> : null}
    </div>
  );
}
