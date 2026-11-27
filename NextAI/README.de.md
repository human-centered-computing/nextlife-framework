# NextAI

> Übersetzungsstatus: KI-unterstützter Entwurf, menschliche Sprachprüfung ausstehend.

[English](README.md) · [Türkçe](README.tr.md) · [Deutsch](README.de.md) · [العربية](README.ar.md)

## Zweck
NextAI ist der NextLife-Anwendungsarbeitsbereich für verantwortungsvolle KI-Dienste, Modellzugriff, Prompts und menschlich begleitete Arbeitsabläufe.

## Architektur
Anwendungsspezifische Konfiguration, Schnittstellen und Integrationen gehören hierher. Gemeinsame Open-Source-Core-Komponenten bleiben unabhängig versioniert und werden über den [Core-Katalog](../Core/README.md) referenziert statt kopiert.

## Bestehende Arbeit
Das persönliche NextLife-Repository enthält einen [bestehenden NextAI-Arbeitsbereich](https://github.com/muratdelen/NextLife/tree/main/apps/NextAI) als Referenz für spätere Bewertung und Migration; **Quellcode und Konfiguration wurden nicht hierher kopiert**. Vor Migration Abhängigkeiten, Lizenzen, Datenschutz und Geheimnisse prüfen.

**Status:** Nur Dokumentationsgerüst; keine migrierte Anwendungsimplementierung.

## NextDeveloper-Integration
NextDeveloper besitzt zunächst den anbieterneutralen Ausführungsvertrag und die anbieterspezifischen Adapter. NextAI ist der künftige gemeinsame KI-Integrationsdienst: keine doppelten Verträge oder Bindung an Codex bzw. ein anderes Modell. Fähigkeits-, Datenklassifizierungs-, Kosten- und Zugriffsregeln außerhalb von Prompts durchsetzen.