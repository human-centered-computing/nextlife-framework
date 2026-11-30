# NextRole

[English](README.md) · [Deutsch](README.de.md) · [Türkçe](README.tr.md) · [العربية](README.ar.md)

> **Lokalisierungsstandard:** Englisch ist die maßgebliche Standard- und Ausweichsprache; Deutsch, Türkisch und Arabisch sind obligatorische auswählbare Übersetzungen. Bestehende zusätzliche Sprachen können beibehalten werden. Siehe [HCC-Richtlinie](https://github.com/human-centered-computing/.github/blob/main/POLICIES.md#10-multilingual-and-universal-design).

## Repository und Modulabhängigkeiten

- **Eigenständiges Produkt-Repository:** Noch nicht erstellt
- [Framework-Repository-Katalog](../README.de.md)

**Verbundene Module und Repositories (Entwurfsreferenzen, kein Nachweis laufender Integrationen):**

- [NextID](https://github.com/human-centered-computing/nextid) · [Framework-Spezifikation](../NextID/README.de.md)
- **NextApproval** — Noch nicht erstellt · [Framework-Spezifikation](../NextApproval/README.de.md)
- **NextAudit** — Noch nicht erstellt · [Framework-Spezifikation](../NextAudit/README.de.md)
- [NextPerson](https://github.com/human-centered-computing/next-person) · [Framework-Spezifikation](../NextPerson/README.de.md)

## Zweck

NextRole ist der NextLife-Anwendungsarbeitsbereich für Rollendefinitionen, Rollenzuweisung und rollenbasierte Zugriffskontrolle.

## Entwurfs- und Abnahmekriterien (vorgeschlagen)

Definieren Sie Rollenbereich, Zuweisungsgenehmigung, geringste Rechte, Widerruf und Funktionstrennung. Rollenzuweisungen müssen auditierbar sein.

## Architektur

Anwendungsspezifische Konfiguration, Schnittstellen und Integrationen gehören hierher. Gemeinsame Open-Source-Core-Komponenten bleiben unabhängig versioniert und werden über den zentralen [Core-Katalog](../Core/README.md) referenziert, statt in dieses Modul kopiert zu werden.

## Bestehende Arbeiten

Das persönliche NextLife-Repository enthält einen [bestehenden NextRole-Anwendungsarbeitsbereich](https://github.com/muratdelen/NextLife/tree/main/apps/NextRole). Er dient als Referenz für spätere Bewertung und Migration; **sein Quellcode und seine Konfiguration wurden noch nicht hierher kopiert**. Prüfen Sie Abhängigkeiten, Lizenzen, Datenschutz und Geheimnisse vor jeder Migration.

**Status:** Nur Dokumentationsgerüst; dieses Repository enthält noch keine migrierte Anwendungsimplementierung.
