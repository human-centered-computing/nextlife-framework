# NextID Central Login Roadmap

NextLife uses `https://login.harran.edu.tr/` as the central login endpoint for NextDocs, NextStorage Console and the main portal.

## Public Addresses

| Address | Purpose |
|---|---|
| `https://login.harran.edu.tr/` | NextID central login and account console |
| `https://nextlife.harran.edu.tr/` | Main NextLife portal |
| `https://nextlife.harran.edu.tr/nextdocs` | Document and storage summary page |
| `https://nextlife.harran.edu.tr/nextdeveloper` | Developer integration guide |
| `https://nextdocs.harran.edu.tr/` | NextDocs user document management |
| `https://nextstorage.harran.edu.tr/` | NextStorage API endpoint |
| `https://nextstorage-console.harran.edu.tr/login` | NextStorage Console admin login |

## NextID Clients

| Client | Type | Purpose |
|---|---|---|
| `nextdocs` | OIDC confidential | NextDocs browser login through NextID |
| `nextstorage-console` | OIDC confidential | NextStorage Console login |
| `nextstorage-api` | OIDC confidential with service account | API/service integrations |

Client secrets must be copied manually from the NextID Admin Console and stored only in local `.env`.

## Bootstrap

```bash
cd /Users/muratdelen/Documents/NETXLIFE/NextLife
chmod +x scripts/nextid/bootstrap-nextdocs-nextstorage.sh
KEYCLOAK_ADMIN_PASSWORD=change_me scripts/nextid/bootstrap-nextdocs-nextstorage.sh
```

The script is idempotent. It creates missing clients, roles and groups, updates existing clients, adds missing role mappings and never removes user memberships.

## Console Access Rule

`/system/admins` receives NextDocs admin and NextStorage API admin permissions. It does not receive `nextstorage.console.admin`.

NextStorage Console admin access is limited to:

- `/system/superadmins`
- `/apps/appsuperadmins`
- `/apps/nextstorage/console-admins`

## Rollback

- If NextDocs OIDC causes an issue, keep:
  - `PAPERLESS_DISABLE_REGULAR_LOGIN=false`
  - `PAPERLESS_REDIRECT_LOGIN_TO_SSO=false`
- If NextStorage Console OIDC causes an issue, keep:
  - `NEXTSTORAGE_OIDC_ENABLED=false`
- If `.env` changes cause an issue, restore the timestamped backup:
  - `cp .env.bak.YYYYMMDD_HHMMSS .env`
