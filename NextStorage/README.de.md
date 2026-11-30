# NextStorage

[English](README.md) · [Deutsch](README.de.md) · [Türkçe](README.tr.md) · [العربية](README.ar.md)

> **Lokalisierungsstandard:** Englisch ist die maßgebliche Standard- und Ausweichsprache; Deutsch, Türkisch und Arabisch sind obligatorische auswählbare Übersetzungen. Bestehende zusätzliche Sprachen können beibehalten werden. Siehe [HCC-Richtlinie](https://github.com/human-centered-computing/.github/blob/main/POLICIES.md#10-multilingual-and-universal-design).

## Repository und Modulabhängigkeiten

- **Eigenständiges Produkt-Repository:** [NextStorage](https://github.com/human-centered-computing/nextstorage)
- [Framework-Repository-Katalog](../README.de.md)

**Verbundene Module und Repositories (Entwurfsreferenzen, kein Nachweis laufender Integrationen):**

- [NextID](https://github.com/human-centered-computing/nextid) · [Framework-Spezifikation](../NextID/README.de.md)
- [NextRole](https://github.com/human-centered-computing/nextrole) · [Framework-Spezifikation](../NextRole/README.de.md)
- [NextArchive](https://github.com/human-centered-computing/nextarchive) · [Framework-Spezifikation](../NextArchive/README.de.md)

## Zweck

NextStorage ist der NextLife-Anwendungsarbeitsbereich für Datei- und Objektspeicher, Speicherberechtigungen und sichere Bereitstellung von Inhalten.

## Entwurfs- und Abnahmekriterien (vorgeschlagen)

Definieren Sie Objektverantwortung, Zugriffsregeln, Verschlüsselung, Lebenszyklus, Sicherung und geprüfte Wiederherstellung. Geheimnisse oder ungeschützte sensible Dateien gehören niemals in öffentliche Speicher.

## Architektur

Anwendungsspezifische Konfiguration, Schnittstellen und Integrationen gehören hierher. Gemeinsame Open-Source-Core-Komponenten bleiben unabhängig versioniert und werden über den zentralen [Core-Katalog](../Core/README.md) referenziert, statt in dieses Modul kopiert zu werden.

## Bestehende Arbeiten

Das persönliche NextLife-Repository enthält einen [bestehenden NextStorage-Anwendungsarbeitsbereich](https://github.com/muratdelen/NextLife/tree/main/apps/NextStorage). Er dient als Referenz für spätere Bewertung und Migration; **sein Quellcode und seine Konfiguration wurden noch nicht hierher kopiert**. Prüfen Sie Abhängigkeiten, Lizenzen, Datenschutz und Geheimnisse vor jeder Migration.

**Status:** Nur Dokumentationsgerüst; dieses Repository enthält noch keine migrierte Anwendungsimplementierung.
