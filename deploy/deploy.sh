#!/usr/bin/env bash
#
# instasafe.com deploy — build beside the live site, switch on success.
#
# Reference copy. The authoritative copy is ~/deploy.sh on the app box
# (ubuntu@3.108.204.3). Install it with:
#
#   scp -i <pem> deploy/deploy.sh ubuntu@3.108.204.3:/tmp/deploy.sh.new
#   ssh  -i <pem> ubuntu@3.108.204.3 \
#       'cp ~/deploy.sh ~/deploy.sh.before-$(date +%Y%m%d) && \
#        mv /tmp/deploy.sh.new ~/deploy.sh && chmod +x ~/deploy.sh'
#
# ---------------------------------------------------------------------
# WHY THIS EXISTS
#
# The previous script ran `next build` in place. `next build` CLEARS the
# directory it writes to, and `next start` serves from that same
# directory, so the site was down from the first second of every build
# and stayed down if the build failed. That is the mechanism behind the
# 12 Nov 2026 outage (3h25m) and the 16 Nov one (~1h15m).
# See docs/rca-2026-11-12-site-outage.md.
#
# This script builds into the colour that is NOT live — .next.a or
# .next.b — while the running process keeps serving the other one. The
# only moment traffic moves is the pm2 restart at the end, and a failed
# build never reaches it. Rollback is ~/rollback.sh: a restart with the
# previous colour, seconds, no rebuild.
#
# This is the interim fix. The real one is to stop building on the web
# box at all — docs/cicd-migration-gitlab.md.
# ---------------------------------------------------------------------
set -euo pipefail

APP_DIR=/home/ubuntu/instasaferedesign
COLOUR_FILE=/home/ubuntu/.next-colour
PREV_FILE=/home/ubuntu/.next-colour.prev
PM2_APP=instasafe-web

cd "$APP_DIR"

# Which directory is serving right now. Before the first run of this
# script that is plain `.next`, which is what the old deploy produced.
LIVE=$(cat "$COLOUR_FILE" 2>/dev/null || echo ".next")
case "$LIVE" in
  .next.a) NEW=".next.b" ;;
  *)       NEW=".next.a" ;;
esac

echo "[deploy] live=$LIVE  building=$NEW"

echo "[deploy] Fetching..."
BEFORE=$(git rev-parse HEAD)
git fetch origin
git reset --hard origin/main
AFTER=$(git rev-parse HEAD)
echo "[deploy] $BEFORE -> $AFTER"

# npm ci DELETES node_modules, and the live process is reading it. So it
# runs only when the lockfile actually changed, and when it does, that
# deploy is not a safe one to run in business hours. Most deploys touch
# no dependencies and skip this entirely.
if ! git diff --quiet "$BEFORE" "$AFTER" -- package-lock.json package.json; then
  echo "[deploy] !! dependencies changed — npm ci will remove node_modules"
  echo "[deploy] !! the running app reads from it; expect errors until the build finishes"
  if [ "${ALLOW_NPM_CI:-0}" != "1" ]; then
    echo "[deploy] refusing. Re-run with ALLOW_NPM_CI=1 when a short window is acceptable."
    exit 1
  fi
  npm ci
else
  echo "[deploy] dependencies unchanged — skipping npm ci"
fi

echo "[deploy] Building into $NEW (live site keeps serving $LIVE)..."
rm -rf "$NEW"
export NODE_OPTIONS="--max-old-space-size=1536"
# Type check and lint are skipped HERE ONLY: tsc --noEmit runs before
# every commit, so this pass is a duplicate, and on a 908 MB box it costs
# roughly eighteen minutes.
export SKIP_TYPECHECK=1
export NEXT_DIST_DIR="$NEW"
npm run build

# A build that produced no BUILD_ID is not a build. Nothing has moved at
# this point, so failing here leaves the site exactly as it was.
test -s "$NEW/BUILD_ID" || { echo "[deploy] no BUILD_ID in $NEW — aborting, site untouched"; exit 1; }

echo "[deploy] Switching to $NEW..."
echo "$LIVE" > "$PREV_FILE"
NEXT_DIST_DIR="$NEW" pm2 restart "$PM2_APP" --update-env
echo "$NEW" > "$COLOUR_FILE"

# Give it a moment to bind, then prove it answers before calling it done.
sleep 4
CODE=$(curl -s -o /dev/null -w '%{http_code}' http://127.0.0.1:3000/ || echo 000)
echo "[deploy] local homepage: $CODE"
if [ "$CODE" != "200" ]; then
  echo "[deploy] !! not healthy. Roll back with ~/rollback.sh"
  exit 1
fi

# Keep exactly one previous build for rollback; delete anything older.
for d in .next.a .next.b .next; do
  if [ -d "$d" ] && [ "$d" != "$NEW" ] && [ "$d" != "$LIVE" ]; then
    echo "[deploy] removing stale $d"
    rm -rf "$d"
  fi
done

echo "[deploy] Done. live=$NEW  rollback target=$LIVE"
pm2 status
