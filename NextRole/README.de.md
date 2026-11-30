# NextRole

> Lokaler Stand (30. November 2026): NextLife-Oberfläche, NextRole und NextSupport wurden migriert; NextLog nutzt den festgelegten Core als eigenes Paket. Die Module werden unabhängig mit gemeinsamem NextID-Login betrieben. Harran-Konfiguration liegt ausschließlich in NextConfig/harran.edu.tr. Andere Migrationen stehen im Modulkatalog; keine Produktionsumstellung.

[English](README.md) · [Deutsch](README.de.md) · [Türkçe](README.tr.md) · [العربية](README.ar.md)

> **Lokalisierungsstandard:** Englisch ist die maßgebliche Standard- und Ausweichsprache; Deutsch, Türkisch und Arabisch sind obligatorische auswählbare Übersetzungen. Bestehende zusätzliche Sprachen können beibehalten werden. Siehe [HCC-Richtlinie](https://github.com/human-centered-computing/.github/blob/main/POLICIES.md#10-multilingual-and-universal-design).

## Zweck

NextRole ist der NextLife-Anwendungsarbeitsbereich für Rollendefinitionen, Rollenzuweisung und rollenbasierte Zugriffskontrolle.

## Entwurfs- und Abnahmekriterien (vorgeschlagen)

Definieren Sie Rollenbereich, Zuweisungsgenehmigung, geringste Rechte, Widerruf und Funktionstrennung. Rollenzuweisungen müssen auditierbar sein.

## Architektur

Anwendungsspezifische Konfiguration, Schnittstellen und Integrationen gehören hierher. Gemeinsame Open-Source-Core-Komponenten bleiben unabhängig versioniert und werden über den zentralen [Core-Katalog](../Core/README.md) referenziert, statt in dieses Modul kopiert zu werden.

## Bestehende Arbeiten

Das persönliche NextLife-Repository enthält einen [bestehenden NextRole-Anwendungsarbeitsbereich](https://github.com/muratdelen/NextLife/tree/main/apps/NextRole). Er dient als Referenz für spätere Bewertung und Migration; **sein Quellcode und seine Konfiguration wurden noch nicht hierher kopiert**. Prüfen Sie Abhängigkeiten, Lizenzen, Datenschutz und Geheimnisse vor jeder Migration.

**Status:** Nur Dokumentationsgerüst; dieses Repository enthält noch keine migrierte Anwendungsimplementierung.
