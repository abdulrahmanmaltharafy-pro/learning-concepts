# Manual execution (OpenCode V2)

This reference is the single source of truth for user-controlled, on-demand research. It does not change the scheduled automations.

## Invocation contract

OpenCode V2 loads skills by their exact path-derived ID. The model loads a skill by calling the `skill` tool with `{"id": "<skill-id>"}`. A user can force that load by putting `@<skill-id>` at the start of the prompt.

- Correct explicit syntax: `@github-intelligence Research new Java open-source projects.`
- Plain wording such as `Run github-intelligence ...` is a natural-language request, not an invocation primitive. It may work when the model chooses the matching skill, but it is not guaranteed. Use `@<skill-id>` when exact selection matters.
- IDs are exact and case-sensitive. Do not infer an ID from a display name.

Registered IDs:

```text
technology-intelligence
tech-news-researcher
ai-tools-researcher
developer-tools-researcher
engineering-best-practices
framework-researcher
skills-discovery
technology-trend-analyst
github-intelligence
```

## Execution modes

| Mode | User action | Behavior |
|---|---|---|
| Direct | `@<specialized-id> ...` | Load and execute exactly that specialized skill. Do not load or call any other skill. Do not expand into out-of-scope domains. |
| Orchestrated | `@technology-intelligence ...` | The coordinator selects relevant specialized skills, delegates when `subagent` is available, or runs them sequentially inline otherwise, then consolidates one report. |
| Scheduled | No manual prompt | Existing daily and weekly automations keep their current triggers and prompts. Manual runs never create, edit, pause, or delete automations. |

`@technology-intelligence` is the only entry point that may coordinate other skills. If a user explicitly names a specialized ID, bypass the coordinator.

## Missing-information rule

If the user supplies only a skill ID with no topic, technology, time range, or research question, do not start research. Reply in English with a one-sentence capability summary and ask exactly one concise question, for example: `What topic, technology, or time range should I research?`

## Optional parameters

All parameters are optional unless the skill's own contract requires a value (for example, a repository name for `github-intelligence`). Use these when present; do not invent missing ones.

| Parameter | Examples | Effect |
|---|---|---|
| Research topic | `Agent Skills`, `RabbitMQ` | Sets the report subject and filename slug. |
| Technology or framework | `Spring Boot`, `.NET 10`, `OpenCode V2` | Constrains versions and compatibility checks. |
| Time range | `last 24 hours`, `last 7 days`, `since 2026-11-01` | Sets the evidence window and UTC/local dates. |
| Research depth | `quick`, `standard`, `deep` | Controls breadth and detail; default is standard. |
| Target platforms | `Windows`, `Docker`, `OpenCode V2` | Constrains compatibility and environment notes. |
| Preferred sources | `official docs only`, `GitHub Releases` | Raises source priority but never replaces verification. |
| Comparison targets | `Spring Boot vs ASP.NET Core` | Selects the comparison template and folder. |
| Expected output format | `comparison`, `daily`, `weekly`, `deep`, `radar`, `roadmap`, `applicability`, `trend`, `github` | Selects an existing template only when compatible with the skill scope; otherwise state the conflict and use the skill default. |

## Research depth

All depths still use the relevant 10-section template and keep original source links.

| Depth | Required output |
|---|---|
| Quick | Concise findings per section, the most important sources, verified/unverified marks, and a short recommendation. |
| Standard | Structured analysis, evidence ledger, separated facts/analysis/recommendations, and prioritized next actions. Default. |
| Deep | Comprehensive investigation, technical comparisons, limitations, conflicting evidence, missing-data marks, and a decision-ready recommendation. |

## Template and output mapping

Use the existing template; do not create a parallel report format.

| Skill ID | Default template | Default research folder |
|---|---|---|
| `technology-intelligence` | Per its own Modes table | Per its own Modes table |
| `tech-news-researcher` | `daily-report.md` for a window up to 24 hours; `weekly-report.md` for up to 7 days or an unspecified news window; `deep-research.md` for a named topic without a news window | `research/daily/`, `research/weekly/`, or `research/deep-research/` respectively |
| `ai-tools-researcher` | `comparison.md` when comparison targets are given; otherwise `deep-research.md` | `research/comparisons/` or `research/deep-research/` |
| `developer-tools-researcher` | `comparison.md` when comparison targets are given; otherwise `deep-research.md` | `research/comparisons/` or `research/deep-research/` |
| `engineering-best-practices` | `comparison.md` when comparison targets are given; otherwise `deep-research.md` | `research/comparisons/` or `research/deep-research/` |
| `framework-researcher` | `comparison.md` when comparison targets are given; otherwise `deep-research.md` | `research/comparisons/` or `research/deep-research/` |
| `skills-discovery` | `deep-research.md` | `research/deep-research/` |
| `technology-trend-analyst` | `trend-analysis.md` | `research/trends/` |
| `github-intelligence` | `github-intelligence.md` | `research/github/` |

Coordinator-owned radar, roadmap, and applicability modes stay in `research/radar/`, `research/roadmaps/`, and `research/applicability/` with their existing templates.

## Report and knowledge contract

1. Write Arabic prose and keep technical terms, versions, commands, and identifiers in English.
2. Use the mapped template with all ten numbered headings present. Quick depth may shorten each section but must not delete a heading.
3. Include the original URL, publisher, and publication/release/access date for every important claim. Mark undated or unverifiable material `غير موثّق`.
4. Separate `الحقائق المؤكدة`, `التحليل`, and `التوصيات`; never merge them into one claim.
5. Use a dated, descriptive filename such as `YYYY-MM-DD-<depth>-<skill-id>-<topic>.md`.
6. Never overwrite an existing report. If the exact path exists, append a numeric suffix and state the final path.
7. If a durable note exists for the topic, append a dated entry and preserve earlier rows. Otherwise create one from `knowledge/EXTENDED-NOTE-TEMPLATES.md` or `knowledge/KNOWLEDGE-NOTE-TEMPLATE.md` as appropriate.
8. Add the report and note to `knowledge/INDEX.md` after writing them.
9. Reply in English with the exact saved paths and a concise summary.

## Guardrails

- Direct mode never loads a different skill and never silently expands a focused task into unrelated domains.
- Research is read-only: do not modify production projects, install discovered tools, adopt technologies, commit, or push.
- Ask for permission before any consequential external or project modification.
- Never invent dates, versions, metrics, stars, benchmarks, or adoption numbers.
- Manual runs and scheduled automations are independent; do not change automation configuration during a manual run.
