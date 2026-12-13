# Project applicability analysis

Use when deciding whether a discovery fits real backend engineering work.

## Target context

Check against the user's actual stacks: .NET and ASP.NET Core; Java and Spring Boot; Python and Django; Docker and Kubernetes; RabbitMQ and Apache Kafka; Apache Camel; PostgreSQL and SQL Server; distributed systems; Clean Architecture and DDD; AI-assisted development.

Read repository/project files read-only when present to verify what is actually used. Never assume a technology is installed or deployed.

## Comparison axes

| Axis | Question |
|---|---|
| Integration benefit | What concrete problem does it solve in this stack? |
| Migration cost | Code changes, infrastructure, data, and retraining required. |
| Compatibility | Versions, platforms, protocols, and existing libraries. |
| Risk | Security, licensing, operational complexity, vendor lock-in. |
| Practical use case | A specific scenario, not a generic claim. |
| Evidence | Dated source links or local file paths inspected. |

## Verdicts

- **FIT** — clear benefit, manageable cost, verified compatibility.
- **PARTIAL FIT** — useful in a bounded area; cost or compatibility needs a trial.
- **NO FIT** — conflicts with the stack, cost outweighs benefit, or evidence is insufficient.
- **UNKNOWN** — required evidence is missing; say exactly what is missing.

## Rules

- State facts from sources/local evidence separately from inferred fit and from the final recommendation.
- Do not treat popularity as compatibility or quality.
- If the workspace does not contain the stack in question, say so rather than inventing context.
- Link to previous reports and knowledge notes so the assessment is part of the historical record.

## Completion criterion

Each assessed technology has verdict, benefit, migration cost, compatibility, risk, concrete use case, and dated evidence, with facts/analysis/recommendation separated.
