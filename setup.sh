#!/usr/bin/env bash
# First time on a computer: installs the packages and makes api/.env. Run from the project folder: bash setup.sh
set -euo pipefail
ROOT="$(cd "$(dirname "$0")" && pwd)"
for c in node bun; do command -v "$c" >/dev/null || { echo "$c is not installed. Install it with: brew install $c"; exit 1; }; done

if [ ! -f "$ROOT/api/.env" ]; then
  cp "$ROOT/api/.env.example" "$ROOT/api/.env"
  chmod 600 "$ROOT/api/.env"
  NEW_ENV=1
fi
[ -f "$ROOT/web/.env.local" ] || cp "$ROOT/web/.env.example" "$ROOT/web/.env.local"
(cd "$ROOT/api" && bun install && bunx prisma generate)
(cd "$ROOT/web" && bun install)

echo
echo "Packages are installed. Next:"
echo "  1. Import database/numl_bus_db.sql in phpMyAdmin (Import tab). It makes the database numl_bus_db."
[ -n "${NEW_ENV:-}" ] && echo "  2. Open api/.env and put your MySQL user and password in DATABASE_URL."
echo "  Then start the system:  bash start.sh"
