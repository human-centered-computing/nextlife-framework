# NextLife Storage Access Service Contract

This folder defines the shared storage access contract for NextLife applications. It is intentionally not wired into Docker as a running service yet; current production traffic continues to use NextStorage directly.

## Purpose

- Keep file permission checks consistent across NextDocs, NextForm, NextTask, NextApproval, NextMessage, NextAI and future modules.
- Centralize request/response DTOs for upload, download, list, delete, share and audit operations.
- Emit NextLog-compatible audit events without logging document text, OCR output or file binary content.

## Permission Model

- `nextstorage.object.upload` permits upload/presign upload.
- `nextstorage.object.view` permits object metadata and preview access.
- `nextstorage.object.download` permits download/presign download.
- `nextstorage.object.delete` permits object deletion.
- `nextstorage.object.share` permits share link creation or update.
- `nextstorage.backup.manage` permits backup/export operations.
- `nextstorage.api.admin` permits API administration tasks.
- `nextstorage.console.admin` is reserved for NextStorage Console administrators.

## Draft Endpoints

- `POST /api/storage/presign-upload`
- `POST /api/storage/presign-download`
- `GET /api/storage/objects`
- `DELETE /api/storage/objects/{id}`
- `POST /api/storage/share`
- `POST /api/storage/audit-event`

## Runtime URLs

- Public API URL: `https://nextstorage.harran.edu.tr`
- Internal endpoint: `http://nextstorage:9000`
- NextLog audit URL: `http://nextlog-core:8095/api/audit-events`

## Implementation Note

Short term, services may use a NextStorage service account or access key stored only in local runtime secrets. Long term, this contract should move to an OIDC/STS model backed by NextID roles and scoped temporary credentials.
