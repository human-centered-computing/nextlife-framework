# NextCode

> Übersetzungsstatus: KI-unterstützter Entwurf, menschliche Sprachprüfung ausstehend.

[English](README.md) · [Türkçe](README.tr.md) · [Deutsch](README.de.md) · [العربية](README.ar.md)

Vorgeschlagene anbieterunabhängige Quellcode- und Versionsverwaltung von NextLife. GitHub erstes Backend; lokale Infrastruktur für Kontinuität und spätere Integration, nicht nur Veröffentlichung.

## Umfang
- Eigenständige Produkt-Repositorys, Git-Historie, Branches, Tags, PRs, Prüfbelege und Release-Metadaten.
- Zunächst GitHub Repositories/PRs unter HCC. Sichtbarkeit und Rechte wahren; nur genehmigte Releases öffentlich.
- Stabile Repository-/Revisions-IDs, Adapterverträge und Beitragsereignisse für NextDeveloper/NextContribution.
- Forgejo oder selbstverwaltetes GitLab für autorisierten lokalen Betrieb bewerten, nicht verbindlich ausgewählt. GitHub integriert lassen.
- Git/LFS sicher spiegeln, Issues/Reviews/Projektmetadaten/Anhänge separat exportieren. Wiederherstellung, unabhängige CI und Caches testen, divergente Änderungen explizit auflösen.

## Lieferstufen
1. GitHub-zuerst und anbieterneutrale Verträge.
2. Backup-/Restore-Pilot, Offline-Build/Test, kontrollierte Synchronisierung.
3. Eigenständige NextCode-Dienste mit GitHub und validiertem lokalem Backend.

**Status:** Nur Planung und Dokumentation, kein Dienst oder lokaler Forge. [Fabrikarchitektur](../docs/software-factory-architecture.md).