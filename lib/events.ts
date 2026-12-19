/* ============================================================
   events.ts — the one place an upcoming event is declared.

   WHERE THE EVENTS COME FROM. They are not written here. The real
   calendar lives in Zoho Backstage at meetups.instasafe.com, and
   lib/scripts/fetch-events.mjs reads its public endpoint at build
   time and writes events.generated.ts. Add or change an event in
   Backstage and it reaches the site on the next deploy; nobody has to
   remember to also edit the repository, and the two cannot drift.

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

   STANDING_NOTICE is the fallback for the weeks with nothing booked.
   The bar should not be blank then, so it shows something true that
   needs no date — a line pointing at a page we have published — and
   an event always takes over when there is one.

   EXTRA_EVENTS is for anything the portal does not carry. It is empty,
   and it should stay that way while Backstage is the system of
   record: an event written here by hand is an event nobody will
   remember to delete. Add one only to announce something the portal
   genuinely cannot hold.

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

import { GENERATED_EVENTS } from "./events.generated";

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

/** Hand-written events, for anything Backstage does not carry. */
export const EXTRA_EVENTS: IzEvent[] = [];

/* ============================================================
   WHERE "REGISTER NOW" ACTUALLY GOES

   Backstage gives each event a page on its own portal, and that is
   what the generated file carries. Sometimes registration is not
   taken there — Beyond Q-Day is run as a Zoho Meeting session and
   signs people up on meeting.zoho.com — so the portal page is one
   click away from the thing the button promises.

   Keyed by slug, which is Backstage's `eventKey`. It lives HERE and
   not in events.generated.ts because that file is rewritten by the
   fetch script on every build: an override written there would last
   until the next deploy and then quietly revert to the portal page,
   which is the kind of regression nobody notices for weeks.

   An entry for an unknown slug does nothing, so a stale one is
   harmless — but delete it when its event is over, or it will be
   waiting for a slug Backstage may one day reuse.
   ============================================================ */
export const REGISTRATION_OVERRIDES: Record<string, string> = {
  PostQuantumCrypotgraphy:
    "https://meeting.zoho.com/meeting/register?sessionId=1033711378",
};

/** Everything the readers see: the portal's calendar plus any manual
 *  entry, with registration links redirected where we hold a better
 *  one. Order does not matter, nextEvent() sorts. */
export const EVENTS: IzEvent[] = [...GENERATED_EVENTS, ...EXTRA_EVENTS].map(
  (e) => {
    const href = REGISTRATION_OVERRIDES[e.slug];
    return href ? { ...e, href } : e;
  },
);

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
