# NextForm NextID SSO

NextForm uses NextID as its OpenID Connect identity provider. The integration
uses the `master` realm and the public `nextform` client with Authorization Code
Flow and PKCE.

## Local endpoints

- NextForm: `http://localhost:8093`
- NextID issuer: `http://localhost:8080/realms/master`
- Callback: `http://localhost:8093/auth/nextid/callback`

## Roles and groups

The following client roles grant access:

- `ADMIN`: full Form.io administration
- `MANAGER`
- `OPERATOR`
- `VIEWER`
- `USER`

The matching NextID groups are under `/apps/nextform`. Add users to `admins`,
`managers`, `operators`, `viewers`, or `users`. Platform users with the
`NEXTID_SUPERADMIN` or `NEXTID_APP_SUPERADMIN` realm role also have access.

Apply the idempotent NextID configuration with:

```bash
NextID/realm-config/apply-nextform-access.sh
```

NextForm exchanges the NextID authorization code on the server and issues a
short-lived Form.io-compatible token. Persistent MongoDB data is unchanged.
