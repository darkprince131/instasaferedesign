#!/usr/bin/env bash
#
# instasafe.com rollback — put the previous build back.
#
# Reference copy; the authoritative one is ~/rollback.sh on the app box.
#
# This is a pm2 restart pointed at the build directory that was live
# before the last deploy. It takes seconds and compiles nothing, which
# is the entire point of deploying into alternating directories. It
# works only while that previous directory is still on disk: deploy.sh
# keeps exactly one.
#
# It does NOT revert the git checkout. The code in the working copy is
# still the new commit; only the served build goes back. Revert the
# commit on main and deploy again if the rollback is permanent.
set -euo pipefail

APP_DIR=/home/ubuntu/instasaferedesign
COLOUR_FILE=/home/ubuntu/.next-colour
PREV_FILE=/home/ubuntu/.next-colour.prev
PM2_APP=instasafe-web

cd "$APP_DIR"

LIVE=$(cat "$COLOUR_FILE" 2>/dev/null || echo ".next")
PREV=$(cat "$PREV_FILE" 2>/dev/null || echo "")

if [ -z "$PREV" ]; then
  echo "[rollback] no previous colour recorded in $PREV_FILE — nothing to roll back to"
  exit 1
fi
if [ ! -s "$PREV/BUILD_ID" ]; then
  echo "[rollback] $PREV is missing or incomplete — cannot roll back to it"
  exit 1
fi

echo "[rollback] $LIVE -> $PREV"
NEXT_DIST_DIR="$PREV" pm2 restart "$PM2_APP" --update-env
echo "$PREV" > "$COLOUR_FILE"
echo "$LIVE" > "$PREV_FILE"

sleep 4
CODE=$(curl -s -o /dev/null -w '%{http_code}' http://127.0.0.1:3000/ || echo 000)
echo "[rollback] local homepage: $CODE"
[ "$CODE" = "200" ] || { echo "[rollback] !! still not healthy — check pm2 logs instasafe-web"; exit 1; }

echo "[rollback] Done. live=$PREV"
