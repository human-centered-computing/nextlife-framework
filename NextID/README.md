# NextID

[English](README.md) | [Türkçe](README.tr.md)

## Purpose

NextID is the NextLife application workspace for central identity, authentication, single sign-on, and account lifecycle.

## Architecture

Application-specific configuration, interfaces, and integrations belong here. Shared open-source Core components should remain independently versioned and be referenced through the central [Core catalog](../Core/README.md), rather than copied into this module.

## Existing work

The personal NextLife repository contains an [existing NextID app workspace](https://github.com/muratdelen/NextLife/tree/main/apps/NextID). It is a reference for later assessment and migration; **its source code and configuration have not been copied here**. Review dependencies, licenses, privacy, and secrets before any migration.

**Status:** Documentation scaffold only; this repository does not yet contain the migrated application implementation.

## Independent product

Product implementation is maintained in [NextID](https://github.com/human-centered-computing/nextid), using [NextID-Core](https://github.com/human-centered-computing/nextopensource/tree/main/Core/NextID-Core) from NextOpenSource. This framework directory remains a specification, not a second copy of the application. See [founding product PR](https://github.com/human-centered-computing/nextid/pull/1); build and acceptance are not yet verified.
