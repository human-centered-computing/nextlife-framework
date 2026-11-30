# NextID

[English](README.md) · [Deutsch](README.de.md) · [Türkçe](README.tr.md) · [العربية](README.ar.md)

> **Lokalisierungsstandard:** Englisch ist die maßgebliche Standard- und Ausweichsprache; Deutsch, Türkisch und Arabisch sind obligatorische auswählbare Übersetzungen. Bestehende zusätzliche Sprachen können beibehalten werden. Siehe [HCC-Richtlinie](https://github.com/human-centered-computing/.github/blob/main/POLICIES.md#10-multilingual-and-universal-design).

## Zweck

NextID ist der NextLife-Anwendungsarbeitsbereich für zentrale Identität, Authentifizierung, Single Sign-on und Kontolebenszyklus.

## NextPerson-Integration (vorgeschlagen)

[NextPerson](../NextPerson/README.de.md) bleibt ein eigenständiges Modul für Personeninformationen. NextID authentifiziert Konten, verwaltet Anmeldedaten und Sitzungen und stellt verifizierte Identitätszuordnungen bereit; es wird nicht zum maßgeblichen Speicher sämtlicher Personen-, Studierenden- oder Personaldaten. NextPerson integriert autorisierte Quellsystemdatensätze und kann Personen ohne Konto abbilden. Autorisierungsrichtlinien verbleiben bei NextRole, organisatorische Beziehungen bei NextOrg. Dies ist eine Entwurfsgrenze, keine bereitgestellte Integration.

## Entwurfs- und Abnahmekriterien (vorgeschlagen)

Authentifizierung, Identitätslebenszyklus und Föderation sind getrennt von rollenbasierter Autorisierung zu spezifizieren. Bestehende Identitätsanbieter sind vor Auswahl oder Migration zu bewerten.

## Architektur

Anwendungsspezifische Konfiguration, Schnittstellen und Integrationen gehören hierher. Gemeinsame Open-Source-Core-Komponenten bleiben unabhängig versioniert und werden über den zentralen [Core-Katalog](../Core/README.md) referenziert, statt in dieses Modul kopiert zu werden.

## Bestehende Arbeiten

Das persönliche NextLife-Repository enthält einen [bestehenden NextID-Anwendungsarbeitsbereich](https://github.com/muratdelen/NextLife/tree/main/apps/NextID). Er dient als Referenz für spätere Bewertung und Migration; **sein Quellcode und seine Konfiguration wurden noch nicht hierher kopiert**. Prüfen Sie Abhängigkeiten, Lizenzen, Datenschutz und Geheimnisse vor jeder Migration.

**Status:** Nur Dokumentationsgerüst; dieses Repository enthält noch keine migrierte Anwendungsimplementierung.
