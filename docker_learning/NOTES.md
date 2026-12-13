# Teaching Notes

## Learner preferences

- Session/chat output: English only, permanently. Do not write Arabic in session screens.
- Lesson HTML handouts: Arabic prose for every concept, including definitions, mechanisms, tables, and quizzes. Keep English technical terms (`container`, `image`, `daemon`, `layer`, `namespace`, `cgroup`, etc.) in Latin script, ideally in `<code>`. Archify diagrams may stay in English.
- Never skip definitions. Explain WHY, HOW, and WHAT happens internally.
- Comparison preference: use tables for side-by-side options, trade-offs, and "X vs Y" questions. Keep Archify diagrams for topology, sequence, and mechanism maps.
- Diagram teaching rule: never present a diagram alone. Follow each one with Arabic workflow steps, an interaction table showing which concept affects which, and a takeaway sentence.
- Theme rule: new lesson pages must load `../assets/theme.js` and use the shared CSS variables. Dark mode is the default; the toggle persists the choice and syncs Archify iframe/link themes through `?theme=`.
- One lesson at a time. Each lesson must give a single tangible win and include practical experiments plus retrieval questions.
- Cite technical claims with links to sources in `RESOURCES.md`.
- Comparisons with ASP.NET Core / .NET / Spring Boot are welcome when they reduce abstraction.
- Use `grilling` for design decisions and `domain-modeling` for glossary/ADR work; do not re-interview the learner about the mission already written in `MISSION.md`.

## Safety rules (agreed)

- Read-only inspection commands first.
- Explain every command before executing it.
- Never delete images, containers, volumes, or networks without approval.
- Never run destructive cleanup commands.
- Never modify system configuration without asking.
- Prefer isolated, disposable lab containers.

## Environment observations (2026-11-30)

- Docker CLI: 29.7.2, build `a7dcaa6`, `windows/amd64`, API 1.55.
- Active context: `desktop-linux`; endpoint `npipe:////./pipe/dockerDesktopLinuxEngine`.
- The daemon was **not reachable** at that named pipe during Lesson 01 inspection. The client printed its version, then `docker version` / `docker info` / `docker image ls` / `docker ps -a` failed to connect. Do not start Docker Desktop or change contexts without asking.
- This is useful evidence for teaching the client–daemon split: a working CLI does not imply a running daemon.

## Progress

- Lesson 01: `lessons/0001-containerization-fundamentals.html` — fundamentals, client/daemon split, VM vs container, image layers and naming. Three Archify diagrams embedded.
- Lesson 02: `lessons/0002-container-lifecycle.html` — states, `run` = `create` + `start`, pause vs stop vs rm, signals and exit codes. Two Archify diagrams embedded (lifecycle + workflow). Sources and glossary terms recorded in `RESOURCES.md` and `GLOSSARY.md`.
- One-page recap: `reference/concepts-recap.html` collects every concept from Lessons 01 and 02 with short Arabic explanations, comparison tables, a relationship map, and a seven-line recall list. Linked from both lessons and the printable glossary.
- Next planned: Lesson 03 — images, layers, and build cache.
