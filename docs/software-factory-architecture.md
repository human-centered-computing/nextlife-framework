# Software factory architecture decision

Status: proposed implementation baseline approved for documentation; no running factory or security enforcement is claimed.

- Human-Centered Computing is the open-source umbrella; NextDeveloper is the independent factory; each resulting application keeps its own repository, licensing, tests, versioning and runtime.
- Phase 1 uses GitHub Projects/Issues (project work), repositories/PRs (code), Actions and local executable build/test scripts (delivery). Phase 2 integrates independent NextProject, NextCode, NextAI, NextContribution and NextAudit services through stable contracts. NextResult measures actual human benefit.
- Human, AI and hybrid actors use role/task contracts. The factory core allocates tasks, records evidence, and enforces separate author/reviewer identities and human release decisions. Each AI provider has an adapter and capability profile. No model is mandatory.
- Separate native Java/Spring Boot development and open-source upstream adaptation. Preserve upstream licenses/history; use adapters/extensions and product-specific presentation. Verify upgrades with contract and regression tests.
- A local continuity pilot must include Git/LFS, authorized project/review exports, independent CI, dependencies and artifacts, local model capability where appropriate, encrypted backups and tested restoration; reconcile conflicts under human control. Compare Forgejo and GitLab before selecting a local backend.
- Keep credentials, private configuration, sensitive evidence and active vulnerabilities outside public material. No untrusted agent may change its own permissions, checks or release approval.
- Start with modular boundaries rather than premature distributed services; use Temporal as a workflow-engine candidate subject to a pilot. Two pilots (native and adaptation) must pass independent verification, including provider switching and offline operation, before production claims.

Related specifications: [NextDeveloper](../NextDeveloper/README.md), [NextCode](../NextCode/README.md), [NextProject](../NextProject/README.md), [NextAI](../NextAI/README.md), [NextContribution](../NextContribution/README.md), [NextAudit](../NextAudit/README.md), [NextResult](../NextResult/README.md).
