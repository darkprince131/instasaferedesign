/* ============================================================
   events.ts — the one place an upcoming event is declared.

   WHY THIS FILE EXISTS. Nothing in the repository knew what the next
   event was. `WEBINARS` in lib/resource-center.ts is a hand-kept list
   of YouTube ids for recordings that have already happened, and it
   carries no dates at all, so "the latest one" could only ever mean
   "whichever is first in the array". A banner that says REGISTER NOW
   has to know the event has not happened yet, and only a date can
   tell it that.

   WHO READS IT:
     - IzAnnounceBar, the sticky strip above the nav.
     - The Webinars section of /resource-center, which leads with the
       upcoming one when there is one.

   ▸ IT IS EMPTY ON PURPOSE ◂

   An events banner is a public claim that a specific event is
   happening on a specific date and can be registered for. Inventing a
   plausible-looking one to make the component visible would put a
   fabricated event on a live marketing site, so the list ships empty
   and EVERY READER RENDERS NOTHING UNTIL A REAL EVENT IS ADDED. The
   bar does not reserve space, shift the layout or appear in the DOM
   while the list has no upcoming entry.

   TO PUBLISH ONE: add an entry below. It appears within one build.

     {
       slug: "pqc-briefing-feb",
       title: "Harvest now, decrypt later: what to do before 2030",
       date: "2027-02-11T10:30:00+05:30",   // starts
       ends: "2027-02-11T11:30:00+05:30",   // optional, for all-day
       kind: "Webinar",                      // shown on the chip
       blurb: "Where recorded traffic is exposed, and the order to fix it in.",
       href: "https://...",                  // the registration page
       cta: "Register now",                  // optional, this is the default
     }

   DATES ARE ISO 8601 WITH AN OFFSET. Not "11 Feb". A bare date is read
   as UTC, which puts an IST morning event on the wrong side of
   midnight for half the audience and makes the banner vanish a day
   early for the rest.
   ============================================================ */

export type IzEvent = {
  /** stable id, used as the dismissal key for the banner */
  slug: string;
  title: string;
  /** ISO 8601 with an offset, e.g. 2027-02-11T10:30:00+05:30 */
  date: string;
  /** optional end; when absent the event is "over" at `date` */
  ends?: string;
  /** Webinar, Conference, Roundtable, Workshop … shown on the chip */
  kind: string;
  blurb?: string;
  /** where Register now goes */
  href: string;
  /** defaults to "Register now" */
  cta?: string;
};

/** Upcoming events, newest first or not — order does not matter, the
 *  readers sort. Empty until somebody has a real one to announce. */
export const EVENTS: IzEvent[] = [];

/** When the event is considered past: its end if it has one, else its
 *  start. An event without an end disappears the moment it begins,
 *  which is the right default for a webinar nobody can still join. */
function overAt(e: IzEvent): number {
  return new Date(e.ends ?? e.date).getTime();
}

/**
 * The next event that has not finished, or null.
 *
 * TAKES `now` SO IT CAN BE RENDERED ON THE SERVER. Called with no
 * argument during a build, it uses build time, which is what every
 * static page in this site is baked against anyway; the banner then
 * stops showing a finished event at the next deploy. Callers that
 * must be exact past that can pass a client clock after hydration.
 */
export function nextEvent(now: number = Date.now()): IzEvent | null {
  const live = EVENTS.filter((e) => overAt(e) > now);
  if (live.length === 0) return null;
  return live.sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime(),
  )[0];
}

/** "11 Feb 2027, 10:30 IST" — for the chip beside the title. */
export function eventWhen(e: IzEvent): string {
  const d = new Date(e.date);
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Kolkata",
  }).format(d);
}
