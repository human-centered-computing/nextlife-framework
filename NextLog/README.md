# NextLog

[English](README.md) · [Deutsch](README.de.md) · [Türkçe](README.tr.md) · [العربية](README.ar.md)

> **Localization standard:** English is the canonical, default and fallback language; German, Turkish and Arabic are required selectable translations. Existing additional languages may be retained. See [HCC policy](https://github.com/human-centered-computing/.github/blob/main/POLICIES.md#10-multilingual-and-universal-design).

## Purpose

NextLog is the NextLife application workspace for application logs, operational telemetry, error investigation, and security event collection.

## Design and acceptance criteria (proposed)

Define structured events, sensitive-data redaction, retention and least-privilege access. Distinguish operational logs from independent audit evidence.

## Architecture

Application-specific configuration, interfaces, and integrations belong here. Shared open-source Core components should remain independently versioned and be referenced through the central [Core catalog](../Core/README.md), rather than copied into this module.

## Local implementation and packaging

This workspace now includes an independent Compose project. The interface is built from `../NextLife/frontend` with a module-specific runtime configuration supplied by private NextConfig. Each deployment has its own network and lifecycle. NextID is reached by URL rather than a cross-module Compose dependency.

NextLog builds the user-owned private logging product in `backend/`, migrated from source revision f8b19a813c419a636af01ccd95b5c187473301f2 with source ownership and provenance retained. It is not a third-party open-source Core.

Harran configuration is maintained only in [NextConfig](https://github.com/human-centered-computing/nextconfig/tree/main/harran.edu.tr). Use its `scripts/module.sh` launcher. See `../migration-provenance.json` for source provenance. Local SSO/API checks passed on 30 November 2026; no production cutover is claimed. Other language READMEs still describe the earlier scaffold and need alignment.
