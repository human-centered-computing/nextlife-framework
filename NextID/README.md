# NextID

[English](README.md) · [Deutsch](README.de.md) · [Türkçe](README.tr.md) · [العربية](README.ar.md)

> **Localization standard:** English is the canonical, default and fallback language; German, Turkish and Arabic are required selectable translations. Existing additional languages may be retained. See [HCC policy](https://github.com/human-centered-computing/.github/blob/main/POLICIES.md#10-multilingual-and-universal-design).

## Repository and module dependencies

- **Independent product repository:** [NextID](https://github.com/human-centered-computing/nextid)
- [Framework repository catalog](../README.md)

**Related modules and repositories (design references; not proof of runtime integration):**

- [NextRole](https://github.com/human-centered-computing/nextrole) · [Framework specification](../NextRole/README.md)
- [NextOrg](https://github.com/human-centered-computing/nextorg) · [Framework specification](../NextOrg/README.md)
- [NextLog](https://github.com/human-centered-computing/nextlog) · [Framework specification](../NextLog/README.md)
- [NextPerson](https://github.com/human-centered-computing/next-person) · [Framework specification](../NextPerson/README.md)
- [NextConfig](https://github.com/human-centered-computing/nextconfig)

## Purpose

NextID is the NextLife application workspace for central identity, authentication, single sign-on, and account lifecycle.

## NextPerson integration (proposed)

[NextPerson](../NextPerson/README.md) remains an independent person-information module. NextID authenticates accounts, manages credentials and sessions, and supplies verified identity mappings; it does not become the authoritative repository for all personal, student or personnel information. NextPerson integrates authorized source-system records and may represent people without an account. NextRole governs access policy; NextOrg governs organizational relationships. This is a design boundary, not a deployed integration.

## Design and acceptance criteria (proposed)

Specify authentication, identity lifecycle and federation separately from role authorization. Evaluate existing identity providers before selecting or migrating implementations.

## Architecture

Application-specific configuration, interfaces, and integrations belong here. Shared open-source Core components should remain independently versioned and be referenced through the central [Core catalog](../Core/README.md), rather than copied into this module.

## Existing work

The personal NextLife repository contains an [existing NextID app workspace](https://github.com/muratdelen/NextLife/tree/main/apps/NextID). It is a reference for later assessment and migration; **its source code and configuration have not been copied here**. Review dependencies, licenses, privacy, and secrets before any migration.

**Status:** Documentation scaffold only; this repository does not yet contain the migrated application implementation.

## Independent product

Product implementation is maintained in [NextID](https://github.com/human-centered-computing/nextid), using [NextID-Core](https://github.com/human-centered-computing/nextopensource/tree/main/Core/NextID-Core) from NextOpenSource. This framework directory remains a specification, not a second copy of the application. See [founding product PR](https://github.com/human-centered-computing/nextid/pull/1); build and acceptance are not yet verified.
