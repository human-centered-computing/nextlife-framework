# Core

[English](README.md) | [Türkçe](README.tr.md)

## Purpose

This directory is the **central catalog and integration policy for shared NextLife Core components**, not a second copy of their source code.

Each Core is maintained in an independent version-controlled repository. NextLife modules reference an explicit tested release, tag, or commit and keep their own application configuration outside upstream source. A Core update is adopted only after compatibility, security, and licensing reviews.

## Initial source inventory

Candidate existing Core repositories are available under [muratdelen](https://github.com/muratdelen?tab=repositories), including `NextID-Core`, `NextRole-Core`, `NextLog-Core`, `NextDocs-Core`, and other module-specific cores. These references do not mean code has been copied, transferred, or deployed. Private repositories remain subject to their access permissions.

## Principles

- Preserve original licensing, notices, upstream attribution, and contribution history.
- Pin a known good Core version per consuming application; never auto-deploy an untested latest branch.
- Keep secrets, credentials, institution-specific configuration, and user data out of version control.
- Track the upstream source, local adaptations, chosen version, dependencies, security review, and migration status before enabling a Core.
- Source-code import, repository transfer, packaging, and automated fetching are **separate future tasks**.

**Status:** Documentation only. No Core code or fetching automation has been installed here.
