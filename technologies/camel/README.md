# Apache Camel — Learning Workspace

A structured course from zero Camel experience to production-grade integration engineering: payments, reconciliation, legacy bridges and event flows built with **Camel 4.22.3 LTS, Java 21, Spring Boot 4.1.3**, and — from Phase 10 — **Karavan 4.22.2**.

Camel is taught as what it is: an **embeddable routing and mediation library**, not a broker, ESB or platform. Business rules stay in Spring services; Camel routes decide how messages travel and how they fail.

## Start here

1. Read [`MISSION.md`](MISSION.md) — why this workspace exists and what success looks like.
2. Read [`ROADMAP.md`](ROADMAP.md) — the 12 phases, gates and version pin.
3. Open the current lesson in [`lessons/`](lessons/).

**Current lesson:** [0002 — Sync, Async and When a Broker Is the Whole Answer](lessons/0002-sync-async-and-brokers.html)

**Previous:** [0001 — Why Integration Frameworks Exist](lessons/0001-why-integration-frameworks.html)

## How the course works

- One **self-contained lesson** per session, each tied to a single skill.
- **Lesson prose is Arabic; technical terms stay English.** Terms, identifiers, APIs, URIs and all code are never translated, so what you read here matches the official docs. Workspace documents (this file, `MISSION.md`, `ROADMAP.md`, `AGENTS.md`) stay in English.
- Each lesson opens with a real business scenario, explains the mechanism, shows Java and YAML routes, and ends with retrieval-practice questions plus a design exercise.
- A topic is only marked **Completed** after you demonstrate it — by explaining it or building it. Reading is not completion.
- Comparisons are explicit and use axes. Where Camel has no direct counterpart in your background, the lesson says so instead of inventing one.

## Layout

| Path | What lives there |
|---|---|
| `lessons/` | Numbered, standalone HTML lessons |
| `assets/` | Shared stylesheet, quiz widget, theme toggle, diagram images |
| `learning-records/` | Decision-grade notes on what was learned or corrected |
| `reference/` | Printable cheat sheets (created when the first one is earned) |
| `GLOSSARY.md` | Approved terminology for this workspace |
| `RESOURCES.md` | Annotated trusted sources and communities |
| `NOTES.md` | Learner preferences and open decisions |
| `AGENTS.md` | Camel-specific teaching rules |

`.archify/` at the repository root holds the interactive diagram sources; exported images are mirrored under `assets/diagrams/`.

## Status legend

`Not started` · `Currently learning` · `Delivered — awaiting demonstration` · `Completed` · `Needs revision`
