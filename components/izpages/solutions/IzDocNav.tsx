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

   ▸ IT STANDS DOWN AT THE FOOTER ◂ being fixed, it stayed on screen
   after the article ended and sat on top of the footer's first
   column — eleven footer links were underneath it on the GitLab page,
   unreadable and unclickable. Worse at 110% browser zoom, where the
   viewport is shorter in CSS pixels and the footer fills more of it,
   which is how it was reported. A contents rail has nothing to say
   once there are no more contents, so it fades out as the footer
   arrives.
   ============================================================ */

export type DocNavItem = { id: string; label: string };

/** the sticky site nav, plus air */
const READ_LINE = 140;

export function IzDocNav({ items, label = "Contents" }: { items: DocNavItem[]; label?: string }) {
  const [active, setActive] = useState(0);
  const [atFooter, setAtFooter] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  /* Watch the footer rather than measure the article's end: the footer
     is one element, it is the thing being covered, and an observer on
     it costs nothing on every frame of the scroll handler above. */
  useEffect(() => {
    const foot = document.querySelector("footer[role='contentinfo']");
    if (!foot) return;
    const io = new IntersectionObserver(
      ([e]) => setAtFooter(e.isIntersecting),
      /* a little early, so the rail is gone before the first footer
         link reaches it rather than fading out underneath one */
      { rootMargin: "0px 0px -56px 0px" },
    );
    io.observe(foot);
    return () => io.disconnect();
  }, []);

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
    <nav
      className={atFooter ? "izdn is-away" : "izdn"}
      aria-label={label}
      ref={navRef}
      /* hidden from the reader AND from the accessibility tree: a rail
         that cannot be seen or clicked should not be the next thing a
         screen reader reaches while the user is in the footer. */
      aria-hidden={atFooter || undefined}
    >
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
