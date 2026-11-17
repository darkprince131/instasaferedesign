"use client";

import { useEffect, useRef, useState } from "react";

import type { Icon } from "@phosphor-icons/react";

/* ============================================================
   AcademyRail — the left sidebar for /academy.

   ▸ WHY NOT IzSideNav OR IzDocNav ◂ IzSideNav collapses to dots and
   opens when reached for, which suits a page that wants its argument
   read in order. IzDocNav is always open but floats in the page
   gutter, so it disappears below 1240px. This page is a catalogue:
   somebody arrives wanting the certification tiers or the labs, and
   the structure is the thing they came for. So the rail is a LAYOUT
   COLUMN, the way GitLab's solution pages carry one.

   ▸ IT DOES NOT SCROLL INSIDE ITSELF ◂ an earlier version was a
   sticky box with `overflow-y: auto`, which gave the page a second
   scrollbar that stole the wheel whenever the pointer crossed it. The
   list is seven rows now and fits any laptop screen, so the rail is
   sticky and nothing more. If it ever outgrows the viewport, shorten
   the list rather than putting the scrollbar back.

   ▸ BELOW 1024px IT IS NOT A SIDEBAR ◂ no room for two tracks, so the
   same markup renders as a contents block above the body (CSS only).

   ▸ ACTIVE STATE IS THE READING LINE ◂ the last section whose top has
   crossed a line near the top of the viewport. Intersection ratios
   flicker on sections shorter or taller than the band.
   ============================================================ */

export type RailItem = { id: string; label: string; icon: Icon };

/** the sticky site nav is 66px; leave it plus air */
const SCROLL_MARGIN = 90;
const READ_LINE = 150;

export function AcademyRail({ items, label = "On this page" }: { items: RailItem[]; label?: string }) {
  const [active, setActive] = useState(items[0]?.id ?? "");
  const frame = useRef(0);

  /* Anchor targets belong to the page, so the nav offset is applied to
     them here rather than as a global scroll-padding rule that would
     also move every other in-page link on the site. */
  useEffect(() => {
    for (const it of items) {
      const el = document.getElementById(it.id);
      if (el) el.style.scrollMarginTop = `${SCROLL_MARGIN}px`;
    }
  }, [items]);

  useEffect(() => {
    const read = () => {
      frame.current = 0;
      let next = items[0]?.id ?? "";
      for (const it of items) {
        const el = document.getElementById(it.id);
        if (el && el.getBoundingClientRect().top - READ_LINE <= 0) next = it.id;
      }
      setActive((p) => (p === next ? p : next));
    };
    const onScroll = () => {
      if (!frame.current) frame.current = requestAnimationFrame(read);
    };
    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (frame.current) cancelAnimationFrame(frame.current);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [items]);

  return (
    <nav className="izac-rail" aria-label={label}>
      <div className="izac-rail-in">
        <span className="izac-rail-label">{label}</span>
        <ul>
          {items.map(({ id, label: text, icon: Ico }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className={id === active ? "is-on" : undefined}
                aria-current={id === active ? "true" : undefined}
              >
                <Ico size={16} weight="regular" aria-hidden="true" />
                <span>{text}</span>
              </a>
            </li>
          ))}
        </ul>
        <a className="izac-rail-cta" href="https://instasafe.trainercentralsite.com/">
          Course catalogue
        </a>
      </div>
    </nav>
  );
}
