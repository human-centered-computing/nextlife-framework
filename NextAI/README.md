# NextAI

[English](README.md) · [Deutsch](README.de.md) · [Türkçe](README.tr.md) · [العربية](README.ar.md)

> **Localization standard:** English is the canonical and fallback language; German, Turkish and Arabic are selectable translations. See [HCC policy](https://github.com/human-centered-computing/.github/blob/main/POLICIES.md#10-multilingual-and-universal-design).

## Repository and module dependencies

- **Independent product repository:** [NextAI](https://github.com/human-centered-computing/nextai)
- [Framework repository catalog](../README.md)

**Related modules and repositories (design references; not proof of runtime integration):**

- [NextID](https://github.com/human-centered-computing/nextid) · [Framework specification](../NextID/README.md)
- [NextRole](https://github.com/human-centered-computing/nextrole) · [Framework specification](../NextRole/README.md)
- [NextAudit](https://github.com/human-centered-computing/nextaudit) · [Framework specification](../NextAudit/README.md)
- [NextDeveloper](https://github.com/human-centered-computing/nextdeveloper) · [Framework specification](../NextDeveloper/README.md)

## Purpose

NextAI is the NextLife application workspace for responsible AI services, model access, prompts, and human-in-the-loop workflows.

## Architecture

Application-specific configuration, interfaces, and integrations belong here. Shared open-source Core components should remain independently versioned and be referenced through the central [Core catalog](../Core/README.md), rather than copied into this module.

## Existing work

The personal NextLife repository contains an [existing NextAI app workspace](https://github.com/muratdelen/NextLife/tree/main/apps/NextAI). It is a reference for later assessment and migration; **its source code and configuration have not been copied here**. Review dependencies, licenses, privacy, and secrets before any migration.

**Status:** Documentation scaffold only; this repository does not yet contain the migrated application implementation.

## NextDeveloper integration

NextDeveloper initially owns its provider-neutral execution contract and provider-specific adapters. NextAI is the future shared AI integration service; avoid duplicating provider contracts or coupling the factory to Codex or another model. Enforce capability, data classification, cost and access policies outside prompts.
