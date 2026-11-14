# Moving instasafe.com to GitLab CI/CD

Written after the 12 Nov 2026 outage — see
`docs/rca-2026-11-12-site-outage.md`. This describes the target, what
has to exist in GitLab before it can be switched on, and the order to
do it in.

---

## Where things stand today

| | Today |
| --- | --- |
| Repository | **personal** GitHub account: `darkprince131/instasaferedesign` |
| Production host | AWS EC2 `3.108.204.3`, 2 vCPU / 908 MB / 2 GB swap |
| How code reaches it | box pulls from GitHub over SSH with a read-only deploy key |
| How it is built | **on the production box**, in place, by `~/deploy.sh` |
| Who triggers it | a person with the `.pem`, by hand |
| Rollback | none |
| Monitoring | none |

GitLab is already in the picture: `.gitlab-ci.yml` exists and builds
the static private preview to GitLab Pages. That pipeline works and is
a useful template — but it exports a **static** site
(`NEXT_EXPORT=1`), which production does **not** use. Production runs
`next start` under pm2 with server-rendered routes, so the production
pipeline is a different job, not a reuse of that one.

---

## Target

```
push to GitLab  ->  CI builds + typechecks + link-audits
                ->  CI packages .next and public as an artefact
                ->  CI copies it to the box over SSH
                ->  CI switches a symlink and restarts pm2
                ->  old build stays on disk for instant rollback
```

Two things change, and they are the two that caused the outage:

1. **The box stops building.** It receives a finished build. Its 908 MB
   is only ever asked to *serve*, which it does in about 65 MB.
2. **Deploys become atomic.** The new build lands in its own directory
   and only becomes live once it is complete. A failed build never
   touches the running site.

---

## What is required in GitLab

### 1. The repository, in the organisation

Move or mirror the repo into the company GitLab group. This is the
prerequisite for everything else and is worth doing on its own merits:
production currently depends on an individual's personal GitHub
account.

- Create the project under the org group.
- Push `main` and all tags.
- Keep GitHub as a mirror for now if you want a fallback; make GitLab
  the source of truth that CI and the box follow.

### 2. A CI runner that can build this project

The build needs materially more memory than the web box has. Either:

- **GitLab.com shared runners** — simplest; no infrastructure to keep.
  Check the plan's included CI minutes, because a full build is
  ~6 minutes plus type checking.
- **A self-hosted runner** on a build machine (4 GB RAM minimum,
  8 GB comfortable). Cheaper at volume and keeps source on your own
  infrastructure, which may matter for a security vendor.

Either way the runner needs Node 22 (the existing Pages job uses
`node:22-alpine`).

### 3. CI/CD variables

Set these in **Settings → CI/CD → Variables**. Mark every one
**Masked**, and **Protected** so they are only available to protected
branches.

| Variable | What it is | Notes |
| --- | --- | --- |
| `SSH_PRIVATE_KEY` | deploy key for the EC2 box | **Generate a new one for CI.** Do not paste the existing `Instasafe.com.pem` — that key is a human's admin access and should not live in CI |
| `SSH_KNOWN_HOSTS` | output of `ssh-keyscan 3.108.204.3` | pins the host; prevents a silent man-in-the-middle |
| `DEPLOY_HOST` | `3.108.204.3` | |
| `DEPLOY_USER` | `ubuntu` | |
| `GHOST_API_URL` | Ghost content API base | already needed by the Pages job |
| `GHOST_CONTENT_KEY` | Ghost content API key | already needed by the Pages job |

Anything currently in `.env.local` **on the box** that the build reads
has to be represented here too. There are stray `.env.local.bak.*`
files on the server; reconcile those into one documented set of
variables as part of this work.

### 4. A deploy user on the box

Create a dedicated account for CI rather than reusing `ubuntu`:

- a `deploy` user whose authorised key is the CI public key only;
- write access limited to the releases directory;
- a single `sudo` rule permitting `pm2 restart instasafe-web` (or run
  pm2 as that user).

CI should not have general shell access to production.

### 5. Protected branch and environment

- Protect `main`; only CI deploys from it.
- Declare a GitLab **environment** (`production`, URL
  `https://instasafe.com`) so deploys are listed and re-deploying a
  previous successful pipeline is a one-click rollback.
- Make the production deploy job **manual** at first. Build on every
  push, deploy when someone presses the button. Automatic deploys can
  come once the pipeline has proven itself.

---

## What has to change on the box

Move from one in-place directory to dated releases with a `current`
symlink:

```
/srv/instasafe/
  releases/
    2026-11-14-1030/     <- each deploy lands in its own directory
    2026-11-12-1724/     <- previous release, kept for rollback
  current -> releases/2026-11-14-1030
  shared/
    .env.local           <- not in git, not overwritten by deploys
```

pm2 runs from `current`. A deploy uploads into a new release
directory, points the symlink at it, and restarts. Rollback is
pointing the symlink back and restarting — seconds, no build.

`~/deploy.sh` is retired. Keep it on disk, renamed, until the new path
has deployed successfully a few times.

---

## Order of work

| # | Step | Blocked by |
| --- | --- | --- |
| 1 | Create the GitLab project in the org group; push `main` | — |
| 2 | Decide runner: shared or self-hosted; confirm it can build | 1 |
| 3 | Generate a CI-only SSH key; add the public half to the box; add the private half as a masked variable | 1 |
| 4 | Create the `deploy` user and the `/srv/instasafe` release layout | — |
| 5 | Write `.gitlab-ci.yml` production stages: build → package → deploy (manual) | 2, 3, 4 |
| 6 | Deploy once to a staging target or outside business hours; verify; roll back deliberately to prove rollback works | 5 |
| 7 | Add uptime monitoring with alerting before relying on any of it | — |
| 8 | Retire `~/deploy.sh`; document the new process in `deploy/README.md` | 6 |

Step 7 is independent and should not wait for the rest. The outage was
three and a half hours largely because nothing was watching.

---

## Decide before starting

1. **Runner**: GitLab.com shared, or self-hosted on your own hardware?
   A security vendor may not want source on shared runners.
2. **Staging**: is there an environment to deploy to first, or does the
   first real test happen against production out of hours?
3. **The box**: stays at 908 MB once it only serves, or gets resized
   anyway for headroom?
4. **GitHub**: retire it, or keep it as a mirror?

---

## In the meantime

Until this lands, production is one failed build away from the same
outage. The two interim fixes in the RCA — atomic deploys and keeping
type checking out of the deploy build — can be applied to the existing
`deploy.sh` in well under a day and are worth doing even though the
script is going to be retired.

Note also that `next.config.ts` on the box is currently modified and
uncommitted, and the next `deploy.sh` run will discard it. See the RCA.
