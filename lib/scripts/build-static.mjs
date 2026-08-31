/**
 * `NEXT_EXPORT=1 npm run build` in a form that works on Windows too.
 *
 * cmd.exe has no `VAR=value cmd` syntax, so the plain inline form fails
 * on the machine this site is actually built from. This sets the flag and
 * hands off to the normal build — which means `prebuild` still runs and
 * the link audit still gates the export.
 *
 * `--preview` additionally sets PREVIEW_NOINDEX, which makes the build
 * refuse search engines two ways: `Disallow: /` in robots.txt and
 * `noindex, nofollow` on every page (robots.txt alone does not stop a
 * linked URL being indexed). That flag belongs ONLY on internal review
 * builds. The production export must not carry it, or the migration
 * launches invisible.
 *
 * ------------------------------------------------------------------
 * WHY app/api IS MOVED OUT OF THE WAY.
 *
 * `app/api/lead` is a POST route handler — the proxy that screens leads
 * before they reach Zoho. A static export has no server to run it on,
 * and Next does not merely omit it, it FAILS the build:
 *
 *   export const dynamic = "force-dynamic" on page "/api/lead"
 *   cannot be used with "output: export"
 *
 * There is no per-route opt-out, so the folder is parked outside app/
 * for the duration of the export and put back in a `finally`. If a run
 * is killed outright, `.api-parked/` is left at the repo root — move it
 * back to `app/api` by hand. It is gitignored, so it cannot be
 * committed by accident, but it CAN be forgotten.
 *
 * WHAT THIS COSTS: the exported site's forms have nowhere to post. The
 * preview is a look-at-the-components artifact and its submits are
 * already inert, so this changes nothing there.
 *
 * Nothing on instasafe.com uses this script — production is a server
 * build under pm2 behind Caddy, which is the whole reason the proxy can
 * exist. If a static host ever becomes the production target, the proxy
 * has to move to a platform function, and this comment is where you
 * will find that out.
 */
import { spawnSync } from "node:child_process";
import { existsSync, renameSync } from "node:fs";
import { join } from "node:path";

const preview = process.argv.includes("--preview");

const ROOT = process.cwd();
const API = join(ROOT, "app", "api");
const PARKED = join(ROOT, ".api-parked");

if (existsSync(PARKED)) {
  console.error(
    "\n.api-parked/ already exists — a previous export was interrupted.\n" +
      "Move it back to app/api before running this again."
  );
  process.exit(1);
}

const parked = existsSync(API);
if (parked) renameSync(API, PARKED);

let status = 1;
try {
  const r = spawnSync("npm", ["run", "build"], {
    stdio: "inherit",
    shell: true,
    env: {
      ...process.env,
      NEXT_EXPORT: "1",
      ...(preview ? { PREVIEW_NOINDEX: "1" } : {}),
    },
  });
  status = r.status ?? 1;
} finally {
  if (parked) renameSync(PARKED, API);
}

console.log(preview ? "\n→ PREVIEW build: noindex, do not put this on instasafe.com" : "\n→ PRODUCTION build: indexable");
console.log("→ app/api was excluded: a static export cannot run the lead proxy.");
process.exit(status);
