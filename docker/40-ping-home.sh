#!/bin/sh
# Pings the home network over WireGuard and publishes only "up" or "down", never the address.
# Without HOME_PING_HOST nothing is published and the page shows the status as unavailable.
[ -n "$HOME_PING_HOST" ] || exit 0
out="${STATUS_FILE:-/usr/share/nginx/html/home-status.txt}"

while :; do
  if ping -c 3 -W 2 "$HOME_PING_HOST" >/dev/null 2>&1; then echo up; else echo down; fi > "$out.tmp"
  mv "$out.tmp" "$out"
  sleep 30
done &
