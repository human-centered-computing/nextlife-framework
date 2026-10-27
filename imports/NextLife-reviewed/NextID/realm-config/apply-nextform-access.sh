#!/usr/bin/env bash
set -euo pipefail

CONTAINER="${CONTAINER:-nextid}"
REALM="${REALM:-master}"
ADMIN_USER="${ADMIN_USER:-admin}"
ADMIN_PASSWORD="${ADMIN_PASSWORD:-admin123}"
SERVER="${SERVER:-http://localhost:8080}"
NEXTFORM_URL="${NEXTFORM_URL:-http://localhost:8093}"

KC() {
  docker exec -i "$CONTAINER" /opt/keycloak/bin/kcadm.sh "$@"
}

KC config credentials \
  --server "$SERVER" \
  --realm master \
  --user "$ADMIN_USER" \
  --password "$ADMIN_PASSWORD"

client_id="$(
  KC get clients -r "$REALM" -q clientId=nextform --fields id 2>/dev/null \
    | python3 -c 'import json,sys; data=json.load(sys.stdin); print(data[0]["id"] if data else "")'
)"

if [ -z "$client_id" ]; then
  KC create clients -r "$REALM" \
    -s clientId=nextform \
    -s name=NextForm \
    -s enabled=true \
    -s publicClient=true \
    -s protocol=openid-connect \
    -s standardFlowEnabled=true \
    -s directAccessGrantsEnabled=false \
    -s "redirectUris=[\"${NEXTFORM_URL}/auth/nextid/callback\"]" \
    -s "webOrigins=[\"${NEXTFORM_URL}\"]" >/dev/null
  client_id="$(
    KC get clients -r "$REALM" -q clientId=nextform --fields id 2>/dev/null \
      | python3 -c 'import json,sys; print(json.load(sys.stdin)[0]["id"])'
  )"
else
  KC update "clients/${client_id}" -r "$REALM" \
    -s name=NextForm \
    -s enabled=true \
    -s publicClient=true \
    -s standardFlowEnabled=true \
    -s directAccessGrantsEnabled=false \
    -s "redirectUris=[\"${NEXTFORM_URL}/auth/nextid/callback\"]" \
    -s "webOrigins=[\"${NEXTFORM_URL}\"]" >/dev/null
fi

for role in ADMIN MANAGER OPERATOR VIEWER USER; do
  KC create "clients/${client_id}/roles" -r "$REALM" -s name="$role" >/dev/null 2>&1 || true
done

group_id() {
  local parent="$1"
  local name="$2"
  if [ -z "$parent" ]; then
    KC get groups -r "$REALM" --fields id,name 2>/dev/null \
      | python3 -c 'import json,sys; n=sys.argv[1]; print(next((g["id"] for g in json.load(sys.stdin) if g["name"] == n), ""))' "$name"
  else
    KC get "groups/${parent}/children" -r "$REALM" --fields id,name 2>/dev/null \
      | python3 -c 'import json,sys; n=sys.argv[1]; print(next((g["id"] for g in json.load(sys.stdin) if g["name"] == n), ""))' "$name"
  fi
}

ensure_group() {
  local parent="$1"
  local name="$2"
  local id
  id="$(group_id "$parent" "$name")"
  if [ -z "$id" ]; then
    if [ -z "$parent" ]; then
      KC create groups -r "$REALM" -s name="$name" >/dev/null
    else
      KC create "groups/${parent}/children" -r "$REALM" -s name="$name" >/dev/null
    fi
    id="$(group_id "$parent" "$name")"
  fi
  printf '%s\n' "$id"
}

apps_id="$(ensure_group "" apps)"
nextform_id="$(ensure_group "$apps_id" nextform)"

for group in admins managers operators viewers users; do
  gid="$(ensure_group "$nextform_id" "$group")"
  case "$group" in
    admins) roles=(ADMIN MANAGER OPERATOR VIEWER USER) ;;
    managers) roles=(MANAGER OPERATOR VIEWER USER) ;;
    operators) roles=(OPERATOR USER) ;;
    viewers) roles=(VIEWER USER) ;;
    users) roles=(USER) ;;
  esac
  for role in "${roles[@]}"; do
    KC add-roles -r "$REALM" --gid "$gid" --cclientid nextform --rolename "$role" >/dev/null 2>&1 || true
  done
done

echo "NextForm client, roles and groups are ready in realm ${REALM}."
