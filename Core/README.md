# Shared open-source Core catalog

[English](README.md) · [Deutsch](README.de.md) · [Türkçe](README.tr.md) · [العربية](README.ar.md)

The authoritative upstream source library is [NextOpenSource/Core](https://github.com/human-centered-computing/nextopensource/tree/main/Core). New builds must use reviewed, pinned components from that location. The previous personal Core submodule references are retired and are not runtime build inputs.

NextID uses `nextopensource/Core/NextID-Core/source`, pinned and verified by the separate NextID product repository's `core.lock`. The central library currently registers only NextID-Core. Other third-party cores must be registered there with their original licenses and notices before use.

NextLog is the user's original private logging product, now migrated to [nextlog](https://github.com/human-centered-computing/nextlog) with provenance retained; it is not represented as third-party open-source Core or newly licensed by this change. NextRole is original product code under [nextrole](https://github.com/human-centered-computing/nextrole).

## Historical record and safeguards

The [previous Core catalog](https://github.com/human-centered-computing/nextlife-framework/blob/6f5bc02de6ec8e729bbd4eacb0b56cd6e2bb50b3/Core/README.md) records the retired personal submodule pins, original license and access restrictions, and historical checkout instructions; these are no longer active build inputs. Preserve authorship, licenses and notices, keep secrets and institution data outside Git, and require supply-chain, security, compatibility, and deployment review before release. No production deployment or new licensing rights are implied.

## Core services

[NextLedger and NextLifeCoin: distributed services and daily GitHub archiving](DISTRIBUTED-LEDGER.md). This is distinct from the open-source dependency catalogue above.
