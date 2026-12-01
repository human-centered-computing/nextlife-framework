# NextPerson

[English](README.md) · [Deutsch](README.de.md) · [Türkçe](README.tr.md) · [العربية](README.ar.md)

> **Localization standard:** English is the canonical, default and fallback language; German, Turkish and Arabic are required selectable translations. Existing additional languages may be retained. See [HCC policy](https://github.com/human-centered-computing/.github/blob/main/POLICIES.md#10-multilingual-and-universal-design).

## Repository and module dependencies

- **Independent product repository:** [NextPerson](https://github.com/human-centered-computing/next-person)
- [Framework repository catalog](../README.md)

**Related modules and repositories (design references; not proof of runtime integration):**

- [NextID](https://github.com/human-centered-computing/nextid) · [Framework specification](../NextID/README.md)
- [NextRole](https://github.com/human-centered-computing/nextrole) · [Framework specification](../NextRole/README.md)
- [NextIntegration](https://github.com/human-centered-computing/nextintegration) · [Framework specification](../NextIntegration/README.md)
- [NextOrg](https://github.com/human-centered-computing/nextorg) · [Framework specification](../NextOrg/README.md)
- [NextLog](https://github.com/human-centered-computing/nextlog) · [Framework specification](../NextLog/README.md)
- [NextConfig](https://github.com/human-centered-computing/nextconfig)

## Purpose

**NextPerson is the independent NextLife module where all information relating to a person is brought together.** It is the unified, person-centered access and information hub across authorized institutions, services and modules, not merely a basic profile or directory.

## Information scope (design)

- All person-related information discoverable through authorized sources: basic profile and relationships, institutional memberships, education, employment, tasks, projects, contributions, documents, feedback and service history, and other relevant domain records. The list is extensible; no category is collected or disclosed by default.
- The person can access their own available information through one place after NextID authentication and appropriate authorization; delegated or institutional access is limited to the approved purpose and fields.
- NextPerson assembles a unified view, resolving distributed records against verified person references. Where scheduled collection or storage is needed, use approved source interfaces (including NextIntegration/NextCollect as appropriate); preserve source ownership, provenance, freshness and correction paths. Store only justified information; credentials stay with NextID, and domain records remain authoritative in their source systems.
- Support both shared multi-institution NextID and institution-owned NextID deployments; use verified issuer/tenant-scoped identifiers and mappings, not a presumed global identifier or name/email matching. Prevent cross-institution disclosure.

## Identity and service integration (proposed)

- **NextID:** authenticates accounts and manages credentials and sessions. NextPerson manages person records independently of the account lifecycle; a person may exist without a NextID account. Link records to verified NextID subject identifiers through an explicit mapping, not by guessing from names or email addresses.
- **NextIntegration:** supports authorized, versioned connections to source systems. NextPerson combines only the data necessary for a declared purpose and records its source, last update and verification status.
- **NextRole / NextOrg:** remain responsible for authorization policy and institutional membership/structure respectively. A unified view of a person must not itself grant access or assign roles.
- **Data ownership:** keep each authoritative record in its source system where practical. Prefer permission-checked retrieval; copy or cache only justified attributes with documented lawful basis, freshness, retention and correction rules. Do not silently merge ambiguous person records. Restrict visibility by purpose and role, audit access and corrections, and enable authorized people to contest inaccurate information.

## Design and acceptance criteria (proposed)

Define data minimization, consent or lawful basis, profile visibility, correction and separation from authentication credentials.

## Architecture

Application-specific configuration, interfaces, and integrations belong here. Shared open-source Core components should remain independently versioned and be referenced through the central [Core catalog](../Core/README.md), rather than copied into this module.

## Existing work

The personal NextLife repository contains an [existing NextPerson app workspace](https://github.com/muratdelen/NextLife/tree/main/apps/NextPerson). It is a reference for later assessment and migration; **its source code and configuration have not been copied here**. Review dependencies, licenses, privacy, and secrets before any migration.

**Status:** Documentation scaffold only; this repository does not yet contain the migrated application implementation.
