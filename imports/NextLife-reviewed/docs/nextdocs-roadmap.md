# NextDocs Roadmap

NextDocs is the NextLife document lifecycle module. It is based on NextDocs-Core, which derives from Paperless-ngx, and it must be integrated with NextID, NextLog and NextStorage.

## Target Architecture

```text
NextLife UI
  -> NextID session and authorization
  -> NextDocs document API and UI
  -> NextStorage object storage
  -> NextLog audit and error logging
```

## Module Responsibilities

| Module | Responsibility |
|---|---|
| NextLife | Main Angular portal, navigation, reverse proxy and deployment orchestration |
| NextID | Session, OIDC, roles, groups and authorization claims |
| NextDocs-Core | Document intake, OCR, classification, metadata and search |
| NextStorage-Core | S3-compatible object/file storage through MinIO |
| NextLog | Central audit, security, action and error logging |

## Phase 1: Local Runtime

1. Run NextDocs with PostgreSQL and Redis.
2. Run NextStorage with the same `docs` profile.
3. Create required MinIO buckets through `nextstorage-init` when storage initialization is needed.
4. Expose local domains:
   - `nextdocs.harran.edu.tr`
   - `nextstorage.harran.edu.tr`
   - `nextstorage-console.harran.edu.tr`
5. Enable Turkish OCR defaults.

## NextStorage URL Behavior

NextStorage has two different public URLs:

| URL | Purpose |
|---|---|
| `https://nextstorage.harran.edu.tr` | S3-compatible API endpoint for NextDocs and API clients |
| `https://nextstorage-console.harran.edu.tr/login` | MinIO web console login page for browser users |

Opening the API endpoint in a normal browser is not the same as opening a web application. MinIO may redirect browser users from the API endpoint to the Console login page. This is expected behavior for MinIO, but the NextLife Nginx config returns an informational text page at the API root so the API and Console domains are visually distinct.

## Phase 2: NextID Integration

1. Create a `nextdocs` OIDC client in the `harranuniversity` realm.
2. Configure redirect URIs for `nextdocs.harran.edu.tr`.
3. Enable OIDC login in NextDocs-Core.
4. Configure `PAPERLESS_APPS=allauth.socialaccount.providers.openid_connect`.
5. Configure `PAPERLESS_SOCIALACCOUNT_PROVIDERS` with the `nextid` provider and `groups` scope.
6. After OIDC works, set:

```env
PAPERLESS_DISABLE_REGULAR_LOGIN=true
PAPERLESS_REDIRECT_LOGIN_TO_SSO=true
```

## Phase 3: Authorization Model

Initial NextDocs roles:

| Role | Purpose |
|---|---|
| `nextdocs.admin` | Full document and system administration |
| `nextdocs.manager` | Manage documents for an assigned unit |
| `nextdocs.archivist` | Archive, classify and tag documents |
| `nextdocs.uploader` | Upload documents |
| `nextdocs.viewer` | View authorized documents |
| `nextdocs.auditor` | Read-only audit access |
| `nextdocs.api` | Service account integration |

Suggested group mapping:

```text
/system/superadmins -> nextdocs.admin
/system/admins      -> nextdocs.admin
/system/auditors    -> nextdocs.auditor
/apps/nextdocs/archivists -> nextdocs.archivist
/apps/nextdocs/viewers    -> nextdocs.viewer
/apps/nextdocs/uploaders  -> nextdocs.uploader
```

`/system/admins` is intentionally a NextDocs admin and a NextStorage API admin, but it is not a NextStorage Console admin. Console access belongs to `/system/superadmins`, `/apps/appsuperadmins` and `/apps/nextstorage/console-admins`.

## Phase 4: NextLog Integration

NextDocs must send events to NextLog for:

- document uploaded
- document viewed
- document downloaded
- document deleted
- OCR started
- OCR completed
- OCR failed
- tag changed
- permission changed
- share link created
- storage object created
- storage object error

Example event payload:

```json
{
  "module": "nextdocs",
  "eventType": "DOCUMENT_VIEWED",
  "severity": "INFO",
  "actorUserId": "nextid-user-id",
  "actorUsername": "murat",
  "resourceType": "document",
  "resourceId": "12345",
  "action": "view",
  "result": "SUCCESS"
}
```

## Phase 5: NextStorage Integration

Short term:

1. Keep Paperless media volumes active.
2. Use MinIO for export and backup.
3. Validate bucket creation and credentials.

Long term:

1. Add S3/MinIO media storage support in NextDocs-Core.
2. Store originals, archive files, thumbnails and exports in dedicated buckets.
3. Migrate existing media files from Docker volumes to MinIO.
4. Keep database metadata in `nextdocs-db`.

## Local Run Command

```bash
cd /Users/muratdelen/Documents/NETXLIFE/NextLife
cp .env.example .env
# Copy required values from .env.nextdocs.example into .env

docker compose --profile core --profile docs up -d
```

## Optional Storage Bucket Initialization

Bucket initialization is separated from the main `docs` profile so it cannot block NextDocs startup.

Run it only when needed:

```bash
docker compose --profile storage-init up nextstorage-init
```

## Local Hosts

Add these entries to `/etc/hosts`:

```text
127.0.0.1 nextlife.harran.edu.tr
127.0.0.1 login.harran.edu.tr
127.0.0.1 nextdocs.harran.edu.tr
127.0.0.1 nextstorage.harran.edu.tr
127.0.0.1 nextstorage-console.harran.edu.tr
```
