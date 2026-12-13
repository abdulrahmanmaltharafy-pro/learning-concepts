---
name: Engineering Best Practices
description: Research software engineering practices: SOLID, Clean/Hexagonal/Vertical Slice architecture, DDD, CQRS, event-driven architecture, microservices, modular monoliths, testing strategies, performance optimization, security practices, and maintainable code. Use for architecture decisions and practice deep dives.
---

# Engineering Best Practices

Own principles and patterns, not product releases. Load `../../references/research-standard.md` before starting.

## Direct manual execution

When the user invokes this skill directly by exact ID (`@engineering-best-practices` or an explicit `skill` tool load), also read `../../references/manual-execution.md`. Execute only this skill; do not load or call another skill and do not expand into out-of-scope domains. If the user supplied only the skill ID, explain your capabilities in one short English sentence and ask one concise question about the practice or target stack. Use Standard Research unless Quick or Deep is requested. Follow the template and research folder mapped in `manual-execution.md`; the `## Handoff` block below applies only to orchestrated mode.

## Scope

- In: SOLID, Clean/Hexagonal/Vertical Slice Architecture, DDD, CQRS, Event-Driven Architecture, microservices, modular monoliths, testing strategies, performance, security practices, maintainable code.
- Out: product-specific implementation or version detail → `framework-researcher`; vulnerability advisories → `tech-news-researcher`.

## Source shortlist

Original books or papers where officially linked, official framework documentation, standards bodies (for example OWASP), and first-party engineering blogs. Restated blog summaries only point back to the original.

## Workflow

1. Name the practice, its original proponent or canonical source, and the problem it solves. Completion: provenance recorded.
2. State applicability and trade-offs for this user's context: backend engineering, .NET/Java/Python/JS, Docker learning. Completion: fit and misfit both written.
3. Produce one small, correct code example in the appropriate language (C#, Java, TypeScript, or Python) when the practice benefits from code. Completion: example compiles conceptually and stays in English.
4. Verify each claim against the source; mark contested or evidence-thin guidance as `غير موثّق`. Completion: claims separated from opinions.
5. Return the handoff below. Completion: findings grouped for report sections 6, 8, and 9.

## Handoff

Return a compact list. For each finding:

- Section: 6 | 8 | 9
- Practice name and canonical source
- الحقائق المؤكدة: what the source actually says
- التحليل: trade-offs and when to apply
- Code example (if useful, in the target language)
- Evidence ledger (format in `research-standard.md`)
- Recommendation seed: HIGH | MEDIUM | LOW | NOT RECOMMENDED + reason

Do not write the final report; the orchestrator merges handoffs.
