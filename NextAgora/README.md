# NextAgora

[English](README.md) · [Türkçe](README.tr.md) · [Deutsch](README.de.md)

**From ideas to stories, from stories to insights, and from insights to research and action.**

NextAgora is the collaborative thinking and research workspace of NextLife. It brings together ideas, structured discussions, scholarly inquiry, paper drafts, scenarios, and proposals for real-world projects. Its purpose is not just to store suggestions, but to improve them through reasoned dialogue, criticism, documentation, and iterative learning.

## Why the name “Agora”?

In ancient Greek cities, the **agora** was a public gathering place for meetings, civic discussion, exchange, and everyday social life. **NextAgora** brings that idea into the digital world as NextLife's shared space where people and AI systems think together, discuss proposals, document contributions, and develop ideas into research and responsible action. Rather than being just another forum, NextAgora connects structured dialogue with traceable contributions, critical evaluation, and collaborative production.

## Two complementary environments

**NextAgora — the place for inquiry and refinement.** Researchers and contributors propose an idea, identify the human need it addresses, gather evidence, examine legal and ethical implications, debate alternatives, and develop a reasoned hypothesis.

**[Human-Centered Universe](https://github.com/human-centered-computing/human-centered-universe) — the narrative thought laboratory.** Selected NextAgora ideas can be explored as stories, alternative worlds, connected narrative nodes, and observer choices. HCU's existing model links stories through the HUMAN, LIGHT, and DARK centers; it offers a creative way to explore tensions and possible consequences from multiple perspectives.

[**Explore the live Human-Centered Universe**](https://human-centered-computing.github.io/human-centered-universe/) · [Read the HCU project README](https://github.com/human-centered-computing/human-centered-universe/blob/main/README.md)

A story can reveal overlooked assumptions, conflicts, unintended consequences, or new questions. **A fictional outcome is not empirical proof that an idea will work or fail.** Research, prototyping, appropriate safeguards, and real-world evaluation are still required.

## The learning loop

1. **Propose** — document an idea, motivation, anticipated benefits, and open questions in [ideas](ideas/README.md).
2. **Discuss** — capture arguments, counterarguments, evidence, stakeholders, human rights, and ethics in [discussions](discussions/README.md).
3. **Imagine and explore** — where appropriate, transform the question into an HCU story or scenario. Link the specific story or narrative node and describe assumptions.
4. **Reflect** — record what the scenario suggests, including overlooked risks, alternative perspectives, and new questions, in [scenario-reviews](scenario-reviews/README.md).
5. **Return to NextAgora** — revise the original proposal; invite criticism and document changed positions. Repeat the loop when useful.
6. **Develop outputs** — prepare a scholarly article in [article](article/README.md), a technical or organizational implementation plan in [projects](projects/README.md), or both. Experimental validation and peer review remain separate responsibilities.

**The process is iterative, not a one-way pipeline.** Ideas may be revised, rejected, deferred, turned into multiple stories, or developed into multiple independent outputs.

## Workspace map

- [Ideas](ideas/README.md) — proposals and evolving hypotheses.
- [Discussions](discussions/README.md) — reasoned dialogue, evidence, and decision history.
- [Scenario reviews](scenario-reviews/README.md) — documented observations from HCU and other thought experiments.
- [Article](article/README.md) — canonical workspace for writing and reviewing scientific articles, with one directory per manuscript.
- [Papers](papers/README.md) — legacy research documentation; new manuscripts are developed in Article.
- [Projects](projects/README.md) — project briefs, prototypes, implementation planning, and evaluation.

## Folder and project documentation standard

Every new directory under **NextAgora** must contain its own `README.md` explaining **what the directory is for**, what belongs there, how it is used, and who maintains it. Link each new directory from the README of its parent folder so it can be discovered without searching GitHub. English is canonical; add `README.tr.md` and `README.de.md` translations when available. Do not leave undocumented or empty directories.

Create **one dedicated directory per project** under [projects](projects/README.md), using a short, unique, lowercase `kebab-case` name (e.g. `projects/citizen-feedback/`). Each project directory starts with a `README.md` based on the [project template](projects/PROJECT_TEMPLATE.md), including its aim, scope, participants, status, related idea/discussion/research/scenario links, and contribution history. Register the project in the [projects index](projects/README.md). Keep idea, discussion, scenario, and paper records in their existing workspaces and cross-link rather than duplicating histories.

**Article standard:** Develop each scientific manuscript under `article/<article-slug>/` with its own descriptive README, a manuscript, supporting references, identified contributors and links to originating topic discussions. Each manuscript is listed in the [article index](article/README.md); findings link back to the topic README. Topic discussion and research precede any optional wider GitHub Discussions phase.

Folder creation, README maintenance, and index updates are manual GitHub operations for now; no automatic directory creation or documentation synchronization is implied.

## Working rules

- Each meaningful idea should have a stable identifier; related discussions, HCU story IDs, paper drafts, and project proposals link back to it.
- Record the originator and actual contributors separately, with evidence where possible; consult [NextContribution](../NextContribution/README.md) for the wider attribution model.
- Preserve competing views, revisions, uncertainty, and reasons for decisions rather than presenting debate as unanimous agreement.
- Cite sources in academic writing. Distinguish speculative narrative insight from tested findings; avoid unsupported claims about effectiveness.
- Private NextAgora material must not be published in public HCU stories without a deliberate review of consent, privacy, intellectual-property rights, and institutional obligations.
- A mature proposal can enter [NextTask](../NextTask/README.md) for implementation tracking, while its discussion and research context remains accessible here to authorized readers.

**Status:** The folders and documentation describe an intended collaboration workflow. Automatic HCU synchronization, publishing, NextTask transfers, and review automation are **not yet implemented**.
