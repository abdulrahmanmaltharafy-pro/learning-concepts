# Learning Concepts

Personal engineering study notes, taught as **scoped lessons** rather than link dumps. Each technology has its own workspace with a mission, a roadmap, lessons, a glossary and curated sources. Lessons are self-contained HTML: read them in a browser, answer the retrieval questions, then build the exercise.

The repository is public so the material can be read and shared. It is a learning record, not a library or a product.

## Workspaces

| Workspace | Topic | Lesson language |
|---|---|---|
| [`technologies/camel/`](technologies/camel/) | Apache Camel 4.22.3 LTS, Java 21, Spring Boot, Karavan (from Phase 10) — production integration engineering | Arabic prose, English technical terms |
| [`technologies/django/`](technologies/django/) | Django backend development, learned by contrast with ASP.NET Core | English |
| [`docker_learning/`](docker_learning/) | Docker and container fundamentals | Arabic (RTL) |

## How a workspace is organized

```text
technologies/<name>/
├── MISSION.md          why this topic, success criteria, constraints
├── ROADMAP.md          phases, gates, version pins, project build order
├── AGENTS.md           topic-specific teaching rules
├── GLOSSARY.md         approved terminology
├── RESOURCES.md        annotated, official-first sources
├── NOTES.md            learner preferences and open decisions
├── lessons/            numbered, standalone HTML lessons
├── assets/             shared stylesheet, quiz widget, theme toggle, diagrams
├── learning-records/   decision-grade notes on what was learned or corrected
└── reference/          printable cheat sheets (created when earned)
```

## Opening a lesson

Lesson files use relative links for CSS, scripts and diagrams, so open them directly from a local checkout:

```bash
git clone https://github.com/abdulrahmanmaltharafy-pro/learning-concepts.git
```

Then open any file under `technologies/*/lessons/*.html` in a browser. The theme is dark by default.

Interactive diagram sources live in `.archify/` at the repository root; the lessons link to them, and exported SVGs sit in each workspace's `assets/diagrams/`.

## Conventions

- **Lesson prose follows the workspace's language**, but technical terms, identifiers, APIs, URIs and code stay in English and are never translated.
- **No topic is marked complete because a page was generated.** Completion requires a demonstrated exercise; status lives in each `ROADMAP.md`.
- **Versions are pinned and verified against official sources** before being used in a lesson (see `ROADMAP.md` in each workspace).
- **Global rules** for all workspaces are in [`AGENTS.md`](AGENTS.md); nested workspace rules take precedence inside their own folder.

## Status

Both lesson sets are in progress. Current entry points:

- Camel: [Lesson 0002 — Sync, Async and When a Broker Is the Whole Answer](technologies/camel/lessons/0002-sync-async-and-brokers.html)
- Django: see [the workspace README](technologies/django/README.md) for the current lesson.
