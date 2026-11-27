# Core — Gemeinsame NextLife-Komponenten

[English](README.md) · [Deutsch](README.de.md) · [Türkçe](README.tr.md) · [العربية](README.ar.md)

> **Lokalisierungsstandard:** Englisch ist die maßgebliche Standard- und Ausweichsprache; Deutsch, Türkisch und Arabisch sind obligatorische auswählbare Übersetzungen. Bestehende zusätzliche Sprachen können beibehalten werden. Siehe [HCC-Richtlinie](https://github.com/human-centered-computing/.github/blob/main/POLICIES.md#10-multilingual-and-universal-design).

## Zweck

Dieses Verzeichnis ist der **versionsgebundene Integrationskatalog** für wiederverwendbare NextLife-Core-Komponenten. Core-Projekte werden weiterhin unabhängig in ihren ursprünglichen Repositories gewartet. Drei Komponenten sind nun als **Git-Submodule** unter `Core/` verknüpft, sodass ein autorisierter rekursiver Checkout des Quellcodes ohne Duplizierung oder Umschreibung ihrer Historie möglich ist. Ein Submodul ist **keine physische Quellcode-Kopie in diesem Repository**, keine Bereitstellung, kein getestetes Release und keine Lizenzgewährung.

## Verknüpfte Komponenten (Quellrevisionen am 27. Oktober 2026 festgelegt)

| Pfad | Quellrepository | Fixierter Commit | Umfang / Grenzen |
| --- | --- | --- | --- |
| [`Core/NextID-Core`](./NextID-Core) | [muratdelen/NextID-Core](https://github.com/muratdelen/NextID-Core) | [`8ec0daff8187`](https://github.com/muratdelen/NextID-Core/commit/8ec0daff818713f106ebbd816581fbe6358f2557) | Öffentlicher Keycloak-basierter Upstream-Fork; Apache-2.0; umfangreich (>12.000 Quelldateien); Upstream-Lizenzen und -Namensnennungen erhalten; gilt nicht als nativer NextLife-Code. |
| [`Core/NextRole-Core`](./NextRole-Core) | [muratdelen/NextRole-Core](https://github.com/muratdelen/NextRole-Core) | [`11fb66ece3e6`](https://github.com/muratdelen/NextRole-Core/commit/11fb66ece3e6b6f5ecc51cab05521f5619d61b56) | Frühes Projekt nur mit README; Quelle meldet ausdrücklich keine ausgewählte Open-Source-Lizenz; nicht als lizenzierte Software weiterverbreiten. |
| [`Core/NextLog-Core`](./NextLog-Core) | [muratdelen/NextLog-Core](https://github.com/muratdelen/NextLog-Core) | [`f8b19a813c41`](https://github.com/muratdelen/NextLog-Core/commit/f8b19a813c419a636af01ccd95b5c187473301f2) | Privates Spring-Boot-Logging-/Audit-Backend; Checkout erfordert separate Upstream-Berechtigung; Entwicklungs-Compose/-Konfiguration enthält Demo-/Standardzugangsdaten und deaktivierte Sicherheitsflags der Benutzer-API. Keine Bereitstellung oder Kopie von Geheimnissen ohne Sicherheitsprüfung. |

Diese Referenzen wurden als *Quell-Snapshots* gewählt, nicht als genehmigte Produktionsversionen. Neue Upstream-Commits **aktualisieren Submodule nicht automatisch**.

## Checkout

Mit Submodulen klonen (Git-Zugangsdaten müssen Zugriff auf private Repositories erlauben, insbesondere `NextLog-Core`):

```bash
git clone --recurse-submodules https://github.com/human-centered-computing/nextlife-framework.git
```

Für einen bestehenden Clone:

```bash
git submodule update --init --recursive
git submodule status
```

Die normale GitHub-Ansicht zeigt möglicherweise nur den Commit-Link des Submoduls, nicht dessen Inhalte. Quelldateien werden erst nach Initialisierung der Submodule unter `Core/<name>/` ausgecheckt.

## Sicherheit, Lizenzierung und Integrationsgrenzen

1. **Die AGPL-3.0-Lizenz des übergeordneten Repositories lizenziert diese unabhängigen Upstream-Komponenten nicht automatisch neu.** Tatsächliche Upstream-Lizenzen, Hinweise, Rechte und Autorschaft erhalten. Insbesondere enthält NextID Apache-2.0-Keycloak-Material und für NextRole ist **keine** Open-Source-Lizenz ausgewählt.
2. **Keine automatische Ausführung oder Bereitstellung.** Der NextLog-Quellcode enthält nur für Entwicklung vorgesehene Datenbank-/API-Schlüssel-Standardwerte und permissive Sicherheitsschalter. Verwaltete Geheimnisse, genehmigte Identitätseinstellungen, minimale Rechte, Netzwerkbeschränkungen und Prüfung vor einem extern erreichbaren Pilotprojekt verwenden.
3. Umgebungsspezifische Daten, Realm-Exporte, Zugangsdaten, sensible Logs und generierte Artefakte außerhalb der Versionskontrolle halten.
4. Vor jeder Anwendungsintegration Sicherheit, Lieferkette, Abhängigkeitslizenzen, Schnittstellen, Tests, Quellrevision und Kompatibilität prüfen. Anwendungsversionsbindungen und Verantwortlichkeit dokumentieren.
5. Private Submodule sind ohne die entsprechende Berechtigung zum privaten Repository nicht zugänglich; Veröffentlichung des Eltern-Repositories veröffentlicht oder lizenziert sie nicht.
6. Andere `Next*-Core`-Repositories sind derzeit mögliche Upstream-Quellen und **wurden nicht verknüpft oder kopiert**.

## Status

**Drei Git-Submodulreferenzen integriert; keine vollständigen Quellbäume in diesem Repository eingebettet.** Durch diese Änderung erfolgten weder CI-Konfiguration noch Produktionsdienst, Integrationstests oder Keycloak-/NextLog-Bereitstellung. Dieser Katalog ersetzt den früheren reinen Dokumentationsstatus.

[NextLife-Haupt-README](../README.md)
