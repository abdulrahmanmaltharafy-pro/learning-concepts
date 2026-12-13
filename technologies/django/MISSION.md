# Mission: Professional Django Backend Development

## Why

Transition from professional .NET backend development (ASP.NET Core, EF Core, Clean Architecture/DDD/CQRS) to becoming a professional Django backend developer — idiomatic in Django/Python, not a transliteration of .NET habits. The outcome is the ability to design, build, test, and operate production Django/DRF systems on PostgreSQL.

## Success looks like

- Designing Django apps as a modular monolith with clear boundaries: thin views, explicit service layer, disciplined models.
- Mastering the ORM: predicting generated SQL, eliminating N+1, using transactions, indices, and constraints correctly on PostgreSQL.
- Building production-grade DRF APIs: serializers/validation layering, authentication (session and JWT), object-level permissions, pagination, filtering, throttling, API versioning.
- Writing a real test pyramid (pytest-django, factories, API tests) and enforcing quality (lint, types, pre-commit).
- Operating in production: Docker, Gunicorn/Nginx, environment-based configuration, Celery/Redis where justified, structured logging, CI/CD.

## Constraints

- English is the default language for all content and session output (repository-root `AGENTS.md` §11). Technical terminology stays in its original English form.
- Explicit learner exception (2026-12-10): **lesson explanations are in Arabic prose** with technical terms, identifiers, and code kept in English; lessons use a dark theme by default. This overrides the global default only inside lesson files (global `AGENTS.md` §0/§11).
- The learner participates hands-on: exercises and projects are built step by step by the learner with guidance, not generated wholesale.
- Prioritize by professional value: ORM, DRF, architecture, testing, and production operations outrank templates, Channels, and async internals.
- One tightly scoped lesson at a time; prerequisites before advanced topics; no concept marked complete without demonstrated understanding.

## Out of scope (for now)

- Heavy frontend work with Django templates beyond fundamentals.
- Deep Channels/WebSockets, GraphQL, or microservices — introduced as concepts with usage boundaries only when a project needs them.
- Creating Django projects, installing packages, or provisioning databases before the relevant phase begins and the learner confirms.
