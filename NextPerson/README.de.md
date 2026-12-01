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

**NextPerson ist das eigenständige NextLife-Modul, in dem alle Informationen über eine Person zusammengeführt werden.** Es ist die zentrale, personenzentrierte Informations- und Zugangsstelle für autorisierte Institutionen, Dienste und Module, nicht nur ein Basisprofil oder Verzeichnis.

## Informationsumfang (Entwurf)

- Alle über autorisierte Quellen zugänglichen personenbezogenen Informationen: Basisprofil und Beziehungen, institutionelle Mitgliedschaften, Bildung, Beschäftigung, Aufgaben, Projekte, Beiträge, Dokumente, Rückmeldungen, Diensthistorie und weitere relevante Fachdaten. Die Liste ist erweiterbar; keine Kategorie wird standardmäßig erhoben oder offengelegt.
- Nach Authentifizierung durch NextID und entsprechender Autorisierung kann die Person ihre verfügbaren eigenen Informationen an einer Stelle einsehen. Delegierter oder institutioneller Zugriff bleibt auf den genehmigten Zweck und die genehmigten Felder beschränkt.
- NextPerson führt verteilte Datensätze anhand verifizierter Personenreferenzen zusammen. Falls zeitgesteuerte Erhebung oder Speicherung erforderlich ist, werden genehmigte Quellschnittstellen (gegebenenfalls NextIntegration/NextCollect) genutzt. Quellenverantwortung, Herkunft, Aktualität und Berichtigungswege bleiben erhalten. Nur begründete Informationen werden gespeichert; Anmeldedaten verbleiben in NextID, maßgebliche Fachdaten in den Quellsystemen.
- Beide NextID-Betriebsmodelle werden unterstützt: gemeinsam für mehrere Institutionen oder institutionseigen. Verifizierte, aussteller- und mandantenbezogene Kennungen und Zuordnungen statt vermuteter globaler Kennungen oder Namens-/E-Mail-Übereinstimmungen; keine unbefugte institutionsübergreifende Offenlegung.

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
