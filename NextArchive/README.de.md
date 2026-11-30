# NextArchive

[English](README.md) · [Deutsch](README.de.md) · [Türkçe](README.tr.md) · [العربية](README.ar.md)

> **Lokalisierungsstandard:** Englisch ist die maßgebliche Standard- und Ausweichsprache; Deutsch, Türkisch und Arabisch sind obligatorische auswählbare Übersetzungen. Bestehende zusätzliche Sprachen können beibehalten werden. Siehe [HCC-Richtlinie](https://github.com/human-centered-computing/.github/blob/main/POLICIES.md#10-multilingual-and-universal-design).

## Repository und Modulabhängigkeiten

- **Eigenständiges Produkt-Repository:** [NextArchive](https://github.com/human-centered-computing/nextarchive)
- [Framework-Repository-Katalog](../README.de.md)

**Verbundene Module und Repositories (Entwurfsreferenzen, kein Nachweis laufender Integrationen):**

- [NextDocs](https://github.com/human-centered-computing/nextdocs) · [Framework-Spezifikation](../NextDocs/README.de.md)
- [NextStorage](https://github.com/human-centered-computing/nextstorage) · [Framework-Spezifikation](../NextStorage/README.de.md)
- [NextSearch](https://github.com/human-centered-computing/nextsearch) · [Framework-Spezifikation](../NextSearch/README.de.md)
- [NextAudit](https://github.com/human-centered-computing/nextaudit) · [Framework-Spezifikation](../NextAudit/README.de.md)

## Zweck

NextArchive ist der NextLife-Anwendungsarbeitsbereich für Aufbewahrung, Archivierung, Abruf und Lebenszyklusverwaltung von Aufzeichnungen.

## Entwurfs- und Abnahmekriterien (vorgeschlagen)

Vor der Aufbewahrung von Aufzeichnungen sind Aufbewahrungsfristen sowie Zugriffs- und Löschregeln festzulegen. Die Herkunft muss nachvollziehbar bleiben, ohne unnötige personenbezogene Daten zu speichern.

## Architektur

Anwendungsspezifische Konfiguration, Schnittstellen und Integrationen gehören hierher. Gemeinsame Open-Source-Core-Komponenten bleiben unabhängig versioniert und werden über den zentralen [Core-Katalog](../Core/README.md) referenziert, statt in dieses Modul kopiert zu werden.

## Bestehende Arbeiten

Das persönliche NextLife-Repository enthält einen [bestehenden NextArchive-Anwendungsarbeitsbereich](https://github.com/muratdelen/NextLife/tree/main/apps/NextArchive). Er dient als Referenz für spätere Bewertung und Migration; **sein Quellcode und seine Konfiguration wurden noch nicht hierher kopiert**. Prüfen Sie Abhängigkeiten, Lizenzen, Datenschutz und Geheimnisse vor jeder Migration.

**Status:** Nur Dokumentationsgerüst; dieses Repository enthält noch keine migrierte Anwendungsimplementierung.
