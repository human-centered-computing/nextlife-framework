# NextView

[English](README.md) · [Deutsch](README.de.md) · [Türkçe](README.tr.md) · [العربية](README.ar.md)

> **Lokalisierungsstandard:** Englisch ist die maßgebliche Standard- und Ausweichsprache; Deutsch, Türkisch und Arabisch sind obligatorische auswählbare Übersetzungen. Bestehende zusätzliche Sprachen können beibehalten werden. Siehe [HCC-Richtlinie](https://github.com/human-centered-computing/.github/blob/main/POLICIES.md#10-multilingual-and-universal-design).

## Repository und Modulabhängigkeiten

- **Eigenständiges Produkt-Repository:** [NextView](https://github.com/human-centered-computing/nextview)
- [Framework-Repository-Katalog](../README.de.md)

**Verbundene Module und Repositories (Entwurfsreferenzen, kein Nachweis laufender Integrationen):**

- [NextRole](https://github.com/human-centered-computing/nextrole) · [Framework-Spezifikation](../NextRole/README.de.md)
- [NextData](https://github.com/human-centered-computing/nextdata) · [Framework-Spezifikation](../NextData/README.de.md)
- [NextReport](https://github.com/human-centered-computing/nextreport) · [Framework-Spezifikation](../NextReport/README.de.md)
- [NextResult](https://github.com/human-centered-computing/nextresult) · [Framework-Spezifikation](../NextResult/README.de.md)

## Zweck

NextView ist der NextLife-Anwendungsarbeitsbereich für wiederverwendbare Benutzeroberflächen, Dashboards und Informationsdarstellung.

## Entwurfs- und Abnahmekriterien (vorgeschlagen)

Definieren Sie barrierefreie, responsive und lokalisierte Oberflächenkomponenten, Tastaturnavigation und berechtigungsbewusste Darstellung. Sichtbarkeit in der Oberfläche ersetzt keine serverseitige Autorisierung.

## Architektur

Anwendungsspezifische Konfiguration, Schnittstellen und Integrationen gehören hierher. Gemeinsame Open-Source-Core-Komponenten bleiben unabhängig versioniert und werden über den zentralen [Core-Katalog](../Core/README.md) referenziert, statt in dieses Modul kopiert zu werden.

## Bestehende Arbeiten

Das persönliche NextLife-Repository enthält einen [bestehenden NextView-Anwendungsarbeitsbereich](https://github.com/muratdelen/NextLife/tree/main/apps/NextView). Er dient als Referenz für spätere Bewertung und Migration; **sein Quellcode und seine Konfiguration wurden noch nicht hierher kopiert**. Prüfen Sie Abhängigkeiten, Lizenzen, Datenschutz und Geheimnisse vor jeder Migration.

**Status:** Nur Dokumentationsgerüst; dieses Repository enthält noch keine migrierte Anwendungsimplementierung.
