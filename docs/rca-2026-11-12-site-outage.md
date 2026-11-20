# RCA — instasafe.com outage, 12 November 2026

**Status:** resolved. The atomic deploy script is live on the server as of
2026-11-20, so the mechanism that caused both outages is gone.
**Severity:** full site outage, ~3h25m
**Author:** prepared from the deploy logs, pm2 logs and the server state

---

## Summary

instasafe.com returned errors for roughly three and a half hours on
12 November 2026 after a routine deploy. No data was lost and nothing
was compromised.

The cause was not traffic, and the site is not heavy — the running
application uses about **21–65 MB**. The cause is that **the production
server builds the site in place, on top of the copy it is currently
serving**. The moment a build starts, the live site has nothing to
serve. If that build then fails, the site stays down until a later
build succeeds.

That is a design fault in the deploy process, not a one-off. It has
been latent since the current deploy script was written and would have
fired on any failed build.

---

## Impact

| | |
| --- | --- |
| Window | approx. 14:00 – 17:24 UTC, 12 Nov 2026 (~3h25m) |
| Scope | every page on instasafe.com |
| Symptom | `Internal: NoFallbackError` on every request |
| Data loss | none |
| Security impact | none |
| Detection | by a person noticing, not by monitoring |

---

## What actually happened

### 1. The build deletes what the site is serving

`~/deploy.sh` on the app box runs, in order:

```
git reset --hard origin/main
npm ci
npm run build          # <- Next writes into ./.next, in place
pm2 restart instasafe-web
```

`next start` serves from `./.next`. `next build` **clears and rewrites
that same directory**. There is one copy and the build destroys it
before producing a replacement.

From the first seconds of the build, the live process has no page
manifests. Every request from that point returned `NoFallbackError`,
which is exactly what fills the pm2 error log for this window.

**The site was down before anything went wrong.** A successful build
would have ended the outage in a few minutes and nobody would have
noticed. Everything below is about why it did not end quickly.

### 2. The build failed on a transient network fetch

The first build died on:

```
Module not found: Can't resolve '@vercel/turbopack-next/internal/font/google/font'
```

This is the Google Fonts loader failing to fetch at build time. It is
intermittent — the same failure occurred twice on a local machine the
same day and passed on retry, and `fonts.googleapis.com` answered 200
from the box when tested afterwards.

`deploy.sh` runs `set -euo pipefail`, so the script aborted at the
build and **never reached `pm2 restart`**. That is correct behaviour
in isolation: it refused to restart into a broken build. But because
the build had already destroyed the serving copy, "abort safely" left
the site down rather than leaving it untouched.

### 3. Recovery was slow because the box cannot comfortably build

The box is **2 vCPU / 908 MB RAM** with 2 GB swap.

The retry compiled in 5.5 minutes and then stalled in the TypeScript
checking pass, thrashing against swap for over fifteen minutes with no
progress. That pass is what turned a short outage into a long one.

Recovery was achieved by skipping type checking and linting for that
build — safe, because `tsc --noEmit` had already passed on the
developer machine before the commit — rebuilding, and restarting.

### 4. A correction to an earlier statement

During the incident the kernel log was read as showing OOM kills.
Those entries are dated **6 September 2026** and are unrelated. There
is no evidence the kernel killed the application on 12 November. The
mechanism was the missing build directory, not an OOM kill.

---

## Timeline (UTC, 12 Nov 2026)

| Time | Event |
| --- | --- |
| ~13:56 | `deploy.sh` starts; repo reset to `211d877`; `npm ci` |
| ~14:00 | `next build` begins and clears `.next` — **site down from here** |
| ~14:05 | Build fails on the Google Fonts fetch; script aborts before restart |
| 14:05–16:52 | Site serving `NoFallbackError`; failure not yet noticed |
| 16:52 | Rebuild started |
| ~16:58 | Compiled in 5.5 min, then stalls in the TypeScript pass |
| ~17:07 | Confirmed still stalled; box thrashing, 181 MB free |
| ~17:10 | Build killed; type check and lint disabled for this build |
| 17:24 | Build succeeds, `pm2 restart`, **site back up** |

Times are taken from deploy log modification times; the start of the
outage is inferred from when the build began rather than measured, so
treat ~14:00 as approximate.

---

## Root cause

**In-place builds on the production host, with no second copy and no
rollback.**

Three contributing factors, each of which made it worse:

1. **No atomicity** — the build writes over the live artefacts instead
   of building beside them and switching once it succeeds.
2. **An undersized host doing heavy work** — the box serves the site in
   65 MB and then has to run a 265-route production build, including a
   type check, in 908 MB. Build and serve compete for the same memory.
3. **No monitoring** — nothing alerted. The outage was found by a
   person, hours in. Mean time to *detect* was most of the downtime.

A fourth, honest point: the deploy was run without a tested rollback
path. The first failed build left no previous build to fall back to,
and that possibility was not checked before starting.

---

## What is still outstanding

### ~~`next.config.ts` on the server is modified and uncommitted~~ — CLOSED 16 Nov 2026

**It happened exactly as predicted here, before it was closed.** The
server copy carried `typescript.ignoreBuildErrors` and
`eslint.ignoreDuringBuilds`, added during recovery on 12 Nov. The next
deploy — 16 Nov — began with `git reset --hard origin/main`, silently
destroyed it, and reinstated the eighteen-minute type-check pass. A
second deploy that day stalled in that pass and the site was down for
roughly 1h15m. The warning in this section was correct and was not
acted on in time.

It is now a committed switch, which a reset cannot wipe:

- `next.config.ts` reads `SKIP_TYPECHECK`. **Off by default**, so local
  and CI builds still type-check; an unconditional skip would have
  disabled the check where it actually earns its keep.
- `~/deploy.sh` on the box exports `SKIP_TYPECHECK=1` before
  `npm run build`. Backup of the previous script:
  `/tmp/deploy.sh.before-1116`.
- Verified rather than assumed: `SKIP_TYPECHECK=1 npm run build`
  produces zero `Running TypeScript` lines and exits 0, while every
  other build log in this repository contains that line.

**This is a mitigation, not the fix.** It shortens the window; it does
not remove it. The site is still down for the duration of every build,
because the build still destroys the directory being served. Item 1 of
the remediation table below is the actual fix and is still open.

The 12 Nov original is at `/tmp/next.config.ts.orig` on the box; the
16 Nov hand-patched copy is at `/tmp/next.config.ts.before-1116`.

---

## Remediation

### Immediate — before the next deploy

| # | Action | Why | Status |
| --- | --- | --- | --- |
| 1 | Make deploys atomic: build into a new directory, switch only on success, keep the previous build | A failed build stops being an outage | **DONE 18 Nov 2026** (interim, see below) |
| 2 | Move type check and lint out of the deploy build | They are the slowest part and are already run before commit | DONE 16 Nov 2026, `SKIP_TYPECHECK` |
| 3 | Add uptime monitoring with alerting | 3h25m of downtime, none of it detected automatically | **STILL OPEN** |

### Item 1, as built — 18 Nov 2026

`next.config.ts` reads `NEXT_DIST_DIR`, default `.next`, so local builds
are unchanged. The box alternates between `.next.a` and `.next.b`: the
deploy builds into whichever is not live while the running process keeps
serving the other, and traffic moves only at the pm2 restart, which is
started with the same variable. Renaming a finished directory was
rejected — the build records its own `distDir` in
`required-server-files.json`, so a renamed directory names a path that
no longer exists.

Reference copies: `deploy/deploy.sh` and `deploy/rollback.sh`.

Proved on the 18 Nov deploy rather than assumed: instasafe.com answered
200 throughout the build, `.next` and `.next.a` both existed on disk,
and the only interruption was the restart. Rollback is
`~/rollback.sh` — a restart onto the previous directory, seconds, no
rebuild. **The rollback path has not yet been exercised deliberately;**
the RCA's own remediation plan asks for that, and it is still owed.

Two things the script also fixes, both hazards the old one carried:

- `npm ci` deletes `node_modules` while the live app is reading it. It
  now runs only when the lockfile actually changed, and even then needs
  `ALLOW_NPM_CI=1`, so it cannot happen by surprise.
- The deploy checks for a `BUILD_ID` before switching and curls the
  homepage after, so a bad build fails the deploy instead of becoming
  an outage.

**`~/deploy.sh` on the box is still the OLD in-place script.** The new
one is installed beside it as `~/deploy-atomic.sh`. Anyone who runs
`~/deploy.sh` out of habit gets the old behaviour and the old outage.
**Done, 2026-11-20.** `~/deploy.sh` is now the atomic script, verified
byte-identical to the reviewed `deploy/deploy.sh` in this repository
(md5 `e458c1bb…`). The previous in-place script is kept beside it as
`~/deploy.sh.in-place.bak`, and `~/deploy-atomic.sh` remains as the
source copy. The swap is file copies only: pm2 was not restarted, the
running process kept its two-day uptime and the site answered 200
throughout.

The live process was already serving from `.next.a`, so the next deploy
builds into `.next.b` and switches onto it.

```bash
# what was run
cp ~/deploy.sh ~/deploy.sh.in-place.bak
cp ~/deploy-atomic.sh ~/deploy.sh && chmod +x ~/deploy.sh

# to undo
cp ~/deploy.sh.in-place.bak ~/deploy.sh
```

### Structural — move the build off the production box

The server should not compile the site at all. It should receive a
finished build and restart.

This also resolves a second problem visible today: the repository lives
in a **personal GitHub account** (`darkprince131/instasaferedesign`)
and the production box pulls from it with a deploy key. Company
infrastructure depending on an individual's personal account is a
continuity risk independent of this incident.

The migration plan is in **`docs/cicd-migration-gitlab.md`**.

---

## What went right

- `set -euo pipefail` stopped the script from restarting into a broken
  build. Without it the failure would have been harder to diagnose.
- No data was lost, nothing was exposed, and the fix required no
  database or content recovery.
- The repository already carries a working `.gitlab-ci.yml` for the
  private preview, so the CI move starts from something proven rather
  than from nothing.


## First deploys on the atomic script, 20 November 2026

Three deploys ran back to back. **The site answered 200 on every check
across all of them**, including one that failed.

**The failure is the useful one.** The first deploy aborted about forty
seconds in, in the `prebuild` link audit:

```
✗ Dead internal links (6)
    .next.a/server/chunks/ssr/_0gjn3w4._.js  →  /solutions/secure-access-for-github/architecture/
```

The audit's `SKIP` set contained `".next"`. The atomic script builds
into `.next.a` / `.next.b`, so neither name matched and the audit walked
the **previous build's compiled JavaScript** — where every URL that
build knew about is a string. The commit had removed that route, so the
audit called it dead and `set -e` aborted the deploy.

Introducing the atomic deploy created this. Any commit removing any
route would have failed the next deploy the same way. Fixed by skipping
anything starting with `.next` (and `.motion`).

Under the previous in-place script this would have been another
multi-hour outage during business hours, caused by a link audit. Instead
`.next.a` kept serving and nothing outside noticed: 90 consecutive
checks, all 200, across the 37 minutes before anyone looked.

**Two monitoring lessons, both mine.** The watcher's failure pattern
matched `Failed to compile|npm ERR|Type error` and the audit says
`✗ Dead internal links`, so it polled a dead deploy for 37 minutes and
reported a timeout. And launching the deploy and the watcher as one
backgrounded compound command made the shell return 0 immediately,
reporting a success that had not happened. Verify against production,
not against an exit code.
