# NextDocs

[English](README.md) · [Deutsch](README.de.md) · [Türkçe](README.tr.md) · [العربية](README.ar.md)

> **Localization standard:** English is the canonical, default and fallback language; German, Turkish and Arabic are required selectable translations. Existing additional languages may be retained. See [HCC policy](https://github.com/human-centered-computing/.github/blob/main/POLICIES.md#10-multilingual-and-universal-design).

## Repository and module dependencies

- **Independent product repository:** [NextDocs](https://github.com/human-centered-computing/nextdocs)
- [Framework repository catalog](../README.md)

**Related modules and repositories (design references; not proof of runtime integration):**

- [NextStorage](https://github.com/human-centered-computing/nextstorage) · [Framework specification](../NextStorage/README.md)
- [NextSearch](https://github.com/human-centered-computing/nextsearch) · [Framework specification](../NextSearch/README.md)
- [NextApproval](https://github.com/human-centered-computing/nextapproval) · [Framework specification](../NextApproval/README.md)
- [NextArchive](https://github.com/human-centered-computing/nextarchive) · [Framework specification](../NextArchive/README.md)

## Purpose

NextDocs is the NextLife application workspace for document creation, collaboration, versioning, and document workflows.

## Design and acceptance criteria (proposed)

Support document collaboration, revision history and access boundaries. Keep approval decisions and publication authorization explicit.

## Architecture

Application-specific configuration, interfaces, and integrations belong here. Shared open-source Core components should remain independently versioned and be referenced through the central [Core catalog](../Core/README.md), rather than copied into this module.

## Existing work

The personal NextLife repository contains an [existing NextDocs app workspace](https://github.com/muratdelen/NextLife/tree/main/apps/NextDocs). It is a reference for later assessment and migration; **its source code and configuration have not been copied here**. Review dependencies, licenses, privacy, and secrets before any migration.

**Status:** Documentation scaffold only; this repository does not yet contain the migrated application implementation.
