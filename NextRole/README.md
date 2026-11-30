# NextRole

[English](README.md) · [Deutsch](README.de.md) · [Türkçe](README.tr.md) · [العربية](README.ar.md)

> **Localization standard:** English is the canonical, default and fallback language; German, Turkish and Arabic are required selectable translations. Existing additional languages may be retained. See [HCC policy](https://github.com/human-centered-computing/.github/blob/main/POLICIES.md#10-multilingual-and-universal-design).

## Repository and module dependencies

- **Independent product repository:** Not yet created
- [Framework repository catalog](../README.md)

**Related modules and repositories (design references; not proof of runtime integration):**

- [NextID](https://github.com/human-centered-computing/nextid) · [Framework specification](../NextID/README.md)
- **NextApproval** — Not yet created · [Framework specification](../NextApproval/README.md)
- **NextAudit** — Not yet created · [Framework specification](../NextAudit/README.md)
- [NextPerson](https://github.com/human-centered-computing/next-person) · [Framework specification](../NextPerson/README.md)

## Purpose

NextRole is the NextLife application workspace for role definitions, role assignment, and role-based access control.

## Design and acceptance criteria (proposed)

Define role scope, assignment approval, least privilege, revocation and separation of duties. Role grants must be auditable.

## Architecture

Application-specific configuration, interfaces, and integrations belong here. Shared open-source Core components should remain independently versioned and be referenced through the central [Core catalog](../Core/README.md), rather than copied into this module.

## Existing work

The personal NextLife repository contains an [existing NextRole app workspace](https://github.com/muratdelen/NextLife/tree/main/apps/NextRole). It is a reference for later assessment and migration; **its source code and configuration have not been copied here**. Review dependencies, licenses, privacy, and secrets before any migration.

**Status:** Documentation scaffold only; this repository does not yet contain the migrated application implementation.
