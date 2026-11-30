# NextDeveloper

[English](README.md) · [Deutsch](README.de.md) · [Türkçe](README.tr.md) · [العربية](README.ar.md)

> **Localization standard:** English is the canonical and fallback language; German, Turkish and Arabic are selectable translations. See [HCC policy](https://github.com/human-centered-computing/.github/blob/main/POLICIES.md#10-multilingual-and-universal-design).

## Repository and module dependencies

- **Independent product repository:** [NextDeveloper](https://github.com/human-centered-computing/nextdeveloper)
- [Framework repository catalog](../README.md)

**Related modules and repositories (design references; not proof of runtime integration):**

- [NextCode](https://github.com/human-centered-computing/nextcode) · [Framework specification](../NextCode/README.md)
- [NextAI](https://github.com/human-centered-computing/nextai) · [Framework specification](../NextAI/README.md)
- [NextProject](https://github.com/human-centered-computing/nextproject) · [Framework specification](../NextProject/README.md)
- [NextContribution](https://github.com/human-centered-computing/nextcontribution) · [Framework specification](../NextContribution/README.md)
- [NextAudit](https://github.com/human-centered-computing/nextaudit) · [Framework specification](../NextAudit/README.md)
- [NextResult](https://github.com/human-centered-computing/nextresult) · [Framework specification](../NextResult/README.md)
- [NextRoadmap](https://github.com/human-centered-computing/nextroadmap)

## Purpose

NextDeveloper is the planned independent, open-source human-centered software factory of Human-Centered Computing. It coordinates human, AI and hybrid development, rather than owning the source repositories of the products it builds. This NextLife workspace defines its relationship to the wider framework.

## Architecture

Application-specific configuration, interfaces, and integrations belong here. Shared open-source Core components should remain independently versioned and be referenced through the central [Core catalog](../Core/README.md), rather than copied into this module.

## Factory scope

- Java/Spring Boot modular core and provider-neutral task, actor, role and evidence contracts; durable workflows (Temporal candidate), isolated execution and explicit human approval.
- Separate provider adapters (Codex, other commercial or local models) with capability, privacy, cost and security policies. NextAI remains the planned shared service integration.
- Two production tracks: native development and upstream-preserving open-source adaptation. Independent design, testing, security and review; authors cannot approve their own work.
- Initially use GitHub Projects/Issues for project coordination and repositories/PRs/Actions for source and delivery. Retain provider-neutral interfaces for NextProject, NextCode and local recovery; never make produced applications dependent on the factory at runtime.
- Capture verified human contribution evidence for NextContribution and independent audit records for NextAudit; evaluate actual benefit through NextResult. Do not equate commits or AI use with human value.

The factory's own implementation is intended to reside in the separate organization repository `human-centered-computing/nextdeveloper`. Product repositories remain independent. See [development architecture](../docs/software-factory-architecture.md).

## Existing work

The personal NextLife repository contains an [existing NextDeveloper app workspace](https://github.com/muratdelen/NextLife/tree/main/apps/NextDeveloper). It is a reference for later assessment and migration; **its source code and configuration have not been copied here**. Review dependencies, licenses, privacy, and secrets before any migration.

**Status:** Documentation scaffold only; this repository does not yet contain the migrated application implementation.
