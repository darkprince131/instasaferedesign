"use client";

/* ============================================================
   IzAnnounceBar — the sticky strip above the nav.

   The next event's name slides across a short bar, with a Register
   now at the end of it and a cross to close. The pattern is the one
   retail sites use for an offer strip, which is the reference asked
   for: one line, full width, low height, always at the top.

   ---- IT IS NOT THERE WHEN THERE IS NOTHING TO SAY ----

   With no upcoming event in lib/events.ts the component returns null
   and sets no height. That is the whole reason the height is carried
   by `body:has(.izann)` in izannounce.css rather than by a variable
   this component writes: an absent or dismissed bar simply is not in
   the document, so the nav is flush against the top with no reserved
   gap and no layout shift, and nothing has to be reset on unmount.

   ---- DISMISSAL ----

   The cross writes the event's slug to localStorage, so closing it
   closes THAT event and a new one shows again by itself. Nobody has
   to remember to re-enable anything.

   The read happens in an effect, not during render: localStorage does
   not exist on the server, and reading it during render would make
   the server and client markup disagree. So the bar starts hidden and
   appears once the check has run. An announcement that fades in a
   frame late is not a problem; a hydration mismatch on every page of
   the site is.

   ---- MOTION ----

   The slide is a CSS translate on a duplicated track, paused on hover
   and on focus so a reader can actually get to the link, and switched
   off entirely under prefers-reduced-motion — where the line simply
   sits still and centred. A marquee nobody can stop is an
   accessibility failure (WCAG 2.2.2), not a flourish.
   ============================================================ */

import { useEffect, useState } from "react";
import { ArrowRight, X } from "@phosphor-icons/react";

import {
  announcement,
  eventWhen,
  isEvent,
  type IzEvent,
  type IzNotice,
} from "@/lib/events";
import "./izannounce.css";

const KEY = "iz-ann-dismissed";

export function IzAnnounceBar({ item }: { item?: IzEvent | IzNotice | null }) {
  /* The next real event when there is one, else the standing notice.
     Only ever null if somebody sets STANDING_NOTICE to null too. */
  const ev = item ?? announcement();
  const [shown, setShown] = useState(false);

  useEffect(() => {
    if (!ev) return;
    let dismissed: string | null = null;
    try {
      dismissed = window.localStorage.getItem(KEY);
    } catch {
      /* private window, blocked storage — show the bar rather than hide it */
    }
    if (dismissed !== ev.slug) setShown(true);
  }, [ev]);

  if (!ev || !shown) return null;

  function close() {
    try {
      window.localStorage.setItem(KEY, ev!.slug);
    } catch {
      /* nothing to do: it reappears next visit, which is the safe failure */
    }
    setShown(false);
  }

  /* the line is rendered twice so the track can translate by exactly
     -50% and meet itself: one copy is never enough for a seamless loop */
  const line = (
    <span className="izann-line" key="l">
      <span className="izann-kind">{ev.kind}</span>
      <span className="izann-t">{ev.title}</span>
      {/* a notice has no date, and an empty chip would still take its
          gap, so the element is absent rather than blank */}
      {isEvent(ev) ? <span className="izann-when">{eventWhen(ev)}</span> : null}
    </span>
  );

  return (
    <aside className="izann" aria-label="Announcement">
      <div className="izann-in">
        <div className="izann-vp">
          <div className="izann-track">
            {line}
            {/* the second copy is decoration: one announcement, read once */}
            <span className="izann-line" aria-hidden="true">
              <span className="izann-kind">{ev.kind}</span>
              <span className="izann-t">{ev.title}</span>
              {isEvent(ev) ? (
                <span className="izann-when">{eventWhen(ev)}</span>
              ) : null}
            </span>
          </div>
        </div>

        <a className="izann-cta" href={ev.href}>
          {ev.cta ?? "Register now"}
          <ArrowRight size={14} weight="bold" aria-hidden="true" />
        </a>

        <button
          type="button"
          className="izann-x"
          onClick={close}
          aria-label="Close announcement"
        >
          <X size={14} weight="bold" aria-hidden="true" />
        </button>
      </div>
    </aside>
  );
}
