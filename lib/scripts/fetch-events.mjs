/* ============================================================
   fetch-events.mjs — pull the upcoming events off Zoho Backstage.

   WHERE THE DATA COMES FROM. The events portal at
   meetups.instasafe.com is a Zoho Backstage site, and its own front
   end reads this endpoint:

     /backstage/public/portals/<portalId>/eventsMeta?type=live

   It is public and unauthenticated — the same request any visitor's
   browser makes when the listing page loads — so there is no key to
   keep and nothing to rotate. It returns the live (not past) events
   with their names, summaries, categories and, crucially, dates that
   already carry the IST offset in `tzStartDate`.

   WHY A BUILD STEP AND NOT A FETCH IN THE PAGE. The site is exported
   as static HTML; there is no server at runtime to ask. Doing it in
   the browser instead would mean every page on the site making a
   cross-origin request to a third party before it could decide
   whether to show a strip 38px tall — a request on every page load,
   for every visitor, to render an announcement. So it happens once,
   here, at build time, and the result is committed.

   ▸ THIS SCRIPT NEVER FAILS THE BUILD ◂

   If Backstage is slow, down, or changes shape, the existing
   generated file is left exactly as it is and the build carries on.
   A marketing site must not stop deploying because an events portal
   had a bad minute. The cost of that choice is that the banner can go
   stale between deploys, which is the right way round: a slightly old
   event is a smaller problem than a site that will not build.

   Run by hand:  node lib/scripts/fetch-events.mjs
   Run in CI:    npm run prebuild
   ============================================================ */

import { writeFileSync, readFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const HERE = dirname(fileURLToPath(import.meta.url));
const OUT = join(HERE, "..", "events.generated.ts");

const PORTAL = "684452730";
const ORIGIN = "https://meetups.instasafe.com";
const API = `${ORIGIN}/backstage/public/portals/${PORTAL}/eventsMeta?page=1&pageSize=25&type=live`;

/* An event page lives at the portal root under its own key:
   eventKey "PostQuantumCrypotgraphy" -> /PostQuantumCrypotgraphy.
   The key is Backstage's, typos included — it is the real address, so
   it is used verbatim rather than tidied. */
const eventUrl = (key) => `${ORIGIN}/${key}`;

/* WHO THE BANNER IS FOR. Backstage tags each event with an audience.
   A partners-only session is an internal-channel event, and the strip
   under the nav is read by anyone who lands on the marketing site, so
   those are skipped. Anything that includes customers or prospects
   runs. Widen this if the portal starts tagging differently. */
function isPublicAudience(category = "") {
  const c = category.toLowerCase();
  if (c.includes("prospect") || c.includes("customer")) return true;
  return !c.includes("partner");
}

/* Backstage gives both a UTC `startDate` and a `tzStartDate` that
   already carries the event's own offset ("2026-12-22T15:00:00+0530").
   The second is the one to keep: it says 3pm IST, which is what the
   page says and what a reader expects to see. Its offset has no colon,
   which Date accepts but is not strict ISO 8601, so it is normalised
   here rather than at four call sites. */
function isoWithOffset(s) {
  if (!s) return null;
  const fixed = String(s).replace(/([+-]\d{2})(\d{2})$/, "$1:$2");
  return Number.isNaN(new Date(fixed).getTime()) ? null : fixed;
}

function mapEvent(entry) {
  const ev = entry?.meta?.event;
  const tr = entry?.meta?.eventTranslation?.[0];
  if (!ev || !tr?.name) return null;

  const date = isoWithOffset(ev.tzStartDate);
  if (!date) return null;
  if (!ev.eventKey) return null;
  if (!isPublicAudience(ev.category)) return null;

  return {
    slug: String(ev.eventKey),
    title: String(tr.name).trim(),
    date,
    ends: isoWithOffset(ev.tzEndDate) ?? undefined,
    /* Backstage has no "kind" field. Everything on this portal is an
       online session, so the chip says Webinar unless the event is
       flagged as having a venue. */
    kind: ev.isOnlineEvent === false ? "Event" : "Webinar",
    blurb: tr.summary ? String(tr.summary).trim() : undefined,
    href: eventUrl(ev.eventKey),
  };
}

function render(events, stamp) {
  const body = events
    .map(
      (e) => `  {
    slug: ${JSON.stringify(e.slug)},
    title: ${JSON.stringify(e.title)},
    date: ${JSON.stringify(e.date)},${
      e.ends ? `\n    ends: ${JSON.stringify(e.ends)},` : ""
    }
    kind: ${JSON.stringify(e.kind)},${
      e.blurb ? `\n    blurb: ${JSON.stringify(e.blurb)},` : ""
    }
    href: ${JSON.stringify(e.href)},
  },`,
    )
    .join("\n");

  return `/* GENERATED FILE — DO NOT EDIT BY HAND.

   Written by lib/scripts/fetch-events.mjs from the Zoho Backstage
   portal at ${ORIGIN}. Edit the event in Backstage and
   run \`npm run events\` (or any build) to refresh this.

   It is committed on purpose: the build must not depend on a third
   party being reachable, so when the fetch fails this file is simply
   left alone and the last known good list ships.

   Last fetched: ${stamp}
*/

import type { IzEvent } from "./events";

export const GENERATED_EVENTS: IzEvent[] = [
${body}
];
`;
}

async function main() {
  let json;
  try {
    const res = await fetch(API, {
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(20000),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    json = await res.json();
  } catch (err) {
    console.warn(
      `! events: could not reach Backstage (${err.message}) — keeping the committed list`,
    );
    return;
  }

  const raw = Array.isArray(json?.liveEventMetas) ? json.liveEventMetas : null;
  if (!raw) {
    console.warn(
      "! events: Backstage answered in a shape this script does not know — keeping the committed list",
    );
    return;
  }

  const events = raw
    .map(mapEvent)
    .filter(Boolean)
    .sort((a, b) => new Date(a.date) - new Date(b.date));

  /* An empty result is far more likely to be a changed API than a
     portal with genuinely nothing on it, and acting on it would pull
     the banner off the whole site. It is not worth the risk: warn and
     keep what we have. Clear the list by hand if it is ever real. */
  if (events.length === 0) {
    console.warn(
      "! events: Backstage returned no public upcoming events — keeping the committed list",
    );
    return;
  }

  const next = render(events, new Date().toISOString());

  if (existsSync(OUT)) {
    const prev = readFileSync(OUT, "utf8");
    /* ignore the timestamp line when deciding whether anything moved,
       or every build would show this file as changed */
    const strip = (s) => s.replace(/Last fetched: .*/, "");
    if (strip(prev) === strip(next)) {
      console.log(`✓ events: ${events.length} upcoming, unchanged`);
      return;
    }
  }

  writeFileSync(OUT, next, "utf8");
  console.log(
    `✓ events: ${events.length} upcoming written — next is "${events[0].title}" on ${events[0].date}`,
  );
}

main();
