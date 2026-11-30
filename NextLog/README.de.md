# NextLog

> Lokaler Stand (30. November 2026): NextLife-Oberfläche, NextRole und NextSupport wurden migriert; NextLog nutzt den festgelegten Core als eigenes Paket. Die Module werden unabhängig mit gemeinsamem NextID-Login betrieben. Harran-Konfiguration liegt ausschließlich in NextConfig/harran.edu.tr. Andere Migrationen stehen im Modulkatalog; keine Produktionsumstellung.

[English](README.md) · [Deutsch](README.de.md) · [Türkçe](README.tr.md) · [العربية](README.ar.md)

> **Lokalisierungsstandard:** Englisch ist die maßgebliche Standard- und Ausweichsprache; Deutsch, Türkisch und Arabisch sind obligatorische auswählbare Übersetzungen. Bestehende zusätzliche Sprachen können beibehalten werden. Siehe [HCC-Richtlinie](https://github.com/human-centered-computing/.github/blob/main/POLICIES.md#10-multilingual-and-universal-design).

## Zweck

NextLog ist der NextLife-Anwendungsarbeitsbereich für Anwendungsprotokolle, betriebliche Telemetrie, Fehleruntersuchung und Erfassung von Sicherheitsereignissen.

## Entwurfs- und Abnahmekriterien (vorgeschlagen)

Definieren Sie strukturierte Ereignisse, Schwärzung sensibler Daten, Aufbewahrung und Zugriff nach dem Prinzip der geringsten Rechte. Betriebsprotokolle sind von unabhängigen Audit-Nachweisen zu unterscheiden.

## Architektur

Anwendungsspezifische Konfiguration, Schnittstellen und Integrationen gehören hierher. Gemeinsame Open-Source-Core-Komponenten bleiben unabhängig versioniert und werden über den zentralen [Core-Katalog](../Core/README.md) referenziert, statt in dieses Modul kopiert zu werden.

## Bestehende Arbeiten

Das persönliche NextLife-Repository enthält einen [bestehenden NextLog-Anwendungsarbeitsbereich](https://github.com/muratdelen/NextLife/tree/main/apps/NextLog). Er dient als Referenz für spätere Bewertung und Migration; **sein Quellcode und seine Konfiguration wurden noch nicht hierher kopiert**. Prüfen Sie Abhängigkeiten, Lizenzen, Datenschutz und Geheimnisse vor jeder Migration.

**Status:** Nur Dokumentationsgerüst; dieses Repository enthält noch keine migrierte Anwendungsimplementierung.
