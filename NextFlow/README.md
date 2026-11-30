# NextFlow

[English](README.md) · [Deutsch](README.de.md) · [Türkçe](README.tr.md) · [العربية](README.ar.md)

> **Localization standard:** English is the canonical, default and fallback language; German, Turkish and Arabic are required selectable translations. Existing additional languages may be retained. See [HCC policy](https://github.com/human-centered-computing/.github/blob/main/POLICIES.md#10-multilingual-and-universal-design).

## Repository and module dependencies

- **Independent product repository:** [NextFlow](https://github.com/human-centered-computing/nextflow)
- [Framework repository catalog](../README.md)

**Related modules and repositories (design references; not proof of runtime integration):**

- [NextApproval](https://github.com/human-centered-computing/nextapproval) · [Framework specification](../NextApproval/README.md)
- [NextTask](https://github.com/human-centered-computing/nexttask) · [Framework specification](../NextTask/README.md)
- [NextIntegration](https://github.com/human-centered-computing/nextintegration) · [Framework specification](../NextIntegration/README.md)

## Purpose

NextFlow is the NextLife application workspace for configurable business processes, orchestration, and workflow execution.

## Design and acceptance criteria (proposed)

Specify workflow triggers, state transitions, error recovery, human decision points and audit events. Keep workflow definitions separate from task and approval authority.

## Architecture

Application-specific configuration, interfaces, and integrations belong here. Shared open-source Core components should remain independently versioned and be referenced through the central [Core catalog](../Core/README.md), rather than copied into this module.

## Existing work

The personal NextLife repository contains an [existing NextFlow app workspace](https://github.com/muratdelen/NextLife/tree/main/apps/NextFlow). It is a reference for later assessment and migration; **its source code and configuration have not been copied here**. Review dependencies, licenses, privacy, and secrets before any migration.

**Status:** Documentation scaffold only; this repository does not yet contain the migrated application implementation.
