"use client";

import { useEffect, useRef, useState } from "react";

/* ============================================================
   IzDocNav — the contents rail for the technical pages.

   ▸ WHY NOT IzSideNav ◂ the marketing rail collapses to a column of
   dots and opens when you reach for it, which is right for a page
   that wants its argument looked at rather than its structure. These
   pages are the opposite: somebody arrives knowing what they want —
   the self-hosted runner section, the egress addresses, the port
   table — and the structure IS the thing they came for. So this one
   is always open, always showing every heading, and never asks to be
   clicked before it will tell you what is on the page.

   ▸ IT IS A RAIL, NOT A LAYOUT COLUMN ◂ fixed in the left gutter
   rather than a grid track, so the body keeps its own measure and
   nothing about the existing page has to be re-laid-out around it.
   Below 1240px there is no gutter to put it in and it is simply not
   rendered — the page reads exactly as it does today.

   ▸ ACTIVE STATE IS THE READING LINE, NOT INTERSECTION RATIO ◂ a
   section is current once its top has passed a line near the top of
   the viewport, which is how a reader experiences "I am in this
   section" — ratios flicker on tall sections and on short ones.
   ============================================================ */

export type DocNavItem = { id: string; label: string };

/** the sticky site nav, plus air */
const READ_LINE = 140;

export function IzDocNav({ items, label = "Contents" }: { items: DocNavItem[]; label?: string }) {
  const [active, setActive] = useState(0);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!items.length) return;
    let frame = 0;
    const read = () => {
      frame = 0;
      const tops = items.map((i) => {
        const el = document.getElementById(i.id);
        return el ? el.getBoundingClientRect().top : Number.POSITIVE_INFINITY;
      });
      /* the last section whose top is above the reading line */
      let next = 0;
      tops.forEach((t, i) => {
        if (t - READ_LINE <= 0) next = i;
      });
      setActive(next);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(read);
    };
    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [items]);

  if (items.length < 2) return null;

  return (
    <nav className="izdn" aria-label={label} ref={navRef}>
      <span className="izdn-label">{label}</span>
      <ol className="izdn-list">
        {items.map((it, i) => (
          <li key={it.id}>
            <a
              href={`#${it.id}`}
              className={i === active ? "is-on" : undefined}
              aria-current={i === active ? "true" : undefined}
            >
              {it.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
