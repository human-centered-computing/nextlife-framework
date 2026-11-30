# NextDocs

[English](README.md) · [Deutsch](README.de.md) · [Türkçe](README.tr.md) · [العربية](README.ar.md)

> **Lokalisierungsstandard:** Englisch ist die maßgebliche Standard- und Ausweichsprache; Deutsch, Türkisch und Arabisch sind obligatorische auswählbare Übersetzungen. Bestehende zusätzliche Sprachen können beibehalten werden. Siehe [HCC-Richtlinie](https://github.com/human-centered-computing/.github/blob/main/POLICIES.md#10-multilingual-and-universal-design).

## Repository und Modulabhängigkeiten

- **Eigenständiges Produkt-Repository:** [NextDocs](https://github.com/human-centered-computing/nextdocs)
- [Framework-Repository-Katalog](../README.de.md)

**Verbundene Module und Repositories (Entwurfsreferenzen, kein Nachweis laufender Integrationen):**

- [NextStorage](https://github.com/human-centered-computing/nextstorage) · [Framework-Spezifikation](../NextStorage/README.de.md)
- [NextSearch](https://github.com/human-centered-computing/nextsearch) · [Framework-Spezifikation](../NextSearch/README.de.md)
- [NextApproval](https://github.com/human-centered-computing/nextapproval) · [Framework-Spezifikation](../NextApproval/README.de.md)
- [NextArchive](https://github.com/human-centered-computing/nextarchive) · [Framework-Spezifikation](../NextArchive/README.de.md)

## Zweck

NextDocs ist der NextLife-Anwendungsarbeitsbereich für Dokumenterstellung, Zusammenarbeit, Versionierung und Dokumentenworkflows.

## Entwurfs- und Abnahmekriterien (vorgeschlagen)

Unterstützen Sie die Zusammenarbeit an Dokumenten, deren Versionsverlauf und Zugriffsgrenzen. Genehmigungsentscheidungen und Veröffentlichungsbefugnisse müssen ausdrücklich festgelegt sein.

## Architektur

Anwendungsspezifische Konfiguration, Schnittstellen und Integrationen gehören hierher. Gemeinsame Open-Source-Core-Komponenten bleiben unabhängig versioniert und werden über den zentralen [Core-Katalog](../Core/README.md) referenziert, statt in dieses Modul kopiert zu werden.

## Bestehende Arbeiten

Das persönliche NextLife-Repository enthält einen [bestehenden NextDocs-Anwendungsarbeitsbereich](https://github.com/muratdelen/NextLife/tree/main/apps/NextDocs). Er dient als Referenz für spätere Bewertung und Migration; **sein Quellcode und seine Konfiguration wurden noch nicht hierher kopiert**. Prüfen Sie Abhängigkeiten, Lizenzen, Datenschutz und Geheimnisse vor jeder Migration.

**Status:** Nur Dokumentationsgerüst; dieses Repository enthält noch keine migrierte Anwendungsimplementierung.
