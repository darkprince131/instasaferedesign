# Slack message — outage + CI/CD move

Paste as-is. Attach `RCA-instasafe-outage-2026-11-12.docx`.

---

**instasafe.com was down ~3.5h on Wed 12 Nov. RCA attached.**

Short version: the site isn't heavy — it runs in about 65 MB. The problem is that our production server *builds* the site on top of the copy it's currently serving. The moment a deploy starts, the live site has nothing to serve. That build then failed on a flaky Google Fonts fetch, and because we keep no previous build, there was nothing to fall back to. No data loss, no security impact.

It would have fired on any failed build. It isn't a one-off.

**Fix: stop building on the web server.** Moving to GitLab CI/CD — CI builds and tests, the server receives a finished build and restarts, and the previous release stays on disk so rollback is seconds instead of a rebuild.

**What I need set up in GitLab:**
• Repo in our org group — it's currently in a *personal* GitHub account, which is a continuity risk on its own
• A runner that can build it (4 GB+ RAM; our box has 908 MB, which is why the recovery build thrashed)
• CI/CD variables: a new CI-only SSH deploy key, known_hosts, deploy host/user, Ghost API URL + key — all masked and protected
• `main` protected, a `production` environment, and the deploy as a *manual* job until it's proven

**Two decisions:** shared GitLab runners or self-hosted (we're a security vendor — may not want source on shared runners), and do we keep GitHub as a mirror or retire it.

**Separately: we had no monitoring.** Most of the 3.5 hours was time-to-notice — a person spotted it, nothing alerted. Worth fixing this week regardless of the CI work.

Full RCA and the migration plan are in the repo under `docs/`.

---

## Shorter variant, if the channel wants brevity

**instasafe.com was down ~3.5h on Wed 12 Nov.** Cause: our production server builds the site on top of the copy it's serving, so a deploy takes the site down until the build finishes — and that build failed, with no previous version kept. No data loss, no security impact. RCA attached.

Fixing it by moving to GitLab CI/CD so the server stops building and just receives a finished build, with instant rollback. To set up: repo in the org group (it's in a personal GitHub account today), a build runner, deploy credentials as masked CI variables, and `main` protected. We also had no monitoring — that's the reason it was 3.5h and not 10 minutes.
