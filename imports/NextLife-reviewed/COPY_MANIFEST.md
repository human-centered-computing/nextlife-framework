# NextLife copy manifest (review branch)

**Upstream source:** `muratdelen/NextLife`, commit `884756ca5b61405cc3cf6502bcc132b501276823`.

**Target:** `human-centered-computing/nextlife-framework`, branch `import/nextlife-source-2026-10-27`, under `imports/NextLife-reviewed/`.

**Verified copy:** Of the original repository's **236 tracked files**, **204 files** have been physically copied at identical paths beneath this directory with **identical Git blob SHA values**. Remaining **32 files** are intentionally excluded from the physically vendored snapshot for security or media/artifact reasons (table below). The original repository itself is preserved as a pinned private Git submodule at `imports/NextLife-original`.

**Security note:** Matching file hashes prove byte-identical copied files, **not** that files are secret-free or safe to deploy. No full secret-scanning, SAST, software build, penetration test, dependency verification, legal review or license approval has been performed. Do not merge or publish without manual review.

## Excluded from the physical copy (32 original files)

| Source path | Reason category |
| --- | --- |
| `.env.example` | Secrets/environment templates |
| `.env.master.example` | Secrets/environment templates |
| `.env.nextdocs.example` | Secrets/environment templates |
| `NextID/.env.example` | Secrets/environment templates |
| `NextID/realm-config/nextid-access-model-partial-clean.json` | Keycloak realm exports/access configuration |
| `NextID/realm-config/nextid-access-model.json` | Keycloak realm exports/access configuration |
| `NextID/realm-config/realm-export-nextid-updated-NextLife.json` | Keycloak realm exports/access configuration |
| `NextID/realm-config/realm-export.json` | Keycloak realm exports/access configuration |
| `backup/docker-compose.dev.yml` | Legacy deployment backups |
| `backup/docker-compose.nextcollect.yml` | Legacy deployment backups |
| `backup/docker-compose.nextdocs.yml` | Legacy deployment backups |
| `backup/docker-compose.yml` | Legacy deployment backups |
| `backup/docker-compose.yml.backup` | Legacy deployment backups |
| `backup/docker-compose.yml.bak.20260610-233934` | Legacy deployment backups |
| `backup/docker-compose.yml.bak.20260617_071703` | Legacy deployment backups |
| `backup/docker-compose.yml.bak.20260617_082846` | Legacy deployment backups |
| `backup/docker-compose.yml.bak.20260617_083200` | Legacy deployment backups |
| `certs/ login.crt` | Certificates/local certificate configs |
| `certs/local-harran.cnf` | Certificates/local certificate configs |
| `certs/local-harran.crt` | Certificates/local certificate configs |
| `certs/login.crt` | Certificates/local certificate configs |
| `docker-compose.yml` | Current orchestration Docker file |
| `frontend/src/assets/videos/nextlife-intro-poster.jpg` | Large image/video media |
| `frontend/src/assets/videos/nextlife-intro-poster.png` | Large image/video media |
| `frontend/src/assets/videos/nextlife-intro.mp4` | Large image/video media |
| `infra/nginx/conf.d/nextcollect.conf` | Institution-specific NGINX configuration |
| `infra/nginx/conf.d/nextdocs.conf` | Institution-specific NGINX configuration |
| `infra/nginx/conf.d/nextform-subdomain.conf` | Institution-specific NGINX configuration |
| `infra/nginx/conf.d/nextlife.conf` | Institution-specific NGINX configuration |
| `infra/nginx/login.conf` | Institution-specific NGINX configuration |
| `infra/nginx/snippets/nextform-redirect.location.conf` | Institution-specific NGINX configuration |
| `nextlife_db_data_backup.tar.gz` | Database data backup |

## NextID focus

- Keycloak and NextID customized theme CSS, Turkish translations and their SVG logo files were retained.
- Authentication guards, token interceptor, callback, Angular application configuration and NextRole service code were retained.
- Keycloak realm export JSON files were withheld pending data and secret redaction; the source scripts were included for human review.
- Upstream documentation contains inconsistent references to the `master` and `harranuniversity` realms. This is a **known verification item**, not a migration resolution.

## Next steps before merge

1. Review source ownership and license boundaries, particularly the original private project and independent Keycloak Core.
2. Conduct credential scanning and inspect all copied configs and scripts; rotate leaked historical secrets in source if found.
3. Separate deployable application code from environment-specific configurations; provide **new sanitized, tested** Docker and realm templates instead of copying legacy backups or exports.
4. Settle the NextID realm/client/redirect standard based on the operational deployment; test SSO, logout, token renewal, role permissions and MFA.
5. Run Angular build/tests, relevant backend tests and security checks. Note that the reviewed snapshot intentionally omits original video/media files and cannot be assumed to build as-is.
6. Merge only after PR review; the parent repository `main` remains unchanged during staging.
