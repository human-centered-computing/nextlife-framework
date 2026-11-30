# NextCode

[English](README.md) · [Deutsch](README.de.md) · [Türkçe](README.tr.md) · [العربية](README.ar.md)

> **Lokalisierungsstandard:** Englisch ist die maßgebliche Standard- und Ausweichsprache; Deutsch, Türkisch und Arabisch sind obligatorische auswählbare Übersetzungen. Bestehende zusätzliche Sprachen können beibehalten werden. Siehe [HCC-Richtlinie](https://github.com/human-centered-computing/.github/blob/main/POLICIES.md#10-multilingual-and-universal-design).

NextCode ist die vorgeschlagene anbieterunabhängige Komponente von NextLife zur Verwaltung von Quellcode und Versionen. GitHub ist das erste operative Backend; lokale Infrastruktur dient der Kontinuität und künftigen Integration und ist nicht lediglich ein optionales Veröffentlichungsziel.

## Repository und Modulabhängigkeiten

- **Eigenständiges Produkt-Repository:** [NextCode](https://github.com/human-centered-computing/nextcode)
- [Framework-Repository-Katalog](../README.de.md)

**Verbundene Module und Repositories (Entwurfsreferenzen, kein Nachweis laufender Integrationen):**

- [NextDeveloper](https://github.com/human-centered-computing/nextdeveloper) · [Framework-Spezifikation](../NextDeveloper/README.de.md)
- [NextID](https://github.com/human-centered-computing/nextid) · [Framework-Spezifikation](../NextID/README.de.md)
- [NextRole](https://github.com/human-centered-computing/nextrole) · [Framework-Spezifikation](../NextRole/README.de.md)

## Umfang

- Unabhängige Produkt-Repositories, Git-Verlauf, Branches, Tags, Pull Requests, Prüfbelege und Release-Metadaten.
- Zunächst GitHub Repositories und Pull Requests unter Human-Centered Computing nutzen. Projektsichtbarkeit und Zugriffskontrollen beibehalten; nur genehmigte Veröffentlichungen werden öffentlich.
- Stabile Repository-/Revisions-IDs, Adapterverträge und Beitragsereignisse für NextDeveloper und NextContribution definieren.
- Forgejo oder selbstverwaltetes GitLab für autorisierten lokalen Betrieb prüfen; keines ist verbindlich ausgewählt. GitHub bleibt integriert, wenn die lokalen Dienste von NextCode bereit sind.
- Git-Verlauf und LFS sicher spiegeln; Issues, Reviews, Projektmetadaten und Anhänge getrennt exportieren. Wiederherstellung, unabhängige CI und Abhängigkeits-Caches testen; divergierende Änderungen durch ausdrückliche Konfliktlösung statt blindes Überschreiben abgleichen.

## Lieferphasen

1. GitHub-zuerst-Workflows und anbieterneutrale Verträge.
2. Lokaler Sicherungs- und Wiederherstellungspilot; Offline-Build/Tests und kontrollierte Resynchronisierung.
3. Unabhängige NextCode-Dienste entwickeln und GitHub und das validierte lokale Backend integrieren.

**Status:** Nur Dokumentation und Planung; kein NextCode-Dienst und keine lokale Forge-Installation werden behauptet. Siehe [Fabrikarchitektur](../docs/software-factory-architecture.md).
