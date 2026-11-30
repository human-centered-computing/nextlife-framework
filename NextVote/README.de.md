# NextVote — Gruppenbefragung und kollektive Entscheidungen

[English](README.md) · [Deutsch](README.de.md) · [Türkçe](README.tr.md) · [العربية](README.ar.md)

> **Lokalisierungsstandard:** Englisch ist die maßgebliche Standard- und Ausweichsprache; Deutsch, Türkisch und Arabisch sind obligatorische auswählbare Übersetzungen. Bestehende zusätzliche Sprachen können beibehalten werden. Siehe [HCC-Richtlinie](https://github.com/human-centered-computing/.github/blob/main/POLICIES.md#10-multilingual-and-universal-design).

## Repository und Modulabhängigkeiten

- **Eigenständiges Produkt-Repository:** [NextVote](https://github.com/human-centered-computing/nextvote)
- [Framework-Repository-Katalog](../README.de.md)

**Verbundene Module und Repositories (Entwurfsreferenzen, kein Nachweis laufender Integrationen):**

- [NextID](https://github.com/human-centered-computing/nextid) · [Framework-Spezifikation](../NextID/README.de.md)
- [NextRole](https://github.com/human-centered-computing/nextrole) · [Framework-Spezifikation](../NextRole/README.de.md)
- [NextResult](https://github.com/human-centered-computing/nextresult) · [Framework-Spezifikation](../NextResult/README.de.md)
- [NextForm](https://github.com/human-centered-computing/nextform) · [Framework-Spezifikation](../NextForm/README.de.md)

## Zweck

NextVote ist als NextLife-Anwendung für **strukturierte Informationen von einer definierten Gruppe** und, wo angemessen, für **Abstimmungen und berechtigte Entscheidungen bestimmter Personen oder Gruppen** vorgesehen. Zwei Modi sind zu unterscheiden:

1. **Gruppeninformation / Konsultation:** Befragungen, Bedarfserhebungen, gemeinsame Fragen und Erfahrungen sowie menschenzentrierte Wirkungsmessungen einer definierten Personengruppe. Eine Umfrage allein ist **keine rechtsverbindliche Abstimmung**.
2. **Abstimmung / Entscheidung:** Befragung abstimmungsberechtigter Menschen zu klar definierten Optionen und Regeln. Zuständigkeit, Teilnahmekreis, Entscheidungswirkung, Quorum, Stimmgeheimnis, Überprüfbarkeit und Einspruch müssen vorab geklärt sein.

## Abgrenzung und Datenfluss

| Aufgabe | Modul |
| --- | --- |
| Individuelles Anliegen, Vorschlag oder persönliche Wirkungsangabe | [NextVoice](../NextVoice/README.de.md) |
| Gemeinsame Fragen an eine definierte Gruppe | **NextVote — Gruppenbefragung** |
| Berechtigte Abstimmung oder Entscheidung | **NextVote — Abstimmungsmodus** |
| Evidenz aus individuellen und Gruppenangaben zusammen mit Maßnahmen prüfen | [NextResult](../NextResult/README.de.md) |

Vorher-Nachher-Befragungen können auch im Informationsmodus stattfinden. Grundgesamtheit, Auswahl, Ausfälle, Fragebogenversion und Verzerrungen müssen dokumentiert werden; eine nicht repräsentative Gruppe darf nicht als repräsentativ bezeichnet werden.

## Recht, Datenschutz und KI

Gruppendaten und geheime Stimmabgaben brauchen unterschiedliche Schutzmechanismen. Wo Stimmgeheimnis gilt, dürfen Präferenzen nicht mit identifizierbaren NextVoice-Daten verknüpft werden. Auch kleine Gruppen und öffentliche Ergebnisse bergen Rückschlussrisiken.

Vorgesehene Felder: `event_id`, `mode`, Fragen und Version, Zielgruppe, Zuständigkeit, Verfahren, Rechtsgrundlage, Erhebungszeitraum, Nachvollziehbarkeit, Einsprüche, Veröffentlichungsschranken.

KI darf Sprachzugang, Verständlichkeit, Zusammenfassungen und Datenqualitätskontrolle unterstützen. **Menschen verantworten Abstimmungsfragen, Legitimation und Ergebnisse.** Keine automatische Wahlberechtigung oder bindende Entscheidung durch KI.

## Architektur und Stand

Anwendungsspezifische Bestandteile werden hier definiert; gemeinsam genutzte Komponenten bleiben im [Core-Katalog](../Core/README.md). Ein [früheres NextVote-Arbeitsverzeichnis](https://github.com/muratdelen/NextLife/tree/main/apps/NextVote) ist im persönlichen Repository vorhanden. **Die Implementierung wurde nicht übernommen und die vorgeschlagenen Funktionen sind noch nicht als funktionsfähig nachgewiesen.**

[NextResult-Bewertungsmodell](../NextResult/EVALUATION_ALGORITHM.de.md) · [Partizipative Governance](../NextAgora/discussions/participatory-governance/README.de.md)
