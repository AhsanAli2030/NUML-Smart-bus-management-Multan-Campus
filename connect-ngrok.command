#!/bin/bash
# Saves your ngrok token on this computer. Double-click to run it.
export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"
clear
echo "Connect ngrok to the NUML bus system"
echo
echo "1. Get your token: https://dashboard.ngrok.com/get-started/your-authtoken"
echo "2. Copy it, paste it here with Cmd+V, then press Enter."
echo "   Nothing shows while you paste. Paste once only."
echo
while true; do
  read -rsp "Token: " TOKEN || exit 1
  echo
  TOKEN="$(printf '%s' "$TOKEN" | tr -d '[:space:]')"
  HALF=$((${#TOKEN} / 2))
  if [ "$HALF" -gt 20 ] && [ "${TOKEN:0:$HALF}" = "${TOKEN:$HALF}" ]; then TOKEN="${TOKEN:0:$HALF}"; echo "It was pasted twice, so one copy is used."; fi
  if [[ "$TOKEN" =~ ^[A-Za-z0-9]+_[A-Za-z0-9]+$ ]] && [ "${#TOKEN}" -ge 40 ] && [ "${#TOKEN}" -le 60 ]; then break; fi
  echo "That is not a full ngrok token (${#TOKEN} characters received). Copy it again and paste once."
  echo
done
if ngrok config add-authtoken "$TOKEN" >/dev/null; then echo; echo "Saved. You can close this window."; else echo "It could not be saved. Double-click this file to try again."; fi
