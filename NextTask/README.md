# NextTask

[English](README.md) · [Deutsch](README.de.md) · [Türkçe](README.tr.md) · [العربية](README.ar.md)

> **Localization standard:** English is the canonical and fallback language; German, Turkish and Arabic are selectable translations. See [HCC policy](https://github.com/human-centered-computing/.github/blob/main/POLICIES.md#10-multilingual-and-universal-design).

## Repository and module dependencies

- **Independent product repository:** [NextTask](https://github.com/human-centered-computing/nexttask)
- [Framework repository catalog](../README.md)

**Related modules and repositories (design references; not proof of runtime integration):**

- [NextID](https://github.com/human-centered-computing/nextid) · [Framework specification](../NextID/README.md)
- [NextRole](https://github.com/human-centered-computing/nextrole) · [Framework specification](../NextRole/README.md)
- [NextVoice](https://github.com/human-centered-computing/nextvoice) · [Framework specification](../NextVoice/README.md)
- [NextProject](https://github.com/human-centered-computing/nextproject) · [Framework specification](../NextProject/README.md)

## Purpose

NextTask is the NextLife application workspace for task assignment, status tracking, deadlines, and team coordination.

## Feedback integration and division of responsibility

Every incoming feedback is assessed for **(1) response**, **(2) operational task**, and **(3) institutional transformation project**. NextTask manages **only the operational task track**, where an actionable assignment is warranted. Each task links to its originating feedback record, responsible unit, deadline, updates and completion evidence. When no task is required, record the reason in the originating feedback assessment instead of opening a dummy task.

A recurring or structural issue may need both an immediate NextTask action and a longer-term project in [NextProject](../NextProject/README.md). A NextProject project may also create linked implementation tasks here. Completing a task does not automatically close the feedback or prove lasting institutional improvement. The feedback intake and automatic integrations remain proposals, not deployed functionality in this repository.

## Architecture

Application-specific configuration, interfaces, and integrations belong here. Shared open-source Core components should remain independently versioned and be referenced through the central [Core catalog](../Core/README.md), rather than copied into this module.

## Existing work

The personal NextLife repository contains an [existing NextTask app workspace](https://github.com/muratdelen/NextLife/tree/main/apps/NextTask). It is a reference for later assessment and migration; **its source code and configuration have not been copied here**. Review dependencies, licenses, privacy, and secrets before any migration.

**Status:** Documentation scaffold only; this repository does not yet contain the migrated application implementation.
