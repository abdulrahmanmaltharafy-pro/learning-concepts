# Notes — Learner Preferences and Working Decisions

## Learner profile

- Backend engineer: C#, ASP.NET Core, Java, Spring Boot, SQL, Clean Architecture, DDD, CQRS, RabbitMQ/MassTransit, Docker, Camunda.
- **No Apache Camel experience** (confirmed 2026-12-13). Start from first principles for Camel vocabulary.
- Prefers explicit comparisons to .NET/Spring equivalents, with "no direct equivalent" named where true.

## Presentation

- **Dark theme by default**, every lesson (confirmed 2026-12-13). The toggle may exist; dark is the starting state.
- **Arabic lesson prose, English technical terms** (confirmed 2026-12-13). Explanation, motivation, walkthroughs and exercises are written in Arabic; every technical term, identifier, API name, URI, code block and table heading keyword stays in English — untranslated and wrapped in `.en` or `<code>` so the bidi layout stays stable.
- Workspace documents that the agent reads and maintains (`AGENTS.md`, `MISSION.md`, `ROADMAP.md`, `README.md`, `NOTES.md`, `RESOURCES.md`, `GLOSSARY.md`, learning records) remain in English, so the instruction layer stays unambiguous. Only learner-facing lesson prose is Arabic.
- Wants lessons supported by **realistic business scenarios**, labelled as representative rather than real client facts.
- Wants **useful newsletters and high-quality resources** surfaced, not link dumps.
- Asked to skip re-verification of skills/sources already checked in-session; still never invent APIs or versions.

## Curriculum decisions

- Pin: **Camel 4.22.3 LTS**, Java 21, Spring Boot 4.1.3, Karavan 4.22.2 (2026-12-13).
- Start with integration fundamentals; **do not open Karavan before Phase 10**.
- Lesson 1 is conceptual plus code reading; the first runnable route belongs to Phase 2.
- Business logic in Spring services; Camel routes orchestrate.
- One tightly scoped lesson per session; no advancing without demonstrated understanding.

## Open questions

- Preferred local run style once the lab starts: Maven project in `projects/`, or a standalone JBang script (JBang is not installed yet)?
- Whether to add a runnable Karavan trial in Phase 10 or defer it until the route set is stable.
