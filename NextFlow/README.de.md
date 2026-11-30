# NextFlow

[English](README.md) · [Deutsch](README.de.md) · [Türkçe](README.tr.md) · [العربية](README.ar.md)

> **Lokalisierungsstandard:** Englisch ist die maßgebliche Standard- und Ausweichsprache; Deutsch, Türkisch und Arabisch sind obligatorische auswählbare Übersetzungen. Bestehende zusätzliche Sprachen können beibehalten werden. Siehe [HCC-Richtlinie](https://github.com/human-centered-computing/.github/blob/main/POLICIES.md#10-multilingual-and-universal-design).

## Repository und Modulabhängigkeiten

- **Eigenständiges Produkt-Repository:** [NextFlow](https://github.com/human-centered-computing/nextflow)
- [Framework-Repository-Katalog](../README.de.md)

**Verbundene Module und Repositories (Entwurfsreferenzen, kein Nachweis laufender Integrationen):**

- [NextApproval](https://github.com/human-centered-computing/nextapproval) · [Framework-Spezifikation](../NextApproval/README.de.md)
- [NextTask](https://github.com/human-centered-computing/nexttask) · [Framework-Spezifikation](../NextTask/README.de.md)
- [NextIntegration](https://github.com/human-centered-computing/nextintegration) · [Framework-Spezifikation](../NextIntegration/README.de.md)

## Zweck

NextFlow ist der NextLife-Anwendungsarbeitsbereich für konfigurierbare Geschäftsprozesse, Orchestrierung und Workflow-Ausführung.

## Entwurfs- und Abnahmekriterien (vorgeschlagen)

Definieren Sie Workflow-Auslöser, Zustandsübergänge, Fehlerbehebung, menschliche Entscheidungspunkte und Audit-Ereignisse. Workflow-Definitionen bleiben von Aufgaben- und Genehmigungsbefugnissen getrennt.

## Architektur

Anwendungsspezifische Konfiguration, Schnittstellen und Integrationen gehören hierher. Gemeinsame Open-Source-Core-Komponenten bleiben unabhängig versioniert und werden über den zentralen [Core-Katalog](../Core/README.md) referenziert, statt in dieses Modul kopiert zu werden.

## Bestehende Arbeiten

Das persönliche NextLife-Repository enthält einen [bestehenden NextFlow-Anwendungsarbeitsbereich](https://github.com/muratdelen/NextLife/tree/main/apps/NextFlow). Er dient als Referenz für spätere Bewertung und Migration; **sein Quellcode und seine Konfiguration wurden noch nicht hierher kopiert**. Prüfen Sie Abhängigkeiten, Lizenzen, Datenschutz und Geheimnisse vor jeder Migration.

**Status:** Nur Dokumentationsgerüst; dieses Repository enthält noch keine migrierte Anwendungsimplementierung.
