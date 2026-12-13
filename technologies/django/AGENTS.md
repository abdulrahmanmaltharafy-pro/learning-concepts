# Django — Technology-Specific Rules

> Nested instructions for `technologies/django/`. The global rules in the repository-root `AGENTS.md` apply everywhere; this file adds only Django/Python-specific rules. On conflict within this folder, this file and `MISSION.md` win.

## Learner Baseline

- Professional backend background: C#, ASP.NET Core, EF Core, SQL, Clean Architecture, DDD, CQRS/MediatR, RabbitMQ/MassTransit, dependency injection, Docker.
- **Do not teach programming fundamentals from zero.** Teach how Django/Python implement concepts the learner already knows, where the philosophy differs, what has no equivalent, and which .NET habits become mistakes here.

## Teaching Rules for This Technology

1. **Contrast first:** open each concept with its closest ASP.NET Core counterpart (if any), then the similarity, then the difference that actually matters. Mark "no direct equivalent" explicitly instead of forcing a mapping.
2. **Python before Django syntax:** Phase 0 covers only the Python mental-model gaps a .NET developer hits (object model, mutability, duck typing, decorators, generators, context managers, type hints, environments). Skip anything the learner demonstrably knows.
3. **ORM is the priority.** Django's value rises or falls with QuerySet literacy: lazy evaluation, the generated SQL, N+1 (`select_related`/`prefetch_related`), transactions, indices/constraints, and PostgreSQL specifics.
4. **Django-idiomatic architecture, not imported .NET architecture:**
   - Thin views (and thin DRF serializers/viewsets): presentation and translation only.
   - `models.py`: data invariants and small behavior close to the data — "fat model" only within that boundary.
   - Service layer (`services.py`): use cases and transaction boundaries, plain functions/classes with explicit dependencies.
   - Selectors (`selectors.py`, optional): complex read queries.
   - **Repository pattern is not the default.** The ORM (`Manager`/`QuerySet`) already is the repository; add a repository only with a stated payoff (multiple data sources, swappable test doubles) and name its cost.
   - **Dependency injection is manual here:** there is no built-in container. Pass dependencies explicitly; avoid global service-locator magic.
   - **Signals are a last resort** for core logic: hidden coupling, hard debugging, test pollution. Prefer explicit service calls; reserve signals for narrow cases (cache invalidation, audit side-effects).
   - Prefer a **modular monolith**: app boundaries respected, cross-app references by string/`apps` registry where needed. Pragmatic DDD: aggregates are transaction boundaries inside services, not rich-entity ceremony.
5. **Serialization/validation layering (DRF):** serializer validation, model constraints, and database constraints are three distinct defenses; teach all three depths and which belongs where.
6. **Auth decision early:** a custom user model (`AUTH_USER_MODEL`) must be decided before the first real migration; changing it later is effectively irreversible.
7. **Version gate:** before Phase 1 creates any project, verify current official support matrices (Django, DRF, Python, psycopg) and pin versions deliberately — prefer a Django LTS for production stability unless the learner chooses the latest feature release. Record the pin in `ROADMAP.md` notes. Verified on 2026-12-10: official docs current at Django 6.1; DRF master README lists support for Django 5.2/6.0/6.1 and Python 3.10+; Python docs current at 3.15.x. Re-verify at pin time.
8. **Hands-on pacing:** the learner writes and runs the code; the agent explains, demonstrates small pieces, reviews, and assigns the next step. Do not scaffold whole projects silently. No Django project, package installs, or database changes until the relevant phase explicitly starts and the learner confirms.
9. **Sources:** official Python, Django, DRF, and PostgreSQL documentation first (see `RESOURCES.md`). Never invent APIs. Distinguish official guidance from community opinion (e.g. template projects).

## Common .NET-to-Django Mistakes to Watch For

- Copy-pasting Clean Architecture layers that Django does not need.
- Fat views/serializers hiding business logic.
- Hand-rolled Unit-of-Work/`DbContext` instead of `transaction.atomic()`.
- Repository-wrapping the ORM by reflex.
- Building core flow on signals.
- Editing `settings.py` for production instead of environment variables (12-factor).
- Treating CORS as CSRF, or JWT (stateless) as sessions.
- Hiding side-effects in overridden `save()`.
- Changing the user model after migrations exist.
