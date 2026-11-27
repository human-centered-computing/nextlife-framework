# Core — NextLife shared components

[English](README.md) · [Deutsch](README.de.md) · [Türkçe](README.tr.md) · [العربية](README.ar.md)

> **Localization standard:** English is the canonical, default and fallback language; German, Turkish and Arabic are required selectable translations. Existing additional languages may be retained. See [HCC policy](https://github.com/human-centered-computing/.github/blob/main/POLICIES.md#10-multilingual-and-universal-design).

## Purpose

This directory is the **version-pinned integration catalog** for reusable NextLife Core components. Core projects remain independently maintained in their original repositories. Three components are now linked as **Git submodules** under `Core/`, enabling an authorized recursive checkout of their source without duplicating or rewriting their histories. A submodule is **not a physical source-code copy in this repository**, a deployment, a tested release, or a license grant.

## Linked components (source revisions pinned on 27 October 2026)

| Path | Source repository | Pinned commit | Scope / limitations |
| --- | --- | --- | --- |
| [`Core/NextID-Core`](./NextID-Core) | [muratdelen/NextID-Core](https://github.com/muratdelen/NextID-Core) | [`8ec0daff8187`](https://github.com/muratdelen/NextID-Core/commit/8ec0daff818713f106ebbd816581fbe6358f2557) | Keycloak-based public upstream fork; Apache-2.0; large (>12k source files); must preserve upstream licenses/attribution; not considered NextLife-native code. |
| [`Core/NextRole-Core`](./NextRole-Core) | [muratdelen/NextRole-Core](https://github.com/muratdelen/NextRole-Core) | [`11fb66ece3e6`](https://github.com/muratdelen/NextRole-Core/commit/11fb66ece3e6b6f5ecc51cab05521f5619d61b56) | README-only early project; source explicitly reports no selected open-source license; do not redistribute as licensed software. |
| [`Core/NextLog-Core`](./NextLog-Core) | [muratdelen/NextLog-Core](https://github.com/muratdelen/NextLog-Core) | [`f8b19a813c41`](https://github.com/muratdelen/NextLog-Core/commit/f8b19a813c419a636af01ccd95b5c187473301f2) | Private Spring Boot logging/audit backend; checkout requires separate upstream access; development compose/config contains demo/default credentials and disabled user-API security flags. Do not deploy or copy secrets without security review. |

These references were selected as *source snapshots*, not approved production versions. New upstream commits **do not update submodules automatically**.

## Checkout

Clone with submodules (Git credentials must permit access to private repositories, especially `NextLog-Core`):

```bash
git clone --recurse-submodules https://github.com/human-centered-computing/nextlife-framework.git
```

For an existing clone:

```bash
git submodule update --init --recursive
git submodule status
```

Normal GitHub browsing may show only the submodule commit link, not its contents. Source files are checked out under `Core/<name>/` only after initializing the submodules.

## Security, licensing and integration boundaries

1. **Do not treat the parent AGPL-3.0 license as automatically relicensing these independent upstream components.** Preserve actual upstream licenses, notices, rights and authorship. In particular, NextID includes Apache-2.0 Keycloak material and NextRole does **not** have an open-source license selected.
2. **No automatic execution or deployment.** The NextLog source includes development-only database/API-key defaults and permissive security switches. Use managed secrets, approved identity settings, least privilege, network restrictions and a review before any external-facing pilot.
3. Keep environment-specific data, realm exports, credentials, sensitive logs and generated artifacts outside version control.
4. Before any application integration, review security, supply chain, dependency licenses, interfaces, tests, source revision, and compatibility. Record application version pins and ownership.
5. Private submodules are inaccessible to users without the corresponding private-repository authorization; publishing the parent repository must not be taken to publish or license them.
6. Other `Next*-Core` repositories are currently candidate upstream sources and **have not been linked or copied**.

## Status

**Three Git submodule references integrated; zero full source trees vendored into this repository.** No CI configuration, production service, integration testing or Keycloak/NextLog deployment was performed by this change. This catalog supersedes the earlier documentation-only status.

[NextLife main README](../README.md)
