# NextAI

[English](README.md) · [Deutsch](README.de.md) · [Türkçe](README.tr.md) · [العربية](README.ar.md)

> **Lokalisierungsstandard:** Englisch ist die maßgebliche Standard- und Ausweichsprache; Deutsch, Türkisch und Arabisch sind obligatorische auswählbare Übersetzungen. Bestehende zusätzliche Sprachen können beibehalten werden. Siehe [HCC-Richtlinie](https://github.com/human-centered-computing/.github/blob/main/POLICIES.md#10-multilingual-and-universal-design).

## Repository und Modulabhängigkeiten

- **Eigenständiges Produkt-Repository:** [NextAI](https://github.com/human-centered-computing/nextai)
- [Framework-Repository-Katalog](../README.de.md)

**Verbundene Module und Repositories (Entwurfsreferenzen, kein Nachweis laufender Integrationen):**

- [NextID](https://github.com/human-centered-computing/nextid) · [Framework-Spezifikation](../NextID/README.de.md)
- [NextRole](https://github.com/human-centered-computing/nextrole) · [Framework-Spezifikation](../NextRole/README.de.md)
- [NextAudit](https://github.com/human-centered-computing/nextaudit) · [Framework-Spezifikation](../NextAudit/README.de.md)
- [NextDeveloper](https://github.com/human-centered-computing/nextdeveloper) · [Framework-Spezifikation](../NextDeveloper/README.de.md)

## Zweck

NextAI ist der NextLife-Anwendungsarbeitsbereich für verantwortungsvolle KI-Dienste, Modellzugriff, Prompts und Workflows mit menschlicher Beteiligung.

## Architektur

Anwendungsspezifische Konfiguration, Schnittstellen und Integrationen gehören hierher. Gemeinsame Open-Source-Core-Komponenten bleiben unabhängig versioniert und werden über den zentralen [Core-Katalog](../Core/README.md) referenziert, statt in dieses Modul kopiert zu werden.

## Bestehende Arbeiten

Das persönliche NextLife-Repository enthält einen [bestehenden NextAI-Anwendungsarbeitsbereich](https://github.com/muratdelen/NextLife/tree/main/apps/NextAI). Er dient als Referenz für spätere Bewertung und Migration; **sein Quellcode und seine Konfiguration wurden noch nicht hierher kopiert**. Prüfen Sie Abhängigkeiten, Lizenzen, Datenschutz und Geheimnisse vor jeder Migration.

**Status:** Nur Dokumentationsgerüst; dieses Repository enthält noch keine migrierte Anwendungsimplementierung.

## NextDeveloper-Integration

NextDeveloper verwaltet zunächst seinen anbieterneutralen Ausführungsvertrag und anbieterspezifische Adapter. NextAI ist der künftige gemeinsame KI-Integrationsdienst; Anbieterverträge dürfen nicht dupliziert und die Fabrik nicht an Codex oder ein anderes Modell gekoppelt werden. Richtlinien zu Fähigkeiten, Datenklassifizierung, Kosten und Zugriff sind außerhalb von Prompts durchzusetzen.
