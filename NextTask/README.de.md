# NextTask

[English](README.md) · [Deutsch](README.de.md) · [Türkçe](README.tr.md) · [العربية](README.ar.md)

> **Lokalisierungsstandard:** Englisch ist die maßgebliche Standard- und Ausweichsprache; Deutsch, Türkisch und Arabisch sind obligatorische auswählbare Übersetzungen. Bestehende zusätzliche Sprachen können beibehalten werden. Siehe [HCC-Richtlinie](https://github.com/human-centered-computing/.github/blob/main/POLICIES.md#10-multilingual-and-universal-design).

## Repository und Modulabhängigkeiten

- **Eigenständiges Produkt-Repository:** [NextTask](https://github.com/human-centered-computing/nexttask)
- [Framework-Repository-Katalog](../README.de.md)

**Verbundene Module und Repositories (Entwurfsreferenzen, kein Nachweis laufender Integrationen):**

- [NextID](https://github.com/human-centered-computing/nextid) · [Framework-Spezifikation](../NextID/README.de.md)
- [NextRole](https://github.com/human-centered-computing/nextrole) · [Framework-Spezifikation](../NextRole/README.de.md)
- [NextVoice](https://github.com/human-centered-computing/nextvoice) · [Framework-Spezifikation](../NextVoice/README.de.md)
- [NextProject](https://github.com/human-centered-computing/nextproject) · [Framework-Spezifikation](../NextProject/README.de.md)

## Zweck

NextTask ist der NextLife-Anwendungsarbeitsbereich für Aufgabenzuweisung, Statusverfolgung, Fristen und Teamkoordination.

## Feedback-Integration und Aufgabenteilung

Jedes eingehende Feedback wird hinsichtlich **(1) Antwort**, **(2) operativer Aufgabe** und **(3) institutionellem Transformationsprojekt** bewertet. NextTask verwaltet **nur den operativen Aufgabenpfad**, wenn ein konkreter Auftrag gerechtfertigt ist. Jede Aufgabe verweist auf das auslösende Feedback, die verantwortliche Einheit, Frist, Aktualisierungen und Abschlussnachweise. Falls keine Aufgabe nötig ist, wird der Grund in der ursprünglichen Feedback-Bewertung erfasst, anstatt eine Scheinaufgabe anzulegen.

Wiederkehrende oder strukturelle Probleme können sowohl eine sofortige NextTask-Maßnahme als auch ein längerfristiges Projekt in [NextProject](../NextProject/README.md) erfordern. Ein NextProject-Projekt kann auch verknüpfte Umsetzungsaufgaben erzeugen. Der Abschluss einer Aufgabe schließt das Feedback nicht automatisch ab und beweist keine nachhaltige institutionelle Verbesserung. Feedback-Erfassung und automatische Integrationen bleiben Vorschläge und sind in diesem Repository nicht bereitgestellt.

## Architektur

Anwendungsspezifische Konfiguration, Schnittstellen und Integrationen gehören hierher. Gemeinsame Open-Source-Core-Komponenten bleiben unabhängig versioniert und werden über den zentralen [Core-Katalog](../Core/README.md) referenziert, statt in dieses Modul kopiert zu werden.

## Bestehende Arbeiten

Das persönliche NextLife-Repository enthält einen [bestehenden NextTask-Anwendungsarbeitsbereich](https://github.com/muratdelen/NextLife/tree/main/apps/NextTask). Er dient als Referenz für spätere Bewertung und Migration; **sein Quellcode und seine Konfiguration wurden noch nicht hierher kopiert**. Prüfen Sie Abhängigkeiten, Lizenzen, Datenschutz und Geheimnisse vor jeder Migration.

**Status:** Nur Dokumentationsgerüst; dieses Repository enthält noch keine migrierte Anwendungsimplementierung.
