# NextLife Document and Storage Integration Guide

## When To Use NextDocs

Use NextDocs when a user needs a document management screen: upload, OCR, search, view, download, delete, share and archive.

## When To Use NextStorage API

Use `https://nextstorage.harran.edu.tr` when an application needs object storage. NextDocs, NextForm, NextTask, NextApproval, NextMessage, NextAI and future modules should use this API for file operations.

## When To Use NextStorage Console

Use `https://nextstorage-console.harran.edu.tr/login` only for storage administration. Access is limited to `/system/superadmins`, `/apps/appsuperadmins` and `/apps/nextstorage/console-admins`.

## Permission Checks

Frontend example:

```ts
const canUpload = user.roles.includes('nextstorage.object.upload') || user.roles.includes('nextstorage.admin');
```

Backend example:

```ts
function requireStorageRole(roles: string[], role: string) {
  if (!roles.includes('nextstorage.admin') && !roles.includes('nextstorage.api.admin') && !roles.includes(role)) {
    throw new Error('STORAGE_API_ACCESS_DENIED');
  }
}
```

## Example Upload Flow

1. The application checks `nextstorage.object.upload` in the user token.
2. The backend uses a NextStorage service account or future OIDC/STS credentials.
3. The backend uploads the object and stores bucket/object key metadata.
4. The backend sends `STORAGE_OBJECT_UPLOADED` to NextLog.
5. The application returns metadata to the user without exposing storage secrets.

## NextLog Payload

```json
{
  "module": "nextdocs",
  "eventType": "DOCUMENT_UPLOADED",
  "severity": "INFO",
  "actorUserId": "nextid-user-id",
  "actorUsername": "preferred_username",
  "actorEmail": "email",
  "resourceType": "document",
  "resourceId": "document-id",
  "action": "upload",
  "result": "SUCCESS",
  "requestIp": "client-ip",
  "userAgent": "user-agent"
}
```

Never send document binary content, OCR text or sensitive document contents to NextLog.

## Environment Variables

```env
NEXTDOCS_NEXTID_CLIENT_ID=nextdocs
NEXTDOCS_NEXTID_CLIENT_SECRET=change_me
NEXTDOCS_NEXTID_ISSUER_URI=https://login.harran.edu.tr/realms/harranuniversity
PAPERLESS_APPS=allauth.socialaccount.providers.openid_connect
PAPERLESS_SOCIALACCOUNT_PROVIDERS={"openid_connect":{"SCOPE":["openid","profile","email"],"APPS":[{"provider_id":"nextid","name":"NextID","client_id":"nextdocs","secret":"change_me","settings":{"server_url":"http://nextid:8080/realms/harranuniversity/.well-known/openid-configuration","token_auth_method":"client_secret_basic","email_authentication":true,"verified_email":true}}]}}
NEXTDOCS_REQUESTS_CA_BUNDLE=/etc/ssl/certs/local-harran.crt
NEXTDOCS_SSL_CERT_FILE=/etc/ssl/certs/local-harran.crt
NEXTSTORAGE_ENDPOINT=http://nextstorage:9000
NEXTSTORAGE_PUBLIC_URL=https://nextstorage.harran.edu.tr
NEXTSTORAGE_CONSOLE_PUBLIC_URL=https://nextstorage-console.harran.edu.tr
NEXTSTORAGE_OIDC_ENABLED=true
NEXTSTORAGE_OIDC_CONFIG_URL=http://nextid:8080/realms/harranuniversity/.well-known/openid-configuration
NEXTSTORAGE_OIDC_REDIRECT_URI=https://nextstorage-console.harran.edu.tr/oauth_callback
NEXTSTORAGE_OIDC_CLAIM_NAME=policy
NEXTSTORAGE_OIDC_CLAIM_USERINFO=on
NEXTSTORAGE_OIDC_ROLE_POLICY=consoleAdmin
NEXTSTORAGE_OIDC_DISPLAY_NAME=NextID
NEXTSTORAGE_OIDC_MINIO_ENABLE=on
NEXTSTORAGE_OIDC_VENDOR=keycloak
NEXTSTORAGE_OIDC_KEYCLOAK_REALM=harranuniversity
NEXTSTORAGE_OIDC_KEYCLOAK_ADMIN_URL=https://login.harran.edu.tr/admin/
NEXTSTORAGE_SSL_CERT_FILE=/etc/ssl/certs/local-harran.crt
NEXTLOG_AUDIT_URL=http://nextlog-core:8095/api/audit-events
```

NextDocs uses the internal `http://nextid:8080` discovery URL so local self-signed browser certificates do not break backend OIDC discovery. Keycloak still advertises public `https://login.harran.edu.tr` authorization and token endpoints. Do not request a separate `groups` scope from Keycloak; the `groups` claim is provided by the NextID client mapper.

The NextDocs container also mounts `./certs/local-harran.crt` and exposes it through `REQUESTS_CA_BUNDLE`/`SSL_CERT_FILE` so the server-side token exchange can trust `https://login.harran.edu.tr`.

When `NEXTSTORAGE_OIDC_ENABLED=true`, MinIO reads `MINIO_IDENTITY_OPENID_*` variables from the compose service and expects a `policy` claim. The `nextstorage-console` NextID client maps the simple `consoleAdmin` group name into that claim.

## Test Commands

```bash
docker compose config
docker compose --profile core --profile docs up -d
curl -k https://nextstorage.harran.edu.tr/
curl -k -I https://nextstorage-console.harran.edu.tr/login
docker exec nextlife-proxy nginx -t
```

## Security Rules

- Do not commit real client secrets, access keys or tokens.
- Keep public URLs on HTTPS.
- Keep container-to-container URLs on HTTP inside Docker.
- Recheck permissions in backend code even when the frontend hides an action.
- Keep regular NextDocs login enabled until OIDC is verified.

## Branding and License Note

User-visible screens should use NextLife, NextDocs, NextStorage and NextID names. Upstream license, notice and attribution files must remain intact.
