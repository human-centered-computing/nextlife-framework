# Migration notes — Reviewed Legacy Snapshot

204 original files are **copied into this branch** from [muratdelen/NextLife](https://github.com/muratdelen/NextLife) at commit `884756ca5b61405cc3cf6502bcc132b501276823`, retaining original relative paths under this directory. Unlike the `NextLife-original` Git submodule, files here are physically vendored into the target Git tree.

They are an **incomplete, unvalidated migration snapshot**, provided for code review of the custom NextID theme, Angular SSO integration and related service architecture. They are not automatically relicensed as AGPL-3.0: verify rights and license before redistribution.

Excluded from this copy by default: database dump and backups; certificate files; realm exports with potentially sensitive material; real and example environment templates; historical Docker/NGINX configurations; and large binary imagery/videos. The private upstream still holds these files, available to authorized users via the pinned submodule.

Never deploy without security review; old module guides may conflict regarding realm names and deployment defaults. No integration or functional tests were run.
 
[Exact copy manifest](COPY_MANIFEST.md) · [Original historical README](README.md)
