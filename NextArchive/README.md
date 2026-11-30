# NextArchive

[English](README.md) · [Deutsch](README.de.md) · [Türkçe](README.tr.md) · [العربية](README.ar.md)

> **Localization standard:** English is the canonical, default and fallback language; German, Turkish and Arabic are required selectable translations. Existing additional languages may be retained. See [HCC policy](https://github.com/human-centered-computing/.github/blob/main/POLICIES.md#10-multilingual-and-universal-design).

## Repository and module dependencies

- **Independent product repository:** Not yet created
- [Framework repository catalog](../README.md)

**Related modules and repositories (design references; not proof of runtime integration):**

- **NextDocs** — Not yet created · [Framework specification](../NextDocs/README.md)
- **NextStorage** — Not yet created · [Framework specification](../NextStorage/README.md)
- **NextSearch** — Not yet created · [Framework specification](../NextSearch/README.md)
- **NextAudit** — Not yet created · [Framework specification](../NextAudit/README.md)

## Purpose

NextArchive is the NextLife application workspace for retention, archiving, retrieval, and lifecycle management for records.

## Design and acceptance criteria (proposed)

Define retention schedules, access and deletion rules before preserving records; retain provenance without storing unnecessary personal data.

## Architecture

Application-specific configuration, interfaces, and integrations belong here. Shared open-source Core components should remain independently versioned and be referenced through the central [Core catalog](../Core/README.md), rather than copied into this module.

## Existing work

The personal NextLife repository contains an [existing NextArchive app workspace](https://github.com/muratdelen/NextLife/tree/main/apps/NextArchive). It is a reference for later assessment and migration; **its source code and configuration have not been copied here**. Review dependencies, licenses, privacy, and secrets before any migration.

**Status:** Documentation scaffold only; this repository does not yet contain the migrated application implementation.
