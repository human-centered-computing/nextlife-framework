# NextData

[English](README.md) · [Deutsch](README.de.md) · [Türkçe](README.tr.md) · [العربية](README.ar.md)

> **Localization standard:** English is the canonical, default and fallback language; German, Turkish and Arabic are required selectable translations. Existing additional languages may be retained. See [HCC policy](https://github.com/human-centered-computing/.github/blob/main/POLICIES.md#10-multilingual-and-universal-design).

## Repository and module dependencies

- **Independent product repository:** [NextData](https://github.com/human-centered-computing/nextdata)
- [Framework repository catalog](../README.md)

**Related modules and repositories (design references; not proof of runtime integration):**

- [NextIntegration](https://github.com/human-centered-computing/nextintegration) · [Framework specification](../NextIntegration/README.md)
- [NextRole](https://github.com/human-centered-computing/nextrole) · [Framework specification](../NextRole/README.md)
- [NextAudit](https://github.com/human-centered-computing/nextaudit) · [Framework specification](../NextAudit/README.md)

## Purpose

NextData is the NextLife application workspace for data access, structured data integration, metadata, and governance.

## Design and acceptance criteria (proposed)

Define data ownership, schemas, quality checks, provenance, and permission-aware exchange. Minimize sensitive data and document retention.

## Architecture

Application-specific configuration, interfaces, and integrations belong here. Shared open-source Core components should remain independently versioned and be referenced through the central [Core catalog](../Core/README.md), rather than copied into this module.

## Existing work

The personal NextLife repository contains an [existing NextData app workspace](https://github.com/muratdelen/NextLife/tree/main/apps/NextData). It is a reference for later assessment and migration; **its source code and configuration have not been copied here**. Review dependencies, licenses, privacy, and secrets before any migration.

**Status:** Documentation scaffold only; this repository does not yet contain the migrated application implementation.
