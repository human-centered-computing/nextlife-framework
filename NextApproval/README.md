# NextApproval

[English](README.md) · [Deutsch](README.de.md) · [Türkçe](README.tr.md) · [العربية](README.ar.md)

> **Localization standard:** English is the canonical, default and fallback language; German, Turkish and Arabic are required selectable translations. Existing additional languages may be retained. See [HCC policy](https://github.com/human-centered-computing/.github/blob/main/POLICIES.md#10-multilingual-and-universal-design).

## Repository and module dependencies

- **Independent product repository:** [NextApproval](https://github.com/human-centered-computing/nextapproval)
- [Framework repository catalog](../README.md)

**Related modules and repositories (design references; not proof of runtime integration):**

- [NextID](https://github.com/human-centered-computing/nextid) · [Framework specification](../NextID/README.md)
- [NextRole](https://github.com/human-centered-computing/nextrole) · [Framework specification](../NextRole/README.md)
- [NextFlow](https://github.com/human-centered-computing/nextflow) · [Framework specification](../NextFlow/README.md)
- [NextLog](https://github.com/human-centered-computing/nextlog) · [Framework specification](../NextLog/README.md)

## Purpose

NextApproval is the NextLife application workspace for approval requests, decision steps, authorization, and approval history.

## Design and acceptance criteria (proposed)

Keep approval authority, decision rationale, scope and timestamps traceable. Approval does not replace independent verification or human accountability.

## Architecture

Application-specific configuration, interfaces, and integrations belong here. Shared open-source Core components should remain independently versioned and be referenced through the central [Core catalog](../Core/README.md), rather than copied into this module.

## Existing work

The personal NextLife repository contains an [existing NextApproval app workspace](https://github.com/muratdelen/NextLife/tree/main/apps/NextApproval). It is a reference for later assessment and migration; **its source code and configuration have not been copied here**. Review dependencies, licenses, privacy, and secrets before any migration.

**Status:** Documentation scaffold only; this repository does not yet contain the migrated application implementation.
