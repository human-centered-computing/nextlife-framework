# NextID SSO Standard

This document defines the public NextLife standard for integrating open-source applications with NextID.

## Realm

All NextLife integrations must use this realm:

```text
master
```

NextLife application users, clients, groups and roles are created under the `master` realm.

## Local URLs

```text
Admin console:
http://localhost:8080/admin/master/console/#/master

Public issuer URL:
http://localhost:8080/realms/master

Internal Docker issuer URL:
http://nextid:8080/realms/master

OIDC discovery URL:
http://localhost:8080/realms/master/.well-known/openid-configuration
```

## Environment Variables

Shared variables:

```env
NEXTID_REALM=master
NEXTID_ADMIN_CONSOLE_URL=http://localhost:8080/admin/master/console/#/master
NEXTID_PUBLIC_ISSUER_URL=http://localhost:8080/realms/master
NEXTID_INTERNAL_ISSUER_URL=http://nextid:8080/realms/master
```

Application-specific OIDC variables should use module prefixes. Example pattern:

```text
NEXTTASK_OIDC_CLIENT_ID
NEXTTASK_OIDC_CLIENT_SECRET
NEXTTASK_OIDC_ISSUER_URL
NEXTTASK_OIDC_PUBLIC_ISSUER_URL
```

Do not commit real client secret values.

## Client Naming

Use lowercase client IDs:

| Module | Client ID |
|---|---|
| NextTask | `nexttask` |
| NextVote | `nextvote` |
| NextForm | `nextform` |
| NextDocs | `nextdocs` |
| NextStorage | `nextstorage` |
| NextView | `nextview` |
| NextApproval | `nextapproval` |
| NextFlow | `nextflow` |
| NextMessage | `nextmessage` |
| NextAI | `nextai` |
| NextDeveloper | `nextdeveloper` |
| NextSearch | `nextsearch` |
| NextLog | `nextlog` |

## Role Naming

Realm-level shared roles:

```text
SYSTEM_SUPERADMIN
APP_SUPERADMIN
ADMIN
DEV
AUDITOR
SUPPORT
USER
```

Application-level roles should be scoped per client:

```text
ADMIN
MANAGER
OPERATOR
VIEWER
USER
```

## Group Structure

Recommended group structure:

```text
/system
  /superadmins
  /admins
  /developers
  /auditors
  /support

/apps
  /superadmins
  /nexttask
    /admins
    /users
  /nextvote
    /admins
    /users
  /nextform
    /admins
    /users
  /nextdocs
    /admins
    /users
  /nextview
    /admins
    /users
  /nextmessage
    /admins
    /users
```

Rules:

- `/system/superadmins` has full platform and NextID administration authority.
- `/apps/superadmins` has full authority inside all NextLife applications.
- `/apps/<module>/admins` administers only that module.
- `/apps/<module>/users` uses only that module.

## Public Core vs Private Product Boundary

`NextLife` may contain Docker Compose definitions, open-source integration settings, public NextID standards, theme files, public documentation and example environment files.

`NextLife` must not contain production secrets, private customer data, closed-source business logic, proprietary product code or institution-specific confidential workflows.

Private product code belongs in the private `muratdelen/NextLife` repository.

## Integration Acceptance Criteria

An integration is complete only when:

- the Docker profile starts without breaking existing services;
- the service uses the `master` realm;
- the service has a documented NextID client ID;
- redirect URI settings are documented;
- admin and user roles are documented;
- persistent volumes are documented;
- license obligations are documented;
- no real secret value is committed.
