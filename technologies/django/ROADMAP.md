# Django Roadmap — From ASP.NET Core to Professional Django

Estimated pacing: **8–10 h/week → ~20–24 weeks** (at ~5 h/week, ~8–9 months). Weights are deliberately uneven: ORM, DRF, architecture, testing, and production operations carry the professional value; templates, Channels, and async are foundations/concepts unless a project demands more.

**Version pinning gate (before Phase 1):** re-verify the Django / DRF / Python / psycopg support matrix from official sources, then pin deliberately (Django LTS preferred for production stability unless latest features are chosen). Record the pin below when decided.

- Django: _TBD at gate_
- Python: _TBD at gate_
- DRF: _TBD at gate_

## Key comparisons (the short version)

| Django | ASP.NET Core | Essential difference |
|---|---|---|
| URL dispatcher (`urls.py`) | Endpoint routing | Explicit `path()`/`include()`; no attribute routing |
| FBV / CBV | Controllers / Minimal APIs | CBV = inheritance + mixins; FBV is the idiomatic baseline |
| ORM + models | EF Core | Model = table + behavior (Active Record style); no `DbContext`/manual Unit of Work; lazy, chainable `QuerySet` |
| Migrations | EF migrations | Auto-generated from model-state diff (`makemigrations`) |
| Middleware | Middleware | Similar onion; Django adds `process_view`/`process_exception` hooks |
| `settings.py` | `IConfiguration`/Options | Python module constants; production via environment variables (12-factor) |
| `django.contrib.auth` | ASP.NET Identity | Built-in User/Group/Permission system; custom user model decided on day one |
| Forms | Model binding + validation attributes | Separate presentation/validation layer |
| DRF serializers | DTOs + validators | Serializer = representation + validation + (often) creation/update |
| Signals | (nearest: MediatR/domain events) | **No direct equivalent** — implicit coupling |
| Django Admin | — | **No equivalent** — free generated CRUD |
| Dependency injection | Built-in DI container | **No built-in container** — manual, explicit composition |

## Phase 0 — Python for Backend Development [Core] (~2 weeks) — **reinstated 2026-12-10**

> Waived earlier by learner declaration (LR-0002), then explicitly requested again as the starting point (LR-0003). Boundary stays: this is **Python as the mechanism Django stands on**, never programming-from-zero.

**Lesson sequence, ordered by how soon Django needs it:**

| # | Topic | Why Django needs it | Status |
|---|---|---|---|
| 1 | Object identity, mutability, aliasing | QuerySet refinement vs evaluation; shared settings objects (lesson 0001) | Delivered — awaiting demonstration |
| 2 | **Decorators** | View policy (`login_required`, `require_GET`), CBV methods, DRF `@api_view` (lesson 0003) | Delivered — awaiting demonstration || 3 | Context managers | `transaction.atomic()`, file/connection lifetime, `with` in tests and storage code | Not started |
| 4 | Generators and iterators | QuerySet evaluation/laziness, streaming responses, `itertools` in services | Not started |
| 5 | Type hints and generics | DRF/service signatures, `django-stubs`, reading modern codebases | Not started |
| 6 | Exception model | Custom exceptions, `process_exception`, DRF exception handlers, error translation | Not started |
| 7 | Dataclasses, comprehensions, `*args/**kwargs` | View signatures, service inputs, DTO-ish internal structures | Not started |
| 8 | Virtual environments and dependency management | `pyproject.toml`, lockfiles, reproducible deploys (Phase 8) | Not started |
| 9 | Protocols and duck typing | Structural typing vs C# interfaces; why Django "just calls `.save()`" | Not started |

Backfill rule: if an exercise in a later phase exposes a gap, teach that one point in place instead of reopening the whole phase.

- **Objective:** close only the mental-model gaps a .NET developer actually hits.
- **Concepts:** object model (`id()`, `is` vs `==`), mutable vs immutable, value vs reference semantics, duck typing, comprehensions, generators/iterators, decorators, context managers, exception model, type hints and generics (annotations are not enforced at runtime), `dataclasses`, modules/packages, virtual environments and `pyproject.toml`-based dependency management (`venv`/`uv`/`pip`).
- **ASP.NET contrast:** everything is an object; no compile-time enforcement; dynamic attribute access; identity vs equality is observable and matters.
- **Exercises:** predict-and-verify snippets for aliasing/mutability; write a decorator and a generator from memory; a small CLI (e.g. expense tracker) with a context manager for file handling.
- **Common mistakes:** assuming C# value-type copying; `is` for value comparison; mutable default arguments.
- **Completion:** explain aliasing and mutability effects without running code, then verify; write decorator + generator unaided.
- **Resources:** official Python tutorial and language reference (see `RESOURCES.md`).

## Phase 1 — Django Core & Request Lifecycle [Core] (~3 weeks) → Project 1

- **Objective:** own the full request path from WSGI/ASGI handler to response.
- **Concepts:** project vs app structure; settings and 12-factor configuration; URL dispatcher; FBV first, then CBV; request/response objects; middleware order (onion model); templates at working-knowledge level; Forms and validation; Django Admin; static files.
- **Gate:** pin versions (above) before scaffolding anything.
- **Project 1:** basic Django app — template CRUD plus a customized Admin.
- **Completion:** narrate the request lifecycle from memory and place every middleware responsibility correctly.
- **Resources:** Django tutorial + topic guides (models/views/middleware/forms/admin).

## Phase 2 — ORM Mastery [Core] (~4 weeks) — highest professional weight

- **Objective:** predict the SQL Django will emit, and control it deliberately.
- **Concepts:** models and field types; relationships; migrations workflow and safe rollout; `QuerySet` laziness and chaining; custom managers; `F()`/`Q()` expressions; aggregation/annotation; `select_related` vs `prefetch_related` and the N+1 problem; `transaction.atomic()`, `select_for_update()`; indexes and database constraints; PostgreSQL specifics (JSON fields, full-text search, advisory strengths); raw SQL as an escape hatch; the query log / debug toolbar in development only.
- **Exercises:** for each query, predict generated SQL before running it; deliberately create and then fix an N+1; design constraints so the database enforces invariants the ORM cannot.
- **Common mistakes:** evaluating QuerySets accidentally (iteration, `bool`, slicing); `count()` where `exists()` suffices; missing indexes on filter/join columns; `bulk_create` skipping `save()` logic unknowingly.
- **Completion:** given an endpoint, predict its SQL, query count, and failure modes under concurrency.
- **Resources:** Django model/QuerySet/migrations/transactions docs; PostgreSQL docs for indexing.

## Phase 3 — Application Architecture: Where Business Logic Lives [Core] (~2–3 weeks, interleaved)

- **Objective:** a Django-idiomatic structure, explicitly contrasted with Clean Architecture habits.
- **Model:** thin views/serializers (presentation); models hold data invariants and small closely-related behavior; **service layer** holds use cases and transaction boundaries with explicit dependencies; optional **selectors** for complex reads; modular monolith with respected app boundaries.
- **Decisions to rehearse:** repository pattern (rejected by default — the ORM is the repository; adopted only with a stated payoff), manual dependency composition instead of a container, signals avoided for core flow, pragmatic DDD (aggregate = transaction boundary in a service).
- **Exercise:** refactor Project 1 from fat views to services/selectors, justifying every layer kept or removed.
- **Completion:** explain where a new business rule goes in under a minute, and why.
- **Resources:** official docs on app structure/middleware/signals (including their documented caveats); established open-source Django codebases (see `RESOURCES.md` study list).

## Phase 4 — Django REST Framework [Core] (~4 weeks) → Projects 2–3

- **Objective:** production-shaped APIs with correct validation, auth, and permissions.
- **Concepts:** `Serializer` vs `ModelSerializer`; three validation depths (serializer / model / database constraints); progression `APIView → GenericAPIView → ViewSet` and when to climb; routers; authentication (session vs JWT via SimpleJWT); permissions including object-level; filtering (`django-filter`); pagination; throttling; exception handling; API versioning (URL-first); nested serializers; OpenAPI schema (`drf-spectacular`); disabling the browsable API in production.
- **Key contrast:** DRF `Request`/`Response` wrap Django's and add negotiation/rendering; plain Django views remain untouched underneath.
- **Project 2:** CRUD REST API. **Project 3:** authentication & authorization system (registration, JWT, roles, object permissions).
- **Common mistakes:** business logic inside serializers; `ModelSerializer` exposure of unmanaged fields; permission classes without object-level checks; forgetting throttling/pagination defaults.
- **Completion:** design an endpoint's serializer, permission, pagination, and error shape without reference material.
- **Resources:** official DRF documentation (serializers, viewsets/routers, authentication, permissions, pagination, versioning).

## Phase 5 — Security Deep Dive [Core] (~2 weeks, interleaved with Phase 4)

- **Concepts:** Django security checklist; password hashing; CSRF vs CORS (distinct mechanisms); SQL injection avoidance via ORM; XSS via template escaping; `SECRET_KEY`, `DEBUG`, `ALLOWED_HOSTS`, security headers; secrets management; rate limiting; the day-one custom-user-model decision.
- **Completion:** audit Project 3 against the official deployment/security checklists and fix findings.

## Phase 6 — Testing & Quality [Core] (~2–3 weeks)

- **Concepts:** `TestCase` transaction rollback; `pytest-django` and fixtures; `factory_boy` factories; `APIClient` testing; mocking boundaries (external services yes, ORM no); coverage; `ruff`; pragmatic type checking (mypy/pyright + django-stubs); pre-commit hooks.
- **Completion:** a meaningful test suite for Projects 2–3 that survives a deliberate refactor.

## Phase 7 — Advanced: Performance & Integrations [Advanced] (~3 weeks)

- **Concepts:** caching layers and invalidation (incl. Redis); Celery (idempotent tasks, retries, broker vs result backend); RabbitMQ through Celery/Kombu contrasted with MassTransit (no equivalent routing abstraction); file storage (S3); email; structured logging and error tracking (e.g. Sentry); database tuning (`EXPLAIN ANALYZE`, indexes, connection pooling); Channels/WebSockets and async Django as bounded concepts — including the `sync_to_async` blocking-ORM trap.
- **Completion:** choose caching/async/job mechanisms for a scenario and defend the choice and its failure modes.

## Phase 8 — Production Deployment & DevOps [Core] (~2 weeks)

- **Concepts:** Docker (multi-stage, non-root); Gunicorn (sync workers) vs ASGI/Uvicorn; Nginx reverse proxy and static files; managed PostgreSQL; fail-fast environment configuration; CI/CD (lint/test/migrate/deploy); health/readiness checks; production migration strategy; backups and observability basics.
- **Completion:** deploy Project 5 (below) from a clean checkout with CI green.

## Progressive Projects

| # | Project | Professional jump |
|---|---|---|
| 1 | Basic Django app (templates + Admin) | Request lifecycle & project/app structure |
| 2 | CRUD REST API with DRF | Serializers, permissions, pagination |
| 3 | Authentication & authorization system | JWT/session, roles, object-level permissions |
| 4 | Business app with complex relations on PostgreSQL (e.g. invoicing) | ORM depth, transactions, aggregation reports |
| 5 | **Production-ready financial/accounting backend** | Modular monolith + services, atomic transactions, Celery jobs, Redis cache, full tests, Docker + CI, logging/error handling — the portfolio piece |

## Weekly rhythm (all phases)

Two concept sessions (contrast-first), two lab sessions (hands-on project work), one retrieval session (from-memory questions + interleaved review of earlier phases). Each phase ends with a lesson artifact and a learning record only when understanding is demonstrated.

## Repository study list (verify health at study time; never judge by stars alone)

- `encode/django-rest-framework` — how serializers/viewsets are built internally.
- `django/django` — request handler, middleware, ORM query compilation (advanced reading).
- `cookiecutter-django` — production project template (Docker/CI/settings); study, do not copy blindly.
- `wagtail/wagtail` — composing many apps, hooks and settings patterns.
- `netbox-community/netbox` — large production DRF surface and plugin architecture.
- `saleor/saleor` — service layer and Celery at scale (GraphQL layer can be skipped).
