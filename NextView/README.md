# NextView

[English](README.md) · [Deutsch](README.de.md) · [Türkçe](README.tr.md) · [العربية](README.ar.md)

> **Localization standard:** English is the canonical, default and fallback language; German, Turkish and Arabic are required selectable translations. Existing additional languages may be retained. See [HCC policy](https://github.com/human-centered-computing/.github/blob/main/POLICIES.md#10-multilingual-and-universal-design).

## Repository and module dependencies

- **Independent product repository:** [NextView](https://github.com/human-centered-computing/nextview)
- [Framework repository catalog](../README.md)

**Related modules and repositories (design references; not proof of runtime integration):**

- [NextRole](https://github.com/human-centered-computing/nextrole) · [Framework specification](../NextRole/README.md)
- [NextData](https://github.com/human-centered-computing/nextdata) · [Framework specification](../NextData/README.md)
- [NextReport](https://github.com/human-centered-computing/nextreport) · [Framework specification](../NextReport/README.md)
- [NextResult](https://github.com/human-centered-computing/nextresult) · [Framework specification](../NextResult/README.md)

## Purpose

NextView is the NextLife application workspace for reusable user interface views, dashboards, and information presentation.

## Design and acceptance criteria (proposed)

Specify accessible, responsive, localized interface components, keyboard navigation and permission-aware rendering. Interface visibility must not replace backend authorization.

## Architecture

Application-specific configuration, interfaces, and integrations belong here. Shared open-source Core components should remain independently versioned and be referenced through the central [Core catalog](../Core/README.md), rather than copied into this module.

## Existing work

The personal NextLife repository contains an [existing NextView app workspace](https://github.com/muratdelen/NextLife/tree/main/apps/NextView). It is a reference for later assessment and migration; **its source code and configuration have not been copied here**. Review dependencies, licenses, privacy, and secrets before any migration.

**Status:** Documentation scaffold only; this repository does not yet contain the migrated application implementation.
