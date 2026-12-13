# Django Resources

Official sources first. Everything below was verified reachable on 2026-12-10; re-verify versions at the Phase 1 pinning gate (`AGENTS.md`).

## Knowledge — Official documentation

- [Python documentation](https://docs.python.org/3/)
  Official language/tutorial/library reference. Use for: Phase 0 object model, data model semantics, exceptions, generators, typing. Verified current: 3.15.x docs.
- [Django documentation](https://docs.djangoproject.com/en/stable/)
  Official tutorials, topic guides, and API reference. Use for: everything Django — models/ORM, views, middleware, forms, admin, auth, security, deployment. Verified current: 6.1 docs.
- [Django REST framework documentation](https://www.django-rest-framework.org/)
  Official DRF guide. Use for: serializers, viewsets/routers, authentication, permissions, pagination, throttling, versioning. DRF master README lists support for Django 5.2/6.0/6.1 and Python 3.10+ (site itself was unreachable during verification; README confirms the docs URL).
- [PostgreSQL documentation](https://www.postgresql.org/docs/)
  Official database reference. Use for: indexing, constraints, transactions, `EXPLAIN`, JSON/search features in Phases 2 and 7.

## Knowledge — Official-adjacent (community-maintained, reputable)

- [Django Forum](https://forum.djangoproject.com/)
  Official community forum linked from the Django site. Use for: conceptual questions and idiomatic guidance. Community wisdom, not specification — corroborate against official docs.

## Study list — Open-source repositories

Verify health (activity, releases, issue handling) before relying on any of these; never judge by stars alone. _What to inspect_ is noted per repo.

- `encode/django-rest-framework` — DRF internals: `serializers.py`, `viewsets.py`, `routers.py`, permissions/authentication modules.
- `django/django` — framework internals: request handler, middleware stack, ORM query compiler (advanced).
- `cookiecutter-django` — opinionated production template: settings composition, Docker/CI layout. Study decisions; do not copy blindly.
- `wagtail/wagtail` — multi-app composition, hooks, settings patterns in a large real CMS.
- `netbox-community/netbox` — very large production DRF surface; API structure and plugin architecture.
- `saleor/saleor` — service-layer organization and Celery usage at scale (skip its GraphQL layer unless interested).

## Wisdom (Communities)

- Django Forum (above): high-signal Q&A run with the project.
- Local/online study partners: not yet selected — the learner has not decided on community participation (`NOTES.md`); revisit when a phase needs real-world feedback.

## Gaps

- No single official "Django architecture" guide exists; Phase 3 synthesis draws on official app-structure docs plus the study-list repositories. Flagged rather than filled with low-trust summaries.
