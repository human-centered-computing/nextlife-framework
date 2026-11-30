# Shared open-source Core catalog

The authoritative upstream source library is [NextOpenSource/Core](https://github.com/human-centered-computing/nextopensource/tree/main/Core). New builds must use reviewed, pinned components from that location. The previous personal Core submodule references are retired and are not runtime build inputs.

NextID uses `nextopensource/Core/NextID-Core/source`, pinned and verified by the separate NextID product repository's `core.lock`. The central library currently registers only NextID-Core. Other third-party cores must be registered there with their original licenses and notices before use.

NextLog is the user's original private logging product, now migrated to `NextLog/backend` with provenance retained; it is not represented as third-party open-source Core or newly licensed by this change. NextRole is original product code under `NextRole/service`.
