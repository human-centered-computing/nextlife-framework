# NextAgora

[English](README.md) · [Türkçe](README.tr.md) · [Deutsch](README.de.md)

**Von Ideen zu Geschichten, von Geschichten zu Erkenntnissen – und von Erkenntnissen zu Forschung und Umsetzung.**

NextAgora ist der gemeinsame Denk-, Diskussions- und Forschungsraum innerhalb von NextLife. Ideen, wissenschaftliche Fragen, Artikelentwürfe und Projektvorschläge werden hier gesammelt, kritisch geprüft und gemeinsam weiterentwickelt.

## Warum der Name „Agora“?

In antiken griechischen Städten war die **Agora** ein öffentlicher Treffpunkt für Versammlungen, gesellschaftliche Debatten, Austausch, Handel und das tägliche Leben. **NextAgora** überträgt diesen Gedanken in die digitale Welt von NextLife: einen gemeinsamen Raum, in dem Menschen und KI-Systeme zusammen nachdenken, Vorschläge diskutieren, Beiträge dokumentieren und Ideen zu wissenschaftlicher Forschung oder verantwortungsvoll umsetzbaren Projekten weiterentwickeln. Anders als in einem gewöhnlichen Forum bleiben Begründungen, Gegenpositionen und Beiträge nachvollziehbar festgehalten.

## Zwei sich ergänzende Umgebungen

**NextAgora – Ort für Diskussion und Weiterentwicklung.** Vorschläge werden begründet, kontrovers diskutiert, anhand von Quellen geprüft und unter rechtlichen sowie ethischen Gesichtspunkten überarbeitet.

**[Human-Centered Universe](https://github.com/human-centered-computing/human-centered-universe) – narratives Gedankenlabor.** Ausgewählte Ideen lassen sich als Geschichten, alternative Szenarien, verknüpfte Erzählknoten und Entscheidungen von Beobachtenden erkunden. Die dortigen Zentren HUMAN, LIGHT und DARK ermöglichen unterschiedliche Blickwinkel auf denkbare Konsequenzen.

[**Human-Centered Universe online erkunden**](https://human-centered-computing.github.io/human-centered-universe/) · [Projektbeschreibung lesen](https://github.com/human-centered-computing/human-centered-universe/blob/main/README.md)

Aus Geschichten können übersehene Voraussetzungen, Konflikte und neue Fragen hervorgehen. **Eine fiktive Entwicklung beweist jedoch nicht, dass eine Idee in der Wirklichkeit funktioniert oder scheitert.** Dafür sind Forschung, Prototypen, geeignete Prüfverfahren und empirische Evaluation erforderlich.

## Der iterative Lernkreislauf

1. **Idee formulieren:** Bedarf, Vorschlag und offene Fragen unter [ideas](ideas/README.md) dokumentieren.
2. **Diskutieren:** Belege, Gegenargumente, Betroffene und Alternativen unter [discussions](discussions/README.md) prüfen.
3. **Narrativ erkunden:** Eine geeignete Fragestellung in HCU als Geschichte oder Szenario untersuchen und den betreffenden Erzählknoten verlinken.
4. **Reflektieren:** Risiken, übersehene Gesichtspunkte und neue Fragen unter [scenario-reviews](scenario-reviews/README.md) festhalten.
5. **Zu NextAgora zurückkehren:** Die Idee erneut diskutieren, überarbeiten oder verwerfen.
6. **Ergebnisse erarbeiten:** Wissenschaftliche Artikel unter [article](article/README.de.md), Umsetzungs- und IT-Projekte unter [projects](projects/README.md) oder beides entwickeln.

**Der Prozess ist ein Lernkreislauf und keine einmalige Abfolge.**

## Arbeitsbereiche

- [Ideen](ideas/README.md)
- [Diskussionen](discussions/README.md)
- [Szenarioanalysen](scenario-reviews/README.md)
- [Artikelentwicklung](article/README.de.md) — zentraler Arbeitsbereich für wissenschaftliche Manuskripte; ein Ordner pro Artikel.
- [Bisherige Forschungsdokumentation](papers/README.de.md) — bestehender `papers`-Ordner bleibt erhalten; neue Manuskripte liegen unter `article`.
- [Projekte](projects/README.md)

## Standard für Ordner- und Projektdokumentation

**Jeder neue Ordner unter NextAgora** muss eine eigene `README.md` enthalten. Sie beschreibt **Zweck**, Inhalte, Nutzung und Verantwortliche des Ordners. Jeder neue Ordner wird in der README seines übergeordneten Verzeichnisses verlinkt. Englisch ist die maßgebliche Dokumentationssprache; nach Möglichkeit werden `README.tr.md` und `README.de.md` als Übersetzungen ergänzt. Undokumentierte oder leere Ordner werden nicht angelegt.

**Jedes Projekt** erhält einen eigenen Ordner unter [projects](projects/README.de.md) mit einem kurzen, eindeutigen Namen in Kleinbuchstaben und `kebab-case` (z. B. `projects/citizen-feedback/`). Eine `README.md` auf Basis der [Projektvorlage](projects/PROJECT_TEMPLATE.de.md) erläutert Ziel, Umfang, Verantwortliche, Status, verknüpfte Ideen, Diskussionen, Forschung und Szenarien sowie Beiträge. Neue Projekte werden im [Projektverzeichnis](projects/README.de.md) eingetragen. Ideen und Diskussionen bleiben in ihren jeweiligen Arbeitsbereichen und werden verlinkt statt dupliziert.

**Artikelstandard:** Jeder wissenschaftliche Artikel wird im eigenen Verzeichnis `article/<article-slug>/` mit erklärender README, Manuskript, Quellen, nachgewiesenen Beiträgen und Verweisen auf die Diskussionen seines Ursprungsthemas erarbeitet. Jeder Artikel wird im [Artikelverzeichnis](article/README.de.md) aufgeführt und relevante Ergebnisse werden beim Ursprungsthema verlinkt. Zuerst wird im Themenordner gearbeitet; eine breitere GitHub-Discussions-Runde ist erst bei hinreichender Reife vorgesehen.

Ordner, README-Dateien und Verzeichniseinträge werden derzeit manuell in GitHub angelegt und gepflegt; eine automatische Synchronisierung ist nicht implementiert.

## Grundsätze

- Jede wichtige Idee erhält eine stabile Kennung und Links zu Diskussionen, Geschichten, Artikeln und Projekten.
- Ursprung und spätere Beiträge werden getrennt dokumentiert; siehe [NextContribution](../NextContribution/README.md).
- Abweichende Ansichten, Unsicherheit und Entscheidungen bleiben nachvollziehbar.
- Narrative Überlegungen werden von empirisch überprüften Ergebnissen getrennt.
- Vertrauliche Inhalte werden ohne entsprechende Freigaben nicht in öffentlich zugänglichen HCU-Geschichten veröffentlicht.
- Freigegebene Umsetzungsaufgaben können später über [NextTask](../NextTask/README.md) verfolgt werden.

**Status:** Dokumentations- und Verzeichnisstruktur vorhanden; automatische HCU-Synchronisierung, Veröffentlichung und Projektübertragung sind noch nicht implementiert.
