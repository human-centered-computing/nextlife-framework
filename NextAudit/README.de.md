# NextAudit

[English](README.md) · [Deutsch](README.de.md) · [Türkçe](README.tr.md) · [العربية](README.ar.md)

> **Lokalisierungsstandard:** Englisch ist die maßgebliche Standard- und Ausweichsprache; Deutsch, Türkisch und Arabisch sind obligatorische auswählbare Übersetzungen. Bestehende zusätzliche Sprachen können beibehalten werden. Siehe [HCC-Richtlinie](https://github.com/human-centered-computing/.github/blob/main/POLICIES.md#10-multilingual-and-universal-design).

## Zweck

NextAudit ist der NextLife-Anwendungsarbeitsbereich für manipulationserkennbare Aktivitätsprüfungen, Rechenschaftspflicht und Prüfnachweise.

## Architektur

Anwendungsspezifische Konfiguration, Schnittstellen und Integrationen gehören hierher. Gemeinsame Open-Source-Core-Komponenten bleiben unabhängig versioniert und werden über den zentralen [Core-Katalog](../Core/README.md) referenziert, statt in dieses Modul kopiert zu werden.

## Bestehende Arbeiten

Das persönliche NextLife-Repository enthält einen [bestehenden NextAudit-Anwendungsarbeitsbereich](https://github.com/muratdelen/NextLife/tree/main/apps/NextAudit). Er dient als Referenz für spätere Bewertung und Migration; **sein Quellcode und seine Konfiguration wurden noch nicht hierher kopiert**. Prüfen Sie Abhängigkeiten, Lizenzen, Datenschutz und Geheimnisse vor jeder Migration.

**Status:** Nur Dokumentationsgerüst; dieses Repository enthält noch keine migrierte Anwendungsimplementierung.

## NextDeveloper-Integration

Erfassen Sie unabhängige Prüf- und Testnachweise für die genaue Quellrevision, den Aufgabenumfang, den Akteur, die Genehmigung und die Freigabeentscheidung. Der erstellende Akteur darf eigene Prüfergebnisse nicht ändern oder eigene Arbeit genehmigen; bewahren Sie datenschutzgerechte Prüfpfade. Die Integration ist geplant, nicht bereitgestellt.
