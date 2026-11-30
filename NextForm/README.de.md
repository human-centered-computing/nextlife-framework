# NextForm

[English](README.md) · [Deutsch](README.de.md) · [Türkçe](README.tr.md) · [العربية](README.ar.md)

> **Lokalisierungsstandard:** Englisch ist die maßgebliche Standard- und Ausweichsprache; Deutsch, Türkisch und Arabisch sind obligatorische auswählbare Übersetzungen. Bestehende zusätzliche Sprachen können beibehalten werden. Siehe [HCC-Richtlinie](https://github.com/human-centered-computing/.github/blob/main/POLICIES.md#10-multilingual-and-universal-design).

## Repository und Modulabhängigkeiten

- **Eigenständiges Produkt-Repository:** [NextForm](https://github.com/human-centered-computing/nextform)
- [Framework-Repository-Katalog](../README.de.md)

**Verbundene Module und Repositories (Entwurfsreferenzen, kein Nachweis laufender Integrationen):**

- [NextID](https://github.com/human-centered-computing/nextid) · [Framework-Spezifikation](../NextID/README.de.md)
- [NextData](https://github.com/human-centered-computing/nextdata) · [Framework-Spezifikation](../NextData/README.de.md)
- [NextVoice](https://github.com/human-centered-computing/nextvoice) · [Framework-Spezifikation](../NextVoice/README.de.md)
- [NextVote](https://github.com/human-centered-computing/nextvote) · [Framework-Spezifikation](../NextVote/README.de.md)

## Zweck

NextForm ist der NextLife-Anwendungsarbeitsbereich für Formulare, Datenerfassung, Validierung und strukturierte Einreichungen.

## Entwurfs- und Abnahmekriterien (vorgeschlagen)

Definieren Sie barrierefreie Feldbezeichnungen, Validierung, Einwilligung und Datenminimierung, mehrsprachige Formulardefinitionen und Einreichungsberechtigungen.

## Architektur

Anwendungsspezifische Konfiguration, Schnittstellen und Integrationen gehören hierher. Gemeinsame Open-Source-Core-Komponenten bleiben unabhängig versioniert und werden über den zentralen [Core-Katalog](../Core/README.md) referenziert, statt in dieses Modul kopiert zu werden.

## Bestehende Arbeiten

Das persönliche NextLife-Repository enthält einen [bestehenden NextForm-Anwendungsarbeitsbereich](https://github.com/muratdelen/NextLife/tree/main/apps/NextForm). Er dient als Referenz für spätere Bewertung und Migration; **sein Quellcode und seine Konfiguration wurden noch nicht hierher kopiert**. Prüfen Sie Abhängigkeiten, Lizenzen, Datenschutz und Geheimnisse vor jeder Migration.

**Status:** Nur Dokumentationsgerüst; dieses Repository enthält noch keine migrierte Anwendungsimplementierung.
