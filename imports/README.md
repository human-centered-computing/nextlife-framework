# NextLife Source Migration (Review Stage)

This folder stages a **non-destructive migration review** from the private `muratdelen/NextLife` repository into `human-centered-computing/nextlife-framework`.

**Snapshot source:** [muratdelen/NextLife](https://github.com/muratdelen/NextLife) at commit [`884756ca5b61405cc3cf6502bcc132b501276823`](https://github.com/muratdelen/NextLife/commit/884756ca5b61405cc3cf6502bcc132b501276823).

## Two distinct source access modes

- [`NextLife-original/`](NextLife-original): a **private Git submodule**, pinned to the complete original repository snapshot. **No files are physically copied from that source tree into this Git repository by this link.** Use `git submodule update --init --recursive` with upstream credentials to materialize the full exact source, including any legacy backup files retained in that upstream repository.
- [`NextLife-reviewed/`](NextLife-reviewed/MIGRATION-NOTES.md): 204 source files copied **physically** from the original into this review branch, screened to omit database backups, old deployment overlays, certificates, realm exports, raw environment templates and large binary media. This snapshot contains 204 of 236 tracked source files with verified byte-identical blob hashes; 32 sensitive, deployment-specific or media files are excluded. See [copy manifest](NextLife-reviewed/COPY_MANIFEST.md).

## Why stage in a branch rather than silently merge?

The upstream private repository includes a database backup archive, Keycloak realm exports, infrastructure-specific files, and historical Docker configurations. These may contain secrets or personal/institutional information. Even though the destination currently is private, a future public release must **never accidentally expose these materials**. The original has no top-level LICENSE file; do not assume it can be republished under the parent's AGPL-3.0 license. Review attribution, ownership, third-party licenses and code security before merging or publication.

## Key NextID migration observations

The source includes custom Keycloak `themes/nextid` with login/account/admin branding, `NextID/realm-config` setup scripts and exports, and Angular client auth/SSO integration. The large Keycloak source remains a distinct `Core/NextID-Core` submodule. The source documentation inconsistently references `master` versus `harranuniversity` as the realm; standardize this after reviewing actual running configuration, and never migrate confidential realm exports without redaction.

**Operational status:** No server was deployed, no build/test passed, no production credentials changed. This is a source-preservation and inspection step pending manual review.
