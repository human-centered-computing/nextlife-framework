# NextCode

**Local-first source code collaboration and project hosting for NextLife.**

[English](README.md) | [Türkçe](README.tr.md)

NextCode is the proposed NextLife workspace for managing development projects on institution-controlled infrastructure. Its first candidate code-hosting backend is a **self-hosted GitLab instance**; GitHub can remain an optional destination for publicly released repositories.

## Goals

- Host unpublished, internal, and collaboration projects under controlled access.
- Support repositories, merge requests, issue tracking, code review, and CI/CD through GitLab.
- Manage authentication and group/project-level permissions, potentially integrating with NextID using supported standards.
- Permit deliberate, reviewed publication or mirroring to GitHub when rights and security checks are complete.
- Provide source events and evidence to NextContribution while keeping confidential code and records private.

## Proposed building blocks

1. **GitLab self-managed:** Version control, repository permissions, merge requests, and runners.
2. **Identity and authorization:** Account provisioning, MFA where appropriate, organizational roles, and auditability.
3. **Storage and backups:** Durable repositories, encrypted backups, and a restore procedure.
4. **Secure connectivity:** HTTPS, private network access where needed, and secret management.
5. **Integration:** GitLab webhooks/API for NextContribution; controlled GitHub synchronization only when approved.

## Boundaries

NextCode is a NextLife **project component**, not an installed GitLab server today. Infrastructure sizing, license/edition choices, network architecture, data protection, institutional authority, and publication policy must be reviewed before deployment.

GitHub is a separate hosted platform; the proposed local service uses self-managed GitLab rather than assuming public GitHub can simply be installed on a local machine.

## Development stages

1. Prepare deployment requirements and governance for a small pilot.
2. Deploy and secure a GitLab test instance on approved infrastructure.
3. Test access control, backups, restore, merge requests, and CI/CD.
4. Integrate NextContribution event collection with minimal permissions.
5. Add a controlled open-source publication workflow to GitHub.

**Status:** Documentation and planning only. No local GitLab installation or production service is claimed.
