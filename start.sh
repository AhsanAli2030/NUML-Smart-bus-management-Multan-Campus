#!/usr/bin/env bash
# Starts the whole system and a secure https address that phones can reach anywhere.
# Run from the project folder: bash start.sh     Stop: Ctrl+C
set -uo pipefail
ROOT="$(cd "$(dirname "$0")" && pwd)"
WEB_PORT="${WEB_PORT:-5196}"
API_PORT="${API_PORT:-5197}"
LOGS="$ROOT/.logs"
URL_FILE="$ROOT/api/.public-url"
PIDS=()
AWAKE=""

say() { printf '\n%s\n' "$1"; }
fail() { printf '\nStopped: %s\n' "$1" >&2; exit 1; }
finish() {
  trap - EXIT INT TERM
  rm -f "$URL_FILE"
  for p in ${PIDS[@]+"${PIDS[@]}"}; do kill "$p" 2>/dev/null; done
  [ -n "$AWAKE" ] && kill "$AWAKE" 2>/dev/null
  wait 2>/dev/null
  echo "The system is stopped."
}
busy() { lsof -tnP -iTCP:"$1" -sTCP:LISTEN >/dev/null 2>&1; }
running() { kill -0 "$1" 2>/dev/null; }
answers() { [ "$(curl -s -m 10 -o /dev/null -w '%{http_code}' "$1/apis/v1/auth/me")" = 401 ]; }
# Cloudflare sometimes gives an address that it never publishes. Asked over https, so this computer does not remember a "not found".
published() { curl -s -m 8 -H 'accept: application/dns-json' "https://cloudflare-dns.com/dns-query?name=${1#https://}&type=A" | grep -q '"Answer"'; }

# ngrok gives one fixed address, so it is used once its token is saved. Otherwise Cloudflare's free tunnel.
PROVIDER=Cloudflare
if command -v ngrok >/dev/null && grep -qsE 'authtoken: *[^ ]' "$HOME/Library/Application Support/ngrok/ngrok.yml" "$HOME/.config/ngrok/ngrok.yml" "$HOME/.ngrok2/ngrok.yml"; then PROVIDER=ngrok; fi
TOOL=cloudflared
[ "$PROVIDER" = ngrok ] && TOOL=ngrok

for c in node bun "$TOOL" curl; do
  command -v "$c" >/dev/null || fail "$c is not installed. Install it with: brew install $c"
done
[ -f "$ROOT/api/.env" ] || fail "api/.env is missing. Run bash setup.sh first."
for p in $WEB_PORT $API_PORT; do
  busy "$p" && fail "port $p is already in use. The system may already be running in another window. Close that first."
done
mkdir -p "$LOGS"
rm -f "$URL_FILE"

[ -d "$ROOT/api/node_modules" ] || (cd "$ROOT/api" && bun install) || fail "the API packages could not be installed."
[ -d "$ROOT/web/node_modules" ] || (cd "$ROOT/web" && bun install) || fail "the web packages could not be installed."

say "1 of 4  Checking the database"
cd "$ROOT/api"
bunx prisma migrate deploy >"$LOGS/database.log" 2>&1 || fail "the MySQL database did not answer. Open Docker, check that mysql-db is running, then try again. Details: .logs/database.log"
[ -f "$ROOT/demo-logins.txt" ] || node scripts/secure-accounts.mjs || fail "new passwords could not be set."

say "2 of 4  Building the app (about a minute the first time, skipped when nothing changed)"
if [ ! -f dist/main.js ] || [ -n "$(find src prisma/schema -newer dist/main.js -type f -not -path '*/generated/*' -print -quit)" ]; then
  { bunx prisma generate && node_modules/.bin/nest build; } >"$LOGS/build-api.log" 2>&1 || fail "the API did not build. Details: .logs/build-api.log"
  touch dist/main.js
fi
cd "$ROOT/web"
export APP_API_PROXY="http://127.0.0.1:$API_PORT" NEXT_PUBLIC_API_URL=""
if [ ! -f .next/BUILD_ID ] || [ ! -f .next/start-sh ] || [ -n "$(find src public package.json next.config.ts .env.local -newer .next/start-sh -type f -print -quit 2>/dev/null)" ]; then
  STAMP="$(mktemp)"
  node_modules/.bin/next build >"$LOGS/build-web.log" 2>&1 || fail "the web app did not build. Details: .logs/build-web.log"
  mv "$STAMP" .next/start-sh
fi

trap finish EXIT
trap 'exit 0' INT TERM

say "3 of 4  Starting the app"
cd "$ROOT/api"
HOST=127.0.0.1 PORT=$API_PORT COOKIE_SECURE=true APP_WEB_URL="http://localhost:$WEB_PORT" APP_TEST_HOOKS=false node dist/main >"$LOGS/api.log" 2>&1 &
API=$!
PIDS+=("$API")
cd "$ROOT/web"
node node_modules/next/dist/bin/next start -H 127.0.0.1 -p $WEB_PORT >"$LOGS/web.log" 2>&1 &
WEB=$!
PIDS+=("$WEB")
READY=""
for _ in $(seq 1 60); do
  running "$API" || fail "the API stopped. Details: .logs/api.log"
  running "$WEB" || fail "the web app stopped. Details: .logs/web.log"
  # 401 means the web app reached the API and it answered
  [ "$(curl -s -o /dev/null -w '%{http_code}' "http://127.0.0.1:$WEB_PORT/apis/v1/auth/me")" = 401 ] && READY=1 && break
  sleep 1
done
[ -n "$READY" ] || fail "the app did not answer. Details: .logs/api.log and .logs/web.log"
if command -v caffeinate >/dev/null; then caffeinate -i -w $$ & AWAKE=$!; fi
cat <<MSG

  The app is running on this computer:  http://localhost:$WEB_PORT  (use Chrome)
  Sign-in details:                      demo-logins.txt in this folder

  Keep this window open. Press Ctrl+C to stop.
MSG

say "4 of 4  Opening the secure address for phones ($PROVIDER)"
TUNNEL=""
BAD=0
alive() {
  running "$API" || fail "the API stopped. Details: .logs/api.log"
  running "$WEB" || fail "the web app stopped. Details: .logs/web.log"
}
pause() { for _ in $(seq 1 "$1"); do alive; sleep 1; done; }
close_tunnel() {
  rm -f "$URL_FILE"
  [ -n "$TUNNEL" ] && kill "$TUNNEL" 2>/dev/null
  wait "$TUNNEL" 2>/dev/null
  TUNNEL=""
}
open_tunnel() {
  local url=""
  if [ "$PROVIDER" = ngrok ]; then
    ngrok http "http://127.0.0.1:$WEB_PORT" --log stdout --log-format logfmt >"$LOGS/tunnel.log" 2>&1 &
  else
    cloudflared tunnel --no-autoupdate --config /dev/null --url "http://127.0.0.1:$WEB_PORT" >"$LOGS/tunnel.log" 2>&1 &
  fi
  TUNNEL=$!
  PIDS=("$API" "$WEB" "$TUNNEL")
  for _ in $(seq 1 40); do
    if [ "$PROVIDER" = ngrok ]; then
      url="$(grep 'started tunnel' "$LOGS/tunnel.log" | grep -oE 'url=https://[^ ]+' | cut -c5- | head -1)"
    else
      url="$(grep -oE 'https://[a-z0-9-]+\.trycloudflare\.com' "$LOGS/tunnel.log" | grep -v '//api\.' | head -1)"
    fi
    [ -n "$url" ] && break
    running "$TUNNEL" || return 1
    pause 1
  done
  [ -n "$url" ] || return 1
  for _ in 1 2 3 4 5 6; do
    pause 8
    if published "$url"; then
      for _ in 1 2 3 4 5 6; do
        if answers "$url"; then
          printf '%s' "$url" >"$URL_FILE"
          return 0
        fi
        pause 4
      done
      return 1
    fi
  done
  return 1
}

while true; do
  if open_tunnel; then
    BAD=0
    cat <<MSG

  Phones are ready. Open this address on the computer and on phones:
    $(cat "$URL_FILE")

  To connect a phone, sign in as Admin, then GPS tracking > Connect phones.
  If this address changes, phones must scan a new QR code.

MSG
    MISSED=0
    while running "$TUNNEL" && [ "$MISSED" -lt 10 ]; do
      pause 30
      if answers "$(cat "$URL_FILE")"; then MISSED=0; else MISSED=$((MISSED + 1)); fi
    done
    echo "  The secure address closed. Opening a new one."
    close_tunnel
  else
    close_tunnel
    BAD=$((BAD + 1))
    WAIT=$((BAD * 30))
    [ "$WAIT" -gt 180 ] && WAIT=180
    echo "  $PROVIDER did not give a working address (details: .logs/tunnel.log). The app still works on this computer. Trying again in $WAIT seconds."
    pause "$WAIT"
  fi
done
