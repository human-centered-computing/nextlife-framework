# NextAudit

[English](README.md) · [Deutsch](README.de.md) · [Türkçe](README.tr.md) · [العربية](README.ar.md)

> **Localization standard:** English is the canonical and fallback language; German, Turkish and Arabic are selectable translations. See [HCC policy](https://github.com/human-centered-computing/.github/blob/main/POLICIES.md#10-multilingual-and-universal-design).

## Repository and module dependencies

- **Independent product repository:** Not yet created
- [Framework repository catalog](../README.md)

**Related modules and repositories (design references; not proof of runtime integration):**

- **NextContribution** — Not yet created · [Framework specification](../NextContribution/README.md)
- **NextResult** — Not yet created · [Framework specification](../NextResult/README.md)
- **NextLog** — Not yet created · [Framework specification](../NextLog/README.md)
- [NextID](https://github.com/human-centered-computing/nextid) · [Framework specification](../NextID/README.md)
- **NextRole** — Not yet created · [Framework specification](../NextRole/README.md)

## Purpose

NextAudit is the NextLife application workspace for tamper-evident activity auditing, accountability, and review trails.

## Architecture

Application-specific configuration, interfaces, and integrations belong here. Shared open-source Core components should remain independently versioned and be referenced through the central [Core catalog](../Core/README.md), rather than copied into this module.

## Existing work

The personal NextLife repository contains an [existing NextAudit app workspace](https://github.com/muratdelen/NextLife/tree/main/apps/NextAudit). It is a reference for later assessment and migration; **its source code and configuration have not been copied here**. Review dependencies, licenses, privacy, and secrets before any migration.

**Status:** Documentation scaffold only; this repository does not yet contain the migrated application implementation.

## NextDeveloper integration

Collect independent review and test evidence for the exact source revision, task scope, actor, approval and release decision. The producing actor cannot alter its own review results or approve its own work; retain privacy-aware audit trails. Integration is planned, not deployed.
