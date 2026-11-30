# NextDeveloper

[English](README.md) · [Deutsch](README.de.md) · [Türkçe](README.tr.md) · [العربية](README.ar.md)

> **Lokalisierungsstandard:** Englisch ist die maßgebliche Standard- und Ausweichsprache; Deutsch, Türkisch und Arabisch sind obligatorische auswählbare Übersetzungen. Bestehende zusätzliche Sprachen können beibehalten werden. Siehe [HCC-Richtlinie](https://github.com/human-centered-computing/.github/blob/main/POLICIES.md#10-multilingual-and-universal-design).

## Repository und Modulabhängigkeiten

- **Eigenständiges Produkt-Repository:** [NextDeveloper](https://github.com/human-centered-computing/nextdeveloper)
- [Framework-Repository-Katalog](../README.de.md)

**Verbundene Module und Repositories (Entwurfsreferenzen, kein Nachweis laufender Integrationen):**

- [NextCode](https://github.com/human-centered-computing/nextcode) · [Framework-Spezifikation](../NextCode/README.de.md)
- [NextAI](https://github.com/human-centered-computing/nextai) · [Framework-Spezifikation](../NextAI/README.de.md)
- [NextProject](https://github.com/human-centered-computing/nextproject) · [Framework-Spezifikation](../NextProject/README.de.md)
- [NextContribution](https://github.com/human-centered-computing/nextcontribution) · [Framework-Spezifikation](../NextContribution/README.de.md)
- [NextAudit](https://github.com/human-centered-computing/nextaudit) · [Framework-Spezifikation](../NextAudit/README.de.md)
- [NextResult](https://github.com/human-centered-computing/nextresult) · [Framework-Spezifikation](../NextResult/README.de.md)
- [NextRoadmap](https://github.com/human-centered-computing/nextroadmap)

## Zweck

NextDeveloper ist die geplante unabhängige, quelloffene, menschenzentrierte Softwarefabrik von Human-Centered Computing. Sie koordiniert menschliche, KI-gestützte und hybride Entwicklung, statt die Quell-Repositories der erstellten Produkte zu besitzen. Dieser NextLife-Arbeitsbereich definiert die Beziehung zum übergeordneten Framework.

## Architektur

Anwendungsspezifische Konfiguration, Schnittstellen und Integrationen gehören hierher. Gemeinsame Open-Source-Core-Komponenten bleiben unabhängig versioniert und werden über den zentralen [Core-Katalog](../Core/README.md) referenziert, statt in dieses Modul kopiert zu werden.

## Umfang der Fabrik

- Modularer Java/Spring-Boot-Kern und anbieterneutrale Aufgaben-, Akteurs-, Rollen- und Nachweisverträge; dauerhafte Workflows (Temporal als Kandidat), isolierte Ausführung und ausdrückliche menschliche Genehmigung.
- Separate Anbieteradapter (Codex, andere kommerzielle oder lokale Modelle) mit Fähigkeits-, Datenschutz-, Kosten- und Sicherheitsrichtlinien. NextAI bleibt der geplante gemeinsame Integrationsdienst.
- Zwei Produktionspfade: native Entwicklung und Open-Source-Anpassung unter Wahrung des Upstream. Unabhängiger Entwurf, Tests, Sicherheit und Review; Autoren dürfen ihre eigene Arbeit nicht genehmigen.
- Zunächst GitHub Projects/Issues für Projektkoordination und Repositories/PRs/Actions für Quellcode und Lieferung verwenden. Anbieterneutrale Schnittstellen für NextProject, NextCode und lokale Wiederherstellung erhalten; die erzeugten Anwendungen dürfen zur Laufzeit nicht von der Fabrik abhängen.
- Geprüfte menschliche Beitragsnachweise für NextContribution und unabhängige Audit-Aufzeichnungen für NextAudit erfassen; tatsächlichen Nutzen über NextResult bewerten. Commits oder KI-Nutzung nicht mit menschlichem Wert gleichsetzen.

Die eigene Implementierung der Fabrik soll im separaten Organisations-Repository `human-centered-computing/nextdeveloper` liegen. Produkt-Repositories bleiben unabhängig. Siehe [Entwicklungsarchitektur](../docs/software-factory-architecture.md).

## Bestehende Arbeiten

Das persönliche NextLife-Repository enthält einen [bestehenden NextDeveloper-Anwendungsarbeitsbereich](https://github.com/muratdelen/NextLife/tree/main/apps/NextDeveloper). Er dient als Referenz für spätere Bewertung und Migration; **sein Quellcode und seine Konfiguration wurden noch nicht hierher kopiert**. Prüfen Sie Abhängigkeiten, Lizenzen, Datenschutz und Geheimnisse vor jeder Migration.

**Status:** Nur Dokumentationsgerüst; dieses Repository enthält noch keine migrierte Anwendungsimplementierung.
