# NextDocs and NextStorage Test Plan

Run from `/Users/muratdelen/Documents/NETXLIFE/NextLife`.

## Compose Validation

```bash
docker compose config
docker compose -f docker-compose.yml -f docker-compose.nextdocs.yml config
```

## Runtime

```bash
docker compose --profile core --profile docs up -d
docker compose ps
```

## Endpoint Checks

```bash
curl -k -I https://login.harran.edu.tr/
curl -k -I https://nextdocs.harran.edu.tr/
curl -k https://nextstorage.harran.edu.tr/
curl -k -I https://nextstorage-console.harran.edu.tr/login
docker exec nextlife-proxy nginx -t
docker exec nextlife-proxy wget -S -O- --header='Host: nextdocs.harran.edu.tr' http://nextdocs:8000/api/status/
```

## Logs

```bash
docker logs nextdocs --tail=100
docker logs nextlife-proxy --tail=100
docker logs nextlog-core --tail=100
```

## Expected Results

- `nextdocs.harran.edu.tr` does not return 502.
- `nextstorage.harran.edu.tr/` returns NextStorage API information text.
- `nextstorage-console.harran.edu.tr/login` reaches the console login page.
- NextLog remains healthy.
- `/nextdocs` opens in the NextLife portal and shows cards according to NextID roles.
- `/nextdeveloper` opens the integration guide summary.

## Rollback

- Restore `.env` from `.env.bak.YYYYMMDD_HHMMSS`.
- Set `PAPERLESS_DISABLE_REGULAR_LOGIN=false` and `PAPERLESS_REDIRECT_LOGIN_TO_SSO=false`.
- Set `NEXTSTORAGE_OIDC_ENABLED=false`.
- Restart the proxy after Nginx config changes:
  - `docker exec nextlife-proxy nginx -t`
  - `docker restart nextlife-proxy`
- Run storage bucket initialization manually only when needed:
  - `docker compose --profile storage-init up nextstorage-init`
