# deploy/

Reference copies of the production configuration. **These files are not
applied by anything** — they are checked in so the live setup is reviewable,
diffable, and recoverable if the instance is ever rebuilt. The authoritative
copy of `Caddyfile` lives at `/etc/caddy/Caddyfile` on the app server.

## The shape of production

`instasafe.com` resolves to a single app box running **Caddy** on 80/443 in
front of **Next under pm2** on `127.0.0.1:3000`.

Deploys are `deploy/deploy.sh` (on the box as `~/deploy-atomic.sh`, and it
should replace `~/deploy.sh`): fetch and reset to `origin/main`, build into
whichever of `.next.a` / `.next.b` is **not** live, check the build produced
a `BUILD_ID`, restart pm2 with `NEXT_DIST_DIR` pointed at the new one, curl
the homepage, and keep the previous build for rollback. `deploy/rollback.sh`
restarts onto that previous build in seconds without rebuilding.

The site stays up for the whole build. That is the point of it: the previous
script built in place, and because `next build` clears the directory
`next start` serves, every deploy took the site down until the build finished
and left it down if the build failed. It did, twice — see
`docs/rca-2026-11-12-site-outage.md`. The box should not be building at all;
that is `docs/cicd-migration-gitlab.md`.

`npm ci` is skipped unless the lockfile changed, because it deletes
`node_modules` out from under the running app. When it must run, pass
`ALLOW_NPM_CI=1` and expect a rough couple of minutes.

Two paths do **not** belong to this app. They live on a **separate legacy
instance at `172.31.28.21`**, which is private to the VPC and unreachable
from the internet:

| path | served by | what it is |
|---|---|---|
| `/blog/*` | Ghost on the legacy box | 330 posts, `/blog/rss/`, and `/blog/ghost/api/*` |
| `/docs/*` | the legacy box | the 27 resource-center PDFs |
| `/blog`, `/blog/` | **this app** | the blog index page |
| everything else | this app | |

That split is why the `handle` blocks are ordered the way they are — Caddy
takes the first match, so `@blogindex` must come before `@legacy` or the
index page gets proxied away to Ghost.

`/blog/ghost/api/*` is the easy one to forget. The blog index calls it at
build time, so leaving it out of the proxy gives you working posts and a
permanently empty index — which looks like a completely different bug.

## Known fragility

`172.31.28.21` is a bare private IP with no DNS name. If that instance is
replaced or its address changes, every blog post and every PDF 404s with
nothing in this repo to explain why. It wants an internal DNS record or a
static address, and whoever owns it should know it is load-bearing for
instasafe.com.

Half of it has an escape hatch already: `lib/scripts/fetch-resource-assets.mjs`
downloads all 27 PDFs into `public/`, after which `SELF_HOSTED = true` in
`lib/resource-center.ts` makes this app serve them itself. Run the script
BEFORE flipping the constant, or every download 404s. Ghost is the part that
cannot be moved this way.

## Editing the Caddyfile

Always, on the box:

```bash
sudo cp /etc/caddy/Caddyfile /etc/caddy/Caddyfile.good.$(date +%s)
# edit /tmp/Caddyfile.new, then:
sudo caddy validate --config /tmp/Caddyfile.new --adapter caddyfile
sudo cp /tmp/Caddyfile.new /etc/caddy/Caddyfile && sudo systemctl reload caddy
```

Two traps, both hit for real:

- `handle` takes **one** matcher token. Two paths need a named matcher
  (`@legacy path /blog/* /docs/*`); `handle /blog/* /docs/*` is a parse error.
- Never pipe `caddy validate` through `grep` before checking its exit status —
  it masks the failure and `set -e` walks straight past into installing a
  broken config. A failed reload does keep the running config, so the site
  stays up, but a later restart would not.

## Deploying while the repo is private

The repo went private on 31 Aug 2026, which closed the token-harvest route and **broke the deploy
path in the same move**. Verified on the box that day:

```
$ git ls-remote origin
fatal: could not read Username for 'https://github.com': No such device or address
```

`origin` is an HTTPS URL, there is no credential helper and no `~/.git-credentials`, and `~/.ssh`
holds only `authorized_keys`. `deploy.sh` runs `set -euo pipefail`, so `git fetch origin` failing
aborts the whole script on its first command — nothing builds, nothing restarts, and the running
app stays on whatever it was.

**The fix is a read-only deploy key**, not a personal access token: it is scoped to this one repo,
grants read only, never expires, and is revocable from the repo's own settings without touching
the account.

On the box:

```bash
ssh-keygen -t ed25519 -C "instasafe-app-box deploy" -f ~/.ssh/id_ed25519 -N ""
cat ~/.ssh/id_ed25519.pub
```

Paste that public key at **GitHub → the repo → Settings → Deploy keys → Add deploy key**. Leave
"Allow write access" **unchecked** — the box only ever pulls. Then point the remote at SSH and
prove it works before trusting a deploy to it:

```bash
cd ~/instasaferedesign
git remote set-url origin git@github.com:darkprince131/instasaferedesign.git
ssh-keyscan github.com >> ~/.ssh/known_hosts
git ls-remote origin -h refs/heads/main   # must print a sha, not a prompt
```

A PAT in the remote URL or in `~/.git-credentials` also works and is faster to set up. It is worse:
it grants whatever the account grants, it expires silently, and it sits in plaintext in a file that
`git remote -v` will happily print into a terminal someone is screen-sharing.

## The Caddyfile in this folder is not automatically the live one

`/etc/caddy/Caddyfile` is edited in place on the box; nothing syncs it from here. On 31 Aug 2026
the copy in this repo had drifted — it was missing the access-log block that
`~/traffic-report.sh` parses for the consent-free visitor count, and carried a UTF-8 BOM the live
file does not have. Installing the repo copy over the live one would have silently ended traffic
logging.

It has been resynced from the live file, plus the `challenges.cloudflare.com` CSP entries Turnstile
needs. **Diff before you install it, every time:**

```bash
ssh -i <pem> ubuntu@3.108.204.3 'sudo cat /etc/caddy/Caddyfile' | diff deploy/Caddyfile -
```
