# Core – NextLife

[English](README.md) · [Türkçe](README.tr.md) · [Deutsch](README.de.md) · [العربية](README.ar.md)

> Diese Zusammenfassung ist ein noch zu prüfender Übersetzungsentwurf, keine vollständige Übersetzung. Maßgeblich für Details und Abnahmekriterien ist die [englische Quelle](README.md).

Versionsfixierter Integrationskatalog für NextLife-Core-Komponenten; keine Quellkopie, Bereitstellung oder Lizenzgewährung. Drei Submodule am 27.10.2026: NextID-Core (Keycloak, Apache-2.0), NextRole-Core (nur README, keine gewählte Open-Source-Lizenz), NextLog-Core (privat; gesonderte Zugriffsrechte und unsichere Entwicklungsdefaults). Neue Upstream-Commits werden nicht automatisch übernommen.

Clone mit `git clone --recurse-submodules https://github.com/human-centered-computing/nextlife-framework.git` oder `git submodule update --init --recursive`, `git submodule status`. Keine automatische AGPL-Neulizenzierung; Lizenzen bewahren, Geheimnisse und Live-Daten aus Git, Sicherheit, Abhängigkeiten, Schnittstellen, Kompatibilität und Tests vor Integration prüfen. Drei Verweise, keine vollständigen Quellbäume oder laufenden Dienste.

## Verweise aus dem Original

- [`Core/NextID-Core`](./NextID-Core)
- [muratdelen/NextID-Core](https://github.com/muratdelen/NextID-Core)
- [`8ec0daff8187`](https://github.com/muratdelen/NextID-Core/commit/8ec0daff818713f106ebbd816581fbe6358f2557)
- [`Core/NextRole-Core`](./NextRole-Core)
- [muratdelen/NextRole-Core](https://github.com/muratdelen/NextRole-Core)
- [`11fb66ece3e6`](https://github.com/muratdelen/NextRole-Core/commit/11fb66ece3e6b6f5ecc51cab05521f5619d61b56)
- [`Core/NextLog-Core`](./NextLog-Core)
- [muratdelen/NextLog-Core](https://github.com/muratdelen/NextLog-Core)
- [`f8b19a813c41`](https://github.com/muratdelen/NextLog-Core/commit/f8b19a813c419a636af01ccd95b5c187473301f2)
- [NextLife main README](../README.md)