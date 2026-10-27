# NextStorage Permission Model

NextStorage is the central file permission layer for NextLife applications. Browser users should not use the API endpoint as a normal application screen.

## Roles

| Role | Meaning |
|---|---|
| `nextstorage.admin` | Full storage administration |
| `nextstorage.api.admin` | Storage API administration |
| `nextstorage.console.admin` | NextStorage Console administration |
| `nextstorage.operator` | Operational upload/view/download tasks |
| `nextstorage.readonly` | Read-only storage metadata and object view access |
| `nextstorage.api` | Service API integration |
| `nextstorage.object.upload` | Upload objects |
| `nextstorage.object.view` | View object metadata or previews |
| `nextstorage.object.download` | Download objects |
| `nextstorage.object.delete` | Delete objects |
| `nextstorage.object.share` | Create or manage shares |
| `nextstorage.backup.manage` | Backup/export management |

## Group Mapping Summary

- `/system/superadmins`: full NextDocs and NextStorage administration, including Console.
- `/system/admins`: NextDocs admin and NextStorage API admin, excluding Console.
- `/system/auditors`: NextDocs audit plus read-only storage view.
- `/apps/appsuperadmins`: application superadmin including Console.
- `/apps/nextstorage/console-admins`: Console admin only.
- `/pending-users`: no document or storage access.

## API Flow

1. The application reads NextID token roles and groups.
2. The frontend hides actions that require missing `nextstorage.object.*` roles.
3. The backend repeats the permission check before every storage operation.
4. The backend uses a service account or future OIDC/STS model for NextStorage.
5. The backend sends a non-blocking NextLog event.

## OIDC/STS Direction

Short term, NextLife modules may use service credentials stored in runtime secrets. Long term, NextStorage API access should use short-lived credentials derived from NextID roles through an OIDC/STS broker.
