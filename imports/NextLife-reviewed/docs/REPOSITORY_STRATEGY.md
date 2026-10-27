# Repository Strategy

NextLife uses a two-repository model.

## Public Repository

```text
muratdelen/NextLife
```

Visibility: public

Purpose:

- open-source application integration;
- Docker Compose orchestration;
- NextID integration standards;
- public deployment documentation;
- shared NextLife themes and templates;
- example configuration files;
- open-source license and notice tracking.

This repository is the public infrastructure and integration layer. It should stay usable by other developers without exposing proprietary NextLife product code.

## Private Repository

```text
muratdelen/NextLife
```

Visibility: private

Purpose:

- proprietary NextLife application code;
- private business logic;
- institution-specific features;
- custom workflows;
- custom data models;
- private UI and backend services;
- confidential integration rules;
- production deployment overlays.

## Boundary Rule

Public `NextLife` answers this question:

```text
How do we run and integrate the open-source foundation of NextLife?
```

Private `NextLife` answers this question:

```text
What is the actual proprietary NextLife product and institution-specific software?
```

## What Belongs in NextLife

Allowed:

- Docker Compose files;
- public module documentation;
- public NextID realm and client standards;
- open-source integration notes;
- theme prototypes;
- sample environment files;
- non-secret configuration examples;
- public Codex instructions for open-source integration work.

Not allowed:

- real passwords;
- real tokens;
- customer data;
- private user data;
- institution-specific confidential process definitions;
- proprietary NextLife source code;
- private commercial business logic.

## What Belongs in NextLife

Allowed:

- closed-source NextLife frontend;
- closed-source backend services;
- NextRole custom implementation;
- NextOrg custom implementation;
- NextPerson custom implementation;
- NextAudit custom implementation;
- NextReport custom implementation;
- NextIntegration custom implementation;
- institution-specific screens;
- institution-specific workflows;
- production overlays and deployment rules.

## NextID Rule

Both repositories must use the same realm standard:

```text
master
```

The public repository defines the standard. The private repository consumes and extends it.

## Development Flow

1. Add or update open-source integration in `NextLife`.
2. Document the NextID client, roles, redirect URIs and Docker profile.
3. Keep secrets out of the public repository.
4. Use the private `NextLife` repository for product-specific logic.
5. The private product may depend on public Core services through Docker network, OIDC, APIs or deployment overlays.

## Codex Rule

When Codex works on `NextLife`, it must not add private business logic. It should only add public integration, documentation, Docker, theme and NextID standardization work.

When Codex works on `NextLife`, it may implement proprietary product features, but should still follow the `master` realm standard.
