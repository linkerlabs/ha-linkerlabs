#!/usr/bin/env bash
# Raise the request body limit for ONLY the Home Assistant virtual host (ha.homeserver.lan).
# Why: a manual OpenHVAC OTA upload (.ota.bin, ~1.05 MB) is just over nginx's default limit of 1 MiB,
# so nginx answers 413 before Home Assistant ever sees the request.
#
# Safe by construction: scoped to one server block, backs the file up, validates the WHOLE nginx config
# with `nginx -t`, restores the backup if the check fails, and uses `reload` (graceful, keeps every
# connection of the other sites on this host: Plex, Dockge, WebDAV, ...), never `restart`.
# Run with: sudo bash ha_nginx_body_limit.sh
set -euo pipefail

FILE=/etc/nginx/sites-available/local-proxy
LIMIT=4m
MARK='client_max_body_size'

[ "$(id -u)" -eq 0 ] || { echo "run with sudo" >&2; exit 2; }
[ -f "$FILE" ] || { echo "missing $FILE" >&2; exit 2; }

if [ "$(grep -c 'server_name ha\.homeserver\.lan;' "$FILE")" -ne 1 ]; then
  echo "expected exactly one 'server_name ha.homeserver.lan;' in $FILE, nothing changed" >&2
  exit 2
fi

# Already set inside the HA block? (the block runs from its server_name line to the next 'server {')
if awk '/server_name ha\.homeserver\.lan;/{f=1;next} f&&/^server[[:space:]]*\{/{exit} f&&/'"$MARK"'/{found=1} END{exit !found}' "$FILE"; then
  echo "$MARK is already set in the ha.homeserver.lan block, nothing changed"
  exit 0
fi

echo "Checking the current config first..."
nginx -t

BACKUP="$FILE.bak-$(date +%Y%m%d%H%M%S)"
cp -a "$FILE" "$BACKUP"
echo "Backup: $BACKUP"

TMP="$(mktemp)"
awk -v limit="$LIMIT" '
  { print }
  /server_name ha\.homeserver\.lan;/ {
    print "    client_max_body_size " limit ";  # OpenHVAC manual OTA upload: the .ota.bin is just over the 1 MiB default"
  }
' "$FILE" > "$TMP"
cat "$TMP" > "$FILE"   # keep owner, group and mode of the original
rm -f "$TMP"

if nginx -t; then
  systemctl reload nginx
  echo "OK: reloaded. ha.homeserver.lan now accepts request bodies up to $LIMIT."
else
  echo "nginx -t FAILED, restoring the backup" >&2
  cat "$BACKUP" > "$FILE"
  nginx -t
  exit 1
fi
