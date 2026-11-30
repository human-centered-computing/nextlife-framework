# NextPerson

[English](README.md) · [Deutsch](README.de.md) · [Türkçe](README.tr.md) · [العربية](README.ar.md)

> **Lokalisierungsstandard:** Englisch ist die maßgebliche Standard- und Ausweichsprache; Deutsch, Türkisch und Arabisch sind obligatorische auswählbare Übersetzungen. Bestehende zusätzliche Sprachen können beibehalten werden. Siehe [HCC-Richtlinie](https://github.com/human-centered-computing/.github/blob/main/POLICIES.md#10-multilingual-and-universal-design).

## Repository und Modulabhängigkeiten

- **Eigenständiges Produkt-Repository:** [NextPerson](https://github.com/human-centered-computing/next-person)
- [Framework-Repository-Katalog](../README.de.md)

**Verbundene Module und Repositories (Entwurfsreferenzen, kein Nachweis laufender Integrationen):**

- [NextID](https://github.com/human-centered-computing/nextid) · [Framework-Spezifikation](../NextID/README.de.md)
- [NextRole](https://github.com/human-centered-computing/nextrole) · [Framework-Spezifikation](../NextRole/README.de.md)
- [NextIntegration](https://github.com/human-centered-computing/nextintegration) · [Framework-Spezifikation](../NextIntegration/README.de.md)
- [NextOrg](https://github.com/human-centered-computing/nextorg) · [Framework-Spezifikation](../NextOrg/README.de.md)
- [NextLog](https://github.com/human-centered-computing/nextlog) · [Framework-Spezifikation](../NextLog/README.de.md)
- [NextConfig](https://github.com/human-centered-computing/nextconfig)

## Zweck

NextPerson ist ein eigenständiges NextLife-Anwendungsmodul für Personenprofile, Beziehungen zwischen Personen und datenschutzgerechte Personendatensätze. Es bietet eine integrierte, berechtigungsabhängige Sicht auf eine Person, indem es Informationen aus autorisierten internen und externen Diensten wie Studierenden- und Personalinformationssystemen verbindet.

## Identitäts- und Dienstintegration (vorgeschlagen)

- **NextID:** authentifiziert Konten und verwaltet Anmeldedaten und Sitzungen. NextPerson verwaltet Personendatensätze unabhängig vom Kontolebenszyklus; eine Person kann auch ohne NextID-Konto existieren. Datensätze werden über eine explizite Zuordnung mit verifizierten NextID-Subjektkennungen verknüpft, nicht anhand vermuteter Namens- oder E-Mail-Übereinstimmungen.
- **NextIntegration:** unterstützt autorisierte, versionierte Verbindungen zu Quellsystemen. NextPerson führt nur die für einen definierten Zweck notwendigen Daten zusammen und dokumentiert Quelle, Aktualität und Verifizierungsstatus.
- **NextRole / NextOrg:** bleiben für Autorisierungsrichtlinien bzw. institutionelle Mitgliedschaften und Organisationsstrukturen zuständig. Die integrierte Personensicht selbst gewährt weder Zugriff noch Rollen.
- **Datenverantwortung:** maßgebliche Datensätze verbleiben möglichst im Quellsystem. Berechtigungsgeprüfter Abruf ist vorzuziehen; nur begründete Attribute dürfen mit dokumentierter Rechtsgrundlage, Aktualitäts-, Aufbewahrungs- und Berichtigungsregeln kopiert oder zwischengespeichert werden. Mehrdeutige Personendatensätze nicht stillschweigend zusammenführen. Sichtbarkeit zweck- und rollenbezogen beschränken, Zugriffe und Berichtigungen protokollieren und berechtigten Personen die Anfechtung unrichtiger Angaben ermöglichen.

## Entwurfs- und Abnahmekriterien (vorgeschlagen)

Definieren Sie Datenminimierung, Einwilligung oder Rechtsgrundlage, Profilsichtbarkeit, Berichtigung und Trennung von Authentifizierungsdaten.

## Architektur

Anwendungsspezifische Konfiguration, Schnittstellen und Integrationen gehören hierher. Gemeinsame Open-Source-Core-Komponenten bleiben unabhängig versioniert und werden über den zentralen [Core-Katalog](../Core/README.md) referenziert, statt in dieses Modul kopiert zu werden.

## Bestehende Arbeiten

Das persönliche NextLife-Repository enthält einen [bestehenden NextPerson-Anwendungsarbeitsbereich](https://github.com/muratdelen/NextLife/tree/main/apps/NextPerson). Er dient als Referenz für spätere Bewertung und Migration; **sein Quellcode und seine Konfiguration wurden noch nicht hierher kopiert**. Prüfen Sie Abhängigkeiten, Lizenzen, Datenschutz und Geheimnisse vor jeder Migration.

**Status:** Nur Dokumentationsgerüst; dieses Repository enthält noch keine migrierte Anwendungsimplementierung.
