"use client";

import { ArrowUpRight } from "@phosphor-icons/react";
import type { CtaLink } from "./solutions-types";

/* ============================================================
   IzAside — the honest-scope note. "This is not a password vault."
   "Do not replace VDI where the desktop IS the product." "Shadow
   SaaS discovery is a CASB job, not this one."

   DELIBERATELY NOT A WARNING CALLOUT. Same reasoning as
   `.izin-scope` on the industry pages: telling a technical buyer
   what the product does not do is a trust move, and dressing it in
   an amber panel with an exclamation mark turns an asset into a
   disclaimer. So: a hairline rule down the left, a mono label, one
   paragraph, no fill and no icon. It reads as an editor's margin
   note, which is exactly what it is.

   One paragraph, by contract. If a scope note needs two, the second
   one is arguing rather than conceding, and it belongs in the
   section above.
   ============================================================ */

export function IzAside({
  label,
  text,
  href,
  className,
}: {
  label: string;
  text: string;
  href?: CtaLink;
  className?: string;
}) {
  return (
    <aside className={className ? `izso-aside ${className}` : "izso-aside"}>
      <span className="izso-aside-lab">{label}</span>
      <p>{text}</p>
      {href && (
        <a className="izso-aside-link" href={href.href}>
          {href.label}
          <ArrowUpRight weight="bold" aria-hidden="true" />
        </a>
      )}
    </aside>
  );
}
