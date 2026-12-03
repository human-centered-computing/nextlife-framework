# Install NextLife

[English](README.md) · [Türkçe](README.tr.md) · [Framework catalog](../README.md)

This guide covers a fresh local installation on another computer, deployment planning for a Linux server, and migration of an existing installation. The framework repository is the specification/catalog, not a runnable distribution. Deployment configuration belongs to [NextConfig](https://github.com/human-centered-computing/nextconfig); implementation/revision selection follows [NextCode](https://github.com/human-centered-computing/nextcode) and the shared frontend [NextDesign](https://github.com/human-centered-computing/nextdesign).

The reference setup is the Harran institutional configuration. These steps install the seven core modules (NextID, NextLife, NextLog, NextRole, NextSupport, NextOrg, NextVoice), not every repository in the framework. Do not use the institutional domain names outside an authorized environment.

## 1. Requirements

- Linux or macOS with Bash, Git, Python 3.10+, OpenSSL and Docker Engine/Desktop, Buildx and Docker Compose **2.24.4 or newer** (support for `additional_contexts` and `!reset`). On Windows use WSL2 with Docker integration. Use `docker compose`, not the legacy command.
- Read access to the private organization repositories and working GitHub SSH authentication. A first build also needs network access to dependency/image registries (including npm and Maven).
- Adequate CPU, RAM and disk for the selected modules and source builds. No measured minimum hardware specification is established; test capacity before production. Node/Java compilation takes place in containers.

Check the tools and access:

```bash
git --version
python3 --version
openssl version
docker version
docker buildx version
docker compose version
ssh -T git@github.com
```

GitHub's SSH test may return a nonzero exit code even after successful authentication; inspect its message. Do not copy a developer's private SSH key to a shared server; use approved credentials.

## 2. Clone and pin the source revisions

Start in a new empty working directory. Run the commands in the same Bash session, stop after any unexpected error, and keep the three repositories side by side.

```bash
git clone git@github.com:human-centered-computing/nextcode.git nextcode
git clone git@github.com:human-centered-computing/nextconfig.git nextconfig
git clone git@github.com:human-centered-computing/nextdesign.git nextdesign

NEXTCODE_REVISION="$(git -C nextcode rev-parse HEAD)"
NEXTCONFIG_REVISION="$(git -C nextconfig rev-parse HEAD)"
NEXTDESIGN_REVISION="$(git -C nextdesign rev-parse HEAD)"
git -C nextcode checkout --detach "$NEXTCODE_REVISION"
git -C nextconfig checkout --detach "$NEXTCONFIG_REVISION"
git -C nextdesign checkout --detach "$NEXTDESIGN_REVISION"
printf '%s\n' "$NEXTCODE_REVISION" "$NEXTCONFIG_REVISION" "$NEXTDESIGN_REVISION"
```

For production use reviewed, compatible commit SHAs or release artifacts rather than arbitrary current branch heads. Record the exact revisions, image digests and configuration in the deployment record. Keep the NextCode checkout clean.

## 3. Prepare shared frontend and NextID images

Inspect [the frontend lock](https://github.com/human-centered-computing/nextconfig/blob/main/harran.edu.tr/deployment/frontend.lock.json). While it selects `hcc/nextdesign-ui:local`, build the shared frontend in the same Docker engine that will run the modules:

```bash
docker build --build-arg NEXTDESIGN_REVISION="$NEXTDESIGN_REVISION" \
  -t hcc/nextdesign-ui:local nextdesign
```

If the lock instead selects a published release, follow [NextDesign's release procedure](https://github.com/human-centered-computing/nextdesign/blob/main/docs/FRONTEND-RELEASE.md) and pull the approved immutable image with appropriate registry access. Do not substitute an unreviewed local image for a published digest.

NextID builds from the Keycloak source pinned by its core lock. If your approved authentication method already supports the HCC HTTPS clone, skip the following Git rewrite. Otherwise, the documented SSH alternative changes Git URL handling for this OS user for all HCC repositories:

```bash
git config --global url."git@github.com:human-centered-computing/".insteadOf \
  "https://github.com/human-centered-computing/"
```

```bash
cd nextcode/NextID
bash scripts/fetch-core.sh
bash scripts/build-local.sh
cd ../..
```

The reference NextID build creates local core and product images. Use the compatible tags defined by the checked-out scripts and the prebuilt Compose overlay. Use the default builder with access to the local images; a remote builder requires approved image transfer/registry access. Keep secrets out of Docker build arguments, images and Git.

## 4. Prepare the core deployment

From the directory containing all three repositories:

```bash
python3 nextconfig/scripts/prepare-deployment.py \
  --nextcode-root "$PWD/nextcode" --nextcode-revision "$NEXTCODE_REVISION" \
  --module NextID --module NextLife --module NextLog --module NextRole \
  --module NextSupport --module NextOrg --module NextVoice
```

The preparation validates sources and creates the required `.runtime` files, retaining existing secrets. Do not mix this pinned NextCode mode with the older bulk launcher or independently cloned module mode. Do not publish resolved Compose configurations or runtime env files.

## 5. Start identity, then application modules

```bash
docker network inspect hcc-harran-ingress >/dev/null 2>&1 || \
  docker network create hcc-harran-ingress

cd nextconfig/harran.edu.tr/NextID
docker compose --env-file .runtime/deployment.env -f docker-compose.yml \
  -f compose.prebuilt-product.yaml build nextid-core institution-init
docker compose --env-file .runtime/deployment.env -f docker-compose.yml \
  -f compose.prebuilt-product.yaml up -d nextid-db nextid-core institution-init
docker compose --env-file .runtime/deployment.env -f docker-compose.yml \
  -f compose.prebuilt-product.yaml wait institution-init
```

**Continue only if institution-init finishes successfully.** Inspect logs and fix a failed initialization first. Then run:

```bash
cd ../../..
for module in NextLog NextRole NextSupport NextOrg NextVoice NextLife; do
  HCC_SKIP_PREPARE=1 HCC_DEFER_GATEWAY=1 \
    bash nextconfig/scripts/deploy-module.sh "$module" up -d --build || break
done
```

If a module fails, stop and resolve the error before continuing. The NextLife gateway is started last; `HCC_SKIP_PREPARE=1` preserves the prepared source mode. Never use `docker compose down -v` on data-bearing deployments.

## 6. Local access and initial sign-in

For an authorized local Harran test on this machine:

```bash
cd nextconfig/harran.edu.tr
bash install-local.command
cd ../..
```

The script changes local hosts entries and requires administrator permission; macOS also configures certificate trust. On Linux import only the public `nextconfig/harran.edu.tr/.runtime/tls/identity.crt` into the appropriate trusted CA store. On Windows, configure the Windows host mapping and trust store if the browser runs outside WSL2. Verify the certificate fingerprint via a trusted operator; do not disable TLS verification or distribute the private key. Do not overwrite existing institutional host mappings without authorization.

- NextLife: [https://nextlife.harran.edu.tr](https://nextlife.harran.edu.tr)
- NextID: [https://nextid.harran.edu.tr](https://nextid.harran.edu.tr)
- A fresh installation creates `harran-admin` if absent. Read generated initial credentials privately from `nextconfig/harran.edu.tr/.runtime/initial-admin.env`; NextID bootstrap credentials are in `nextconfig/harran.edu.tr/NextID/deployment/.runtime/nextid.env`. Follow the password/MFA setup and protect the files. Existing accounts are not reset; Git alone cannot restore them.

## 7. Verify the installation

```bash
docker ps
python3 nextconfig/scripts/check-domain-deployment.py --resolve-local
python3 nextconfig/scripts/check-module-menu.py
```

The domain check with `--resolve-local` is for the local configuration. On a server use the normal DNS/TLS check after configuring the correct endpoints (without the local resolution option). In a browser test login, logout, MFA, authorized module navigation, a permitted test record, and denial of unauthorized access. Container health alone does not prove integration readiness.

Troubleshooting: check Docker status and service logs locally, frontend image/lock compatibility, source revisions, ingress network, DNS/hosts, certificate trust, identity issuer, redirection URLs and role permissions. Redact secrets and personal data before sharing any logs.

## 8. Deploy to a remote Linux server

The local steps are a starting point, not a production-ready turnkey installer.

1. Prepare a dedicated host or isolated staging environment, a least-privilege deployment account, private storage and approved secrets management. Install Docker using the official instructions.
2. Choose an authorized institutional domain and review the institution directory under NextConfig. The reference `harran.edu.tr/deployment/domains.json` binds the gateway to loopback by default. Configure the intended interface/reverse proxy; provide authorized DNS and publicly or institutionally trusted TLS. Do not run the local hosts/trust shortcut as a production DNS setup.
3. Coordinate all public/internal URLs and NextID hostname, realm, client callbacks/logout, audiences and institution claims. Review the NextLife catalog/gateway and NextCode ROOT_URL, SSH and CA if enabled. A different institution requires its own configuration and validation; current scripts have Harran assumptions.
4. Expose only approved gateway ports (typically 443, and 80 if needed for redirect/certificate issuance) and explicitly approved restricted SSH. Keep databases/internal APIs private. Do not reuse test secrets or expose runtime files.
5. Run the pinned preparation, identity and module startup sequence in staging. Validate DNS, TLS, authorization, backups, restart recovery, monitoring and audit records before an approved traffic cutover.

## 9. Migrate an existing computer or server

A clean Git clone installs code/configuration, **not existing users, password hashes, MFA, records or uploaded files**.

- Inventory and record the old source revisions, images, database schema versions, persistent volumes and secret dependencies.
- Take consistent database dumps or quiesced snapshots of NextID PostgreSQL, each enabled module database, uploaded files and storage. If enabled, include Forgejo data/configuration, ledger state and necessary signing material. Do not copy a live SQLite database without a consistent backup method.
- Back up required `.runtime` secrets, encryption/signing keys and configuration securely; encrypt the transfer. Do not publish secret values or copy TLS private keys to browser clients.
- Restore to fresh isolated volumes on the target with compatible software/schema. Re-prepare target-specific paths and network settings without accidentally rotating required identities or keys. Test accounts, MFA, permissions, data integrity, files and recovery.
- Keep the original deployment and backups available until acceptance; switch traffic only after authorized verification. Never delete production volumes to fix startup errors.

## 10. Add modules, update, or roll back

The seven-module baseline does not enable all optional products. Prepare each extra module against compatible pinned source and follow its product instructions. For optional NextCode Git hosting, follow [NextCode operations](https://github.com/human-centered-computing/nextcode/blob/main/docs/OPERATIONS.md). NextAI requires separate provider/model approval and credentials; NextContribution needs restricted identities; NextLedger requires initialized state and approved signing material. Repository presence does not establish runtime readiness.

Before an update, back up persistent data, review schema migrations, record old/new source revisions and image digests, and test in isolation. Rollback may require a compatible database restore, not just reverting the image. Do not use mutable `latest` or an automatic destructive restore.

## Further documentation and validation

- [NextConfig deployment guide (English)](https://github.com/human-centered-computing/nextconfig/blob/main/docs/DEPLOYMENT.md)
- [NextDesign frontend release](https://github.com/human-centered-computing/nextdesign/blob/main/docs/FRONTEND-RELEASE.md)
- [NextOpenSource](https://github.com/human-centered-computing/nextopensource) — pinned upstream source and licenses
- [Docker Engine installation](https://docs.docker.com/engine/install/) · [Docker Compose installation](https://docs.docker.com/compose/install/)

**Validation status:** This is a documentation procedure aligned with the referenced repository sources, including the currently local NextDesign image. A full clean installation on another physical computer or remote production server has not been demonstrated by this guide; confirm acceptance on the target. No real credentials or runtime data are included.
