#!/usr/bin/env bash
set -euo pipefail

NEXTID_CONTAINER="${NEXTID_CONTAINER:-nextid}"
NEXTID_REALM="${NEXTID_REALM:-harranuniversity}"
KEYCLOAK_ADMIN="${KEYCLOAK_ADMIN:-admin}"
KEYCLOAK_ADMIN_PASSWORD="${KEYCLOAK_ADMIN_PASSWORD:-}"
KCADM="${KCADM:-/opt/keycloak/bin/kcadm.sh}"
KCADM_CONFIG="${KCADM_CONFIG:-/tmp/kcadm-nextdocs-nextstorage-$$.config}"

if [[ -z "$KEYCLOAK_ADMIN_PASSWORD" ]]; then
  echo "ERROR: KEYCLOAK_ADMIN_PASSWORD is required." >&2
  exit 1
fi

created_clients=0
updated_clients=0
created_roles=0
existing_roles=0
created_groups=0
existing_groups=0
added_mappings=0
existing_mappings=0
created_mappers=0
existing_mappers=0

kc() {
  docker exec "$NEXTID_CONTAINER" "$KCADM" "$@" --config "$KCADM_CONFIG"
}

login() {
  echo "Logging in to NextID container '$NEXTID_CONTAINER'..."
  kc config credentials \
    --server http://127.0.0.1:8080 \
    --realm master \
    --user "$KEYCLOAK_ADMIN" \
    --password "$KEYCLOAK_ADMIN_PASSWORD" >/dev/null
}

realm_exists() {
  kc get "realms/$NEXTID_REALM" >/dev/null 2>&1
}

client_uuid() {
  local client_id="$1"
  kc get clients -r "$NEXTID_REALM" -q "clientId=$client_id" --fields id --format csv --noquotes 2>/dev/null | head -n 1 || true
}

ensure_client() {
  local client_id="$1"
  local root_url="$2"
  local redirect_uris_json="$3"
  local web_origins_json="$4"
  local service_accounts="$5"
  local direct_grants="${6:-false}"
  local id

  id="$(client_uuid "$client_id")"
  if [[ -n "$id" ]]; then
    kc update "clients/$id" -r "$NEXTID_REALM" \
      -s "enabled=true" \
      -s "publicClient=false" \
      -s "protocol=openid-connect" \
      -s "standardFlowEnabled=true" \
      -s "directAccessGrantsEnabled=$direct_grants" \
      -s "serviceAccountsEnabled=$service_accounts" \
      -s "rootUrl=$root_url" \
      -s "baseUrl=$root_url" \
      -s "adminUrl=$root_url" \
      -s "redirectUris=$redirect_uris_json" \
      -s "webOrigins=$web_origins_json" >/dev/null
    updated_clients=$((updated_clients + 1))
    echo "updated client: $client_id"
    return
  fi

  kc create clients -r "$NEXTID_REALM" \
    -s "clientId=$client_id" \
    -s "name=$client_id" \
    -s "enabled=true" \
    -s "publicClient=false" \
    -s "protocol=openid-connect" \
    -s "standardFlowEnabled=true" \
    -s "directAccessGrantsEnabled=$direct_grants" \
    -s "serviceAccountsEnabled=$service_accounts" \
    -s "rootUrl=$root_url" \
    -s "baseUrl=$root_url" \
    -s "adminUrl=$root_url" \
    -s "redirectUris=$redirect_uris_json" \
    -s "webOrigins=$web_origins_json" >/dev/null
  created_clients=$((created_clients + 1))
  echo "created client: $client_id"
}

ensure_group_claim_mapper() {
  local client_id="$1"
  local id
  id="$(client_uuid "$client_id")"
  if [[ -z "$id" ]]; then
    echo "ERROR: client not found while creating mapper: $client_id" >&2
    exit 1
  fi

  if kc get "clients/$id/protocol-mappers/models" -r "$NEXTID_REALM" --fields name --format csv --noquotes 2>/dev/null | grep -Fxq "groups"; then
    existing_mappers=$((existing_mappers + 1))
    return
  fi

  kc create "clients/$id/protocol-mappers/models" -r "$NEXTID_REALM" \
    -s "name=groups" \
    -s "protocol=openid-connect" \
    -s "protocolMapper=oidc-group-membership-mapper" \
    -s 'config."claim.name"=groups' \
    -s 'config."full.path"=true' \
    -s 'config."id.token.claim"=true' \
    -s 'config."access.token.claim"=true' \
    -s 'config."userinfo.token.claim"=true' >/dev/null
  created_mappers=$((created_mappers + 1))
  echo "created groups claim mapper: $client_id"
}

ensure_minio_policy_group_mapper() {
  local client_id="$1"
  local id
  id="$(client_uuid "$client_id")"
  if [[ -z "$id" ]]; then
    echo "ERROR: client not found while creating mapper: $client_id" >&2
    exit 1
  fi

  if kc get "clients/$id/protocol-mappers/models" -r "$NEXTID_REALM" --fields name --format csv --noquotes 2>/dev/null | grep -Fxq "minio-policy-groups"; then
    existing_mappers=$((existing_mappers + 1))
    return
  fi

  kc create "clients/$id/protocol-mappers/models" -r "$NEXTID_REALM" \
    -s "name=minio-policy-groups" \
    -s "protocol=openid-connect" \
    -s "protocolMapper=oidc-group-membership-mapper" \
    -s 'config."claim.name"=policy' \
    -s 'config."full.path"=false' \
    -s 'config."id.token.claim"=true' \
    -s 'config."access.token.claim"=true' \
    -s 'config."userinfo.token.claim"=true' >/dev/null
  created_mappers=$((created_mappers + 1))
  echo "created MinIO policy claim mapper: $client_id"
}

ensure_realm_role() {
  local role="$1"
  if kc get "roles/$role" -r "$NEXTID_REALM" >/dev/null 2>&1; then
    existing_roles=$((existing_roles + 1))
    return
  fi

  kc create roles -r "$NEXTID_REALM" -s "name=$role" -s "description=NextLife integration role: $role" >/dev/null
  created_roles=$((created_roles + 1))
  echo "created role: $role"
}

group_id_by_path() {
  local path="$1"
  kc get "group-by-path${path}" -r "$NEXTID_REALM" --fields id --format csv --noquotes 2>/dev/null | head -n 1 || true
}

ensure_group_path() {
  local path="$1"
  local current=""
  local parent_id=""
  local segment
  IFS='/' read -ra parts <<< "${path#/}"

  for segment in "${parts[@]}"; do
    current="$current/$segment"
    local existing_id
    existing_id="$(group_id_by_path "$current")"
    if [[ -n "$existing_id" ]]; then
      parent_id="$existing_id"
      continue
    fi

    if [[ -n "$parent_id" ]]; then
      kc create "groups/$parent_id/children" -r "$NEXTID_REALM" -s "name=$segment" >/dev/null
    else
      kc create groups -r "$NEXTID_REALM" -s "name=$segment" >/dev/null
    fi
    created_groups=$((created_groups + 1))
    echo "created group: $current"
    parent_id="$(group_id_by_path "$current")"
  done
}

ensure_group() {
  local path="$1"
  if [[ -n "$(group_id_by_path "$path")" ]]; then
    existing_groups=$((existing_groups + 1))
    return
  fi
  ensure_group_path "$path"
}

role_json() {
  local role="$1"
  kc get "roles/$role" -r "$NEXTID_REALM" --fields id,name --format json
}

group_has_role() {
  local group_id="$1"
  local role="$2"
  local roles
  roles="$(kc get "groups/$group_id/role-mappings/realm" -r "$NEXTID_REALM" --fields name --format csv --noquotes 2>/dev/null || true)"
  printf '%s\n' "$roles" | grep -Fxq "$role"
}

add_group_roles() {
  local group_path="$1"
  shift
  local group_id
  group_id="$(group_id_by_path "$group_path")"
  if [[ -z "$group_id" ]]; then
    echo "ERROR: group not found after create attempt: $group_path" >&2
    exit 1
  fi

  local role
  for role in "$@"; do
    if group_has_role "$group_id" "$role"; then
      existing_mappings=$((existing_mappings + 1))
      continue
    fi
    kc create "groups/$group_id/role-mappings/realm" -r "$NEXTID_REALM" -b "[$(role_json "$role")]" >/dev/null
    added_mappings=$((added_mappings + 1))
    echo "mapped $group_path -> $role"
  done
}

login

if ! realm_exists; then
  echo "ERROR: realm '$NEXTID_REALM' does not exist. Create/import it before running this script." >&2
  exit 1
fi

ensure_client nextdocs \
  "https://nextdocs.harran.edu.tr" \
  '["https://nextdocs.harran.edu.tr/*"]' \
  '["https://nextdocs.harran.edu.tr"]' \
  false false

ensure_client nextstorage-console \
  "https://nextstorage-console.harran.edu.tr" \
  '["https://nextstorage-console.harran.edu.tr/*","https://nextstorage-console.harran.edu.tr/oauth_callback"]' \
  '["https://nextstorage-console.harran.edu.tr"]' \
  false false

ensure_client nextstorage-api \
  "https://nextstorage.harran.edu.tr" \
  '["https://nextstorage.harran.edu.tr/*"]' \
  '["https://nextstorage.harran.edu.tr"]' \
  true false

ensure_group_claim_mapper nextdocs
ensure_group_claim_mapper nextstorage-console
ensure_group_claim_mapper nextstorage-api
ensure_minio_policy_group_mapper nextstorage-console

for role in \
  nextdocs.admin nextdocs.manager nextdocs.archivist nextdocs.uploader nextdocs.viewer nextdocs.auditor nextdocs.api \
  nextstorage.admin nextstorage.api.admin nextstorage.console.admin nextstorage.operator nextstorage.readonly nextstorage.api \
  nextstorage.object.upload nextstorage.object.view nextstorage.object.download nextstorage.object.delete nextstorage.object.share nextstorage.backup.manage
do
  ensure_realm_role "$role"
done

for group in \
  /system/superadmins /system/admins /system/auditors /system/developers /system/support /system/user-lifecycle-managers \
  /affiliations/academic-staff /affiliations/administrative-staff /affiliations/external-users /affiliations/guests /affiliations/students \
  /external-users /pending-users /verified-users /apps/appsuperadmins \
  /apps/nextdocs /apps/nextdocs/admins /apps/nextdocs/managers /apps/nextdocs/archivists /apps/nextdocs/uploaders /apps/nextdocs/viewers /apps/nextdocs/auditors /apps/nextdocs/api-users \
  /apps/nextstorage /apps/nextstorage/admins /apps/nextstorage/api-admins /apps/nextstorage/console-admins /apps/nextstorage/consoleAdmin /apps/nextstorage/operators /apps/nextstorage/uploaders /apps/nextstorage/viewers /apps/nextstorage/downloaders /apps/nextstorage/deleters /apps/nextstorage/auditors /apps/nextstorage/share-managers /apps/nextstorage/backup-managers
do
  ensure_group "$group"
done

add_group_roles /system/superadmins nextdocs.admin nextstorage.admin nextstorage.api.admin nextstorage.console.admin nextstorage.object.upload nextstorage.object.view nextstorage.object.download nextstorage.object.delete nextstorage.object.share nextstorage.backup.manage
add_group_roles /system/admins nextdocs.admin nextstorage.api.admin nextstorage.object.upload nextstorage.object.view nextstorage.object.download nextstorage.object.delete nextstorage.object.share
add_group_roles /system/auditors nextdocs.auditor nextstorage.readonly nextstorage.object.view
add_group_roles /apps/appsuperadmins nextdocs.admin nextstorage.admin nextstorage.api.admin nextstorage.console.admin
add_group_roles /apps/nextdocs/admins nextdocs.admin
add_group_roles /apps/nextdocs/managers nextdocs.manager
add_group_roles /apps/nextdocs/archivists nextdocs.archivist
add_group_roles /apps/nextdocs/uploaders nextdocs.uploader
add_group_roles /apps/nextdocs/viewers nextdocs.viewer
add_group_roles /apps/nextdocs/auditors nextdocs.auditor
add_group_roles /apps/nextdocs/api-users nextdocs.api
add_group_roles /apps/nextstorage/admins nextstorage.admin nextstorage.api.admin nextstorage.object.upload nextstorage.object.view nextstorage.object.download nextstorage.object.delete nextstorage.object.share nextstorage.backup.manage
add_group_roles /apps/nextstorage/api-admins nextstorage.api.admin
add_group_roles /apps/nextstorage/console-admins nextstorage.console.admin
add_group_roles /apps/nextstorage/consoleAdmin nextstorage.console.admin
add_group_roles /apps/nextstorage/operators nextstorage.operator nextstorage.object.upload nextstorage.object.view nextstorage.object.download
add_group_roles /apps/nextstorage/uploaders nextstorage.object.upload
add_group_roles /apps/nextstorage/viewers nextstorage.object.view
add_group_roles /apps/nextstorage/downloaders nextstorage.object.download
add_group_roles /apps/nextstorage/deleters nextstorage.object.delete
add_group_roles /apps/nextstorage/auditors nextstorage.readonly nextstorage.object.view
add_group_roles /apps/nextstorage/share-managers nextstorage.object.share
add_group_roles /apps/nextstorage/backup-managers nextstorage.backup.manage
add_group_roles /affiliations/academic-staff nextdocs.viewer nextstorage.object.view
add_group_roles /affiliations/administrative-staff nextdocs.viewer nextdocs.uploader nextstorage.object.upload nextstorage.object.view nextstorage.object.download
add_group_roles /affiliations/students nextdocs.viewer nextstorage.object.view
add_group_roles /affiliations/external-users nextdocs.viewer
add_group_roles /affiliations/guests nextdocs.viewer
add_group_roles /verified-users nextdocs.viewer

cat <<REPORT

NextDocs / NextStorage bootstrap complete.
- Created clients: $created_clients
- Updated clients: $updated_clients
- Created roles: $created_roles
- Existing roles skipped: $existing_roles
- Created groups: $created_groups
- Existing groups skipped: $existing_groups
- Created token mappers: $created_mappers
- Existing token mappers skipped: $existing_mappers
- Added role mappings: $added_mappings
- Existing mappings skipped: $existing_mappings

Manual secret step:
- Copy the client secrets for nextdocs, nextstorage-console and nextstorage-api from NextID Admin Console.
- Store them only in local .env; do not commit real secrets.
REPORT
