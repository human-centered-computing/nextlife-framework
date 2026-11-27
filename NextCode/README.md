# NextCode

[English](README.md) · [Türkçe](README.tr.md) · [Deutsch](README.de.md) · [العربية](README.ar.md)

NextCode is the proposed provider-independent source-code and version-management component of NextLife. GitHub is the first operational backend; local infrastructure is a continuity and future integration option, not an optional publication-only destination.

## Scope

- Independent product repositories, Git history, branches, tags, pull requests, review evidence and release metadata.
- Initially use GitHub Repositories and Pull Requests under Human-Centered Computing. Retain project visibility and access controls; only approved releases become public.
- Define stable repository/revision IDs, adapter contracts and contribution events for NextDeveloper and NextContribution.
- Evaluate Forgejo or self-managed GitLab for authorized local operation; neither is selected as a mandatory backend. Keep GitHub integrated when NextCode's local services are ready.
- Securely mirror Git history and LFS; separately export issues, reviews, project metadata and attachments. Test recovery, independent CI and dependency caches, and reconcile divergent updates with explicit conflict resolution rather than blind overwrite.

## Delivery stages

1. GitHub-first workflows and provider-neutral contracts.
2. Local backup and restore pilot; offline build/test and controlled resynchronization.
3. Develop independent NextCode services and integrate GitHub and the validated local backend.

**Status:** Documentation and planning only; no NextCode service or local forge installation is claimed. See [factory architecture](../docs/software-factory-architecture.md).
