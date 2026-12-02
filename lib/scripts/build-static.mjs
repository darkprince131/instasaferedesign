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
  /* ▸ WEBPACK, NOT TURBOPACK, FOR THE EXPORT ◂
     Next 16 builds with Turbopack by default, and Turbopack's
     next/font/google handling breaks in `output: "export"` mode:

       Turbopack build failed with 30 errors:
       Module not found: Can't resolve
         '@vercel/turbopack-next/internal/font/google/font'
       Error while looking up import map:
         next/font/google queries have exactly one entry
         - <NextFontGoogleFontFileReplacer as ImportMappingReplacement>

     Five faces come from next/font/google — Geist ×2 and Geist Mono
     in lib/iz-fonts.ts, Inter and JetBrains Mono in app/layout.tsx —
     and the replacer fails on all of them, so nothing builds.

     THIS FAILED TWELVE CONSECUTIVE NETLIFY DEPLOYS, 16 Nov to 1 Dec
     2026, while the site kept serving main@9f8cbd0 and looked fine.
     A failed deploy leaves the previous build published, so the only
     symptom was that pushes stopped showing up.

     The same `next build` passes under Turbopack WITHOUT export mode,
     which is why the pm2 production build on the Caddy box was never
     affected and why this was invisible locally: the server build is
     the one anybody runs by hand.

     Scoped to the export only. Do not "modernise" this back to
     Turbopack without running `npm run build:static` to completion
     first — `next build` on its own does not reproduce it. */
  const r = spawnSync("npm", ["run", "build", "--", "--webpack"], {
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
