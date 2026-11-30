# NextNotify

[English](README.md) · [Deutsch](README.de.md) · [Türkçe](README.tr.md) · [العربية](README.ar.md)

> **Lokalisierungsstandard:** Englisch ist die maßgebliche Standard- und Ausweichsprache; Deutsch, Türkisch und Arabisch sind obligatorische auswählbare Übersetzungen. Bestehende zusätzliche Sprachen können beibehalten werden. Siehe [HCC-Richtlinie](https://github.com/human-centered-computing/.github/blob/main/POLICIES.md#10-multilingual-and-universal-design).

## Repository und Modulabhängigkeiten

- **Eigenständiges Produkt-Repository:** [NextNotify](https://github.com/human-centered-computing/nextnotify)
- [Framework-Repository-Katalog](../README.de.md)

**Verbundene Module und Repositories (Entwurfsreferenzen, kein Nachweis laufender Integrationen):**

- [NextIntegration](https://github.com/human-centered-computing/nextintegration) · [Framework-Spezifikation](../NextIntegration/README.de.md)
- [NextMessage](https://github.com/human-centered-computing/nextmessage) · [Framework-Spezifikation](../NextMessage/README.de.md)
- [NextID](https://github.com/human-centered-computing/nextid) · [Framework-Spezifikation](../NextID/README.de.md)

## Zweck

NextNotify ist der NextLife-Anwendungsarbeitsbereich für ereignisgesteuerte Warnungen, Mitteilungen und Zustellpräferenzen.

## Entwurfs- und Abnahmekriterien (vorgeschlagen)

Definieren Sie Ereignisquellen, Kommunikationskanäle, Einwilligung, Zustellpräferenzen, Wiederholungsversuche und Barrierefreiheit. Vermeiden Sie unnötige oder irreführende Warnungen.

## Architektur

Anwendungsspezifische Konfiguration, Schnittstellen und Integrationen gehören hierher. Gemeinsame Open-Source-Core-Komponenten bleiben unabhängig versioniert und werden über den zentralen [Core-Katalog](../Core/README.md) referenziert, statt in dieses Modul kopiert zu werden.

## Bestehende Arbeiten

Das persönliche NextLife-Repository enthält einen [bestehenden NextNotify-Anwendungsarbeitsbereich](https://github.com/muratdelen/NextLife/tree/main/apps/NextNotify). Er dient als Referenz für spätere Bewertung und Migration; **sein Quellcode und seine Konfiguration wurden noch nicht hierher kopiert**. Prüfen Sie Abhängigkeiten, Lizenzen, Datenschutz und Geheimnisse vor jeder Migration.

**Status:** Nur Dokumentationsgerüst; dieses Repository enthält noch keine migrierte Anwendungsimplementierung.
