# NextSearch

[English](README.md) · [Deutsch](README.de.md) · [Türkçe](README.tr.md) · [العربية](README.ar.md)

> **Localization standard:** English is the canonical, default and fallback language; German, Turkish and Arabic are required selectable translations. Existing additional languages may be retained. See [HCC policy](https://github.com/human-centered-computing/.github/blob/main/POLICIES.md#10-multilingual-and-universal-design).

## Repository and module dependencies

- **Independent product repository:** [NextSearch](https://github.com/human-centered-computing/nextsearch)
- [Framework repository catalog](../README.md)

**Related modules and repositories (design references; not proof of runtime integration):**

- [NextDocs](https://github.com/human-centered-computing/nextdocs) · [Framework specification](../NextDocs/README.md)
- [NextStorage](https://github.com/human-centered-computing/nextstorage) · [Framework specification](../NextStorage/README.md)
- [NextData](https://github.com/human-centered-computing/nextdata) · [Framework specification](../NextData/README.md)
- [NextRole](https://github.com/human-centered-computing/nextrole) · [Framework specification](../NextRole/README.md)

## Purpose

NextSearch is the NextLife application workspace for cross-module search, indexing, discovery, and permission-aware results.

## Design and acceptance criteria (proposed)

Specify index sources, freshness, authorization checks, language-aware search and the exclusion of restricted content from unauthorized results.

## Architecture

Application-specific configuration, interfaces, and integrations belong here. Shared open-source Core components should remain independently versioned and be referenced through the central [Core catalog](../Core/README.md), rather than copied into this module.

## Existing work

The personal NextLife repository contains an [existing NextSearch app workspace](https://github.com/muratdelen/NextLife/tree/main/apps/NextSearch). It is a reference for later assessment and migration; **its source code and configuration have not been copied here**. Review dependencies, licenses, privacy, and secrets before any migration.

**Status:** Documentation scaffold only; this repository does not yet contain the migrated application implementation.
