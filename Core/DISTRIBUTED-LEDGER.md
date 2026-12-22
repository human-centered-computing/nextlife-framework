# Core services: NextLedger and NextLifeCoin

[Türkçe](DISTRIBUTED-LEDGER.tr.md)

NextLedger owns the permissioned distributed ledger, record integrity and finalized proofs, not the originals. NextLifeCoin separately owns contribution-based allocation and wallet rules and consumes NextLedger receipts through a service contract registered in NextAPI. NextSetup provides service discovery and configures dependencies for the selected profile. Both are independently deployable. This architecture decision does not change required installation profiles, issue units, or activate live wallets.

## Wallet access

**GitHub sign-in through NextID is required for wallet access.** Bind the wallet to the verified GitHub account ID, not its mutable username or email, and independently verify wallet ownership when linking. Signing in neither authorizes repository access nor signs a wallet transaction. Keep the binding private and out of the daily archive. This gate applies only to the wallet and is not live yet.

## Daily GitHub archive

Every 24 hours, an independent archiver publishes the latest finalized, approved verification checkpoint to the designated GitHub repository. GitHub is an archive, not a validator, source ledger, or sole recovery source. Its availability must not affect consensus.

Only an approved, minimal schema version, release-safe network label, finalized height, UTC interval and independently verifiable integrity summary may leave the system. Check for linkability even in the summary. Never include raw blocks, pending transactions, personal or institutional records, wallet addresses or balances, receipt payloads, or keys.

Use one authorized writer and deduplicate by network and height. Advance the last successful checkpoint only after verifying the write; retry outages separately from ledger activity. Enable only after verifying the destination repository, visibility, and least-privilege NextGithub identity. Report technical codes only to NextLog. Acceptance requires a synthetic checkpoint, idempotent publication, recovery from outage, and privacy-safe output.

**Status:** Architecture decision only; no automated publisher, destination, credentials, or live uploads have been enabled.

Distributed NextLife profile: protected module operations also require verified active membership in the Human Centered Computing GitHub organization and module authorization through NextRole. Account possession, pending invitations and outside collaboration do not qualify. Membership does not grant repository write or validator rights. This gate is not yet enabled.
