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
     - IzAnnounceBar, the strip under the nav. It falls back to
       STANDING_NOTICE below when there is no upcoming event, so the
       bar is never blank.
     - The Webinars section of /resource-center, which leads with the
       upcoming one when there is one.

   ▸ EVENTS IS EMPTY ON PURPOSE ◂

   An events banner is a public claim that a specific event is
   happening on a specific date and can be registered for. Inventing a
   plausible-looking one to make the component visible would put a
   fabricated event on a live marketing site, so EVENTS ships empty and
   nothing here asserts a date that nobody has confirmed.

   That is why STANDING_NOTICE exists. The bar should not be blank
   while we wait for the next event to be scheduled, so it falls back
   to something that is true today and needs no date: a line pointing
   at a page we have actually published. The moment a real event is
   added to EVENTS it takes over, chip, date, Register now and all.

   The Webinars block on /resource-center does NOT use the fallback —
   it reads EVENTS only, because a notice is not a session and has no
   business sitting above the recordings.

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

/* ============================================================
   THE FALLBACK

   Not an event: no date, no registration, and it must stay that way.
   Whatever goes here is on every page of the site, so it has to be
   true without qualification and worth a reader's one glance.

   Set it to null to have no bar at all when nothing is scheduled.
   ============================================================ */

export type IzNotice = {
  slug: string;
  /** the chip, e.g. "New" — keep it to a word */
  kind: string;
  title: string;
  href: string;
  cta: string;
};

export const STANDING_NOTICE: IzNotice | null = {
  slug: "pqc-briefing",
  kind: "New",
  title:
    "Harvest now, decrypt later: traffic recorded today, opened once a quantum computer exists",
  href: "/harvest-now-decrypt-later-protection/",
  cta: "Read the briefing",
};

/** What the bar shows: the next real event, else the standing notice,
 *  else nothing. The event always wins — a dated session a reader can
 *  register for beats a page they can read whenever. */
export function announcement(now: number = Date.now()): IzEvent | IzNotice | null {
  return nextEvent(now) ?? STANDING_NOTICE;
}

/** An event carries a date; a notice does not. The bar uses this to
 *  decide whether to render the when-chip at all. */
export function isEvent(a: IzEvent | IzNotice): a is IzEvent {
  return "date" in a;
}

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
