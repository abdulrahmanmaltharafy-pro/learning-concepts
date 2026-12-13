# Django Learning Workspace

Professional Django backend development, learned by contrast with the learner's ASP.NET Core background. Global rules live in the repository-root `AGENTS.md`; Django-specific rules live in [`AGENTS.md`](AGENTS.md) here.

## Start here

1. [`MISSION.md`](MISSION.md) — why, success criteria, constraints, out of scope.
2. [`ROADMAP.md`](ROADMAP.md) — the phased plan (Phases 0–8), projects 1–5, completion criteria, estimated pacing.
3. [`lessons/0001-python-object-identity-and-mutability.html`](lessons/0001-python-object-identity-and-mutability.html) — first lesson (Phase 0; waived path, still useful reference).
4. [`lessons/0002-django-request-lifecycle-and-project-app.html`](lessons/0002-django-request-lifecycle-and-project-app.html) — Phase 1 mental model (paused while Phase 0 runs).
5. [`lessons/0003-decorators-the-mechanism-behind-django.html`](lessons/0003-decorators-the-mechanism-behind-django.html) — **current lesson** (Phase 0: decorators).
5. [`GLOSSARY.md`](GLOSSARY.md) — approved terminology. [`RESOURCES.md`](RESOURCES.md) — official-first sources.

## Current status

| Phase | Topic | Status |
|---|---|---|
| 0 | Python for backend (mental-model bridge) | Currently learning — reinstated 2026-12-10 (LR-0003) |
| 1 | Django core & request lifecycle — Project 1 | Paused — resumes after Phase 0 |
| 2 | ORM mastery | Not started |
| 3 | Application architecture (services, boundaries) | Not started |
| 4 | Django REST Framework — Projects 2–3 | Not started |
| 5 | Security deep dive | Not started |
| 6 | Testing & quality | Not started |
| 7 | Advanced: caching, Celery, performance, integrations | Not started |
| 8 | Production deployment & DevOps | Not started |

Status follows the global rule: `Completed` only after demonstrated understanding or a passed exercise — never because a document was generated. Evidence is recorded in `learning-records/`.

## Workspace conventions

- No Django project is created until Phase 1 begins and the learner confirms the version pin (see `AGENTS.md` version gate).
- `examples/`, `exercises/`, and `projects/` folders are created lazily when their phase starts.
- Lessons are self-contained HTML in `lessons/`, sharing `assets/`. Reference material lives in `reference/`.
