# Evaluation framework

Apply to every retained finding, then to the report as a whole.

## Criteria

| Criterion | Question |
|---|---|
| Technical maturity | Is it stable, battle-tested, and versioned? |
| Real-world usefulness | Does it solve a problem this user actually has? |
| Performance | Are there measured claims, and who made them? |
| Security | Dependency hygiene, advisories, isolation, and safe defaults. |
| Documentation quality | Are official docs complete, current, and example-rich? |
| Community adoption | Evidence of real usage; popularity is not quality. |
| Maintenance activity | Recent releases/commits and responsive maintainers. |
| Compatibility | Does it fit the existing languages, platforms, and tools? |
| Learning curve | Time to productive use for this user. |
| Integration complexity | Glue code, infrastructure, and migration cost. |
| Licensing | Permissive, copyleft, commercial, or unclear. |
| Cost | Direct price, hosting, and operational cost. |

## Recommendation levels

- **HIGH PRIORITY** — worth learning, testing, or adopting now; evidence is strong and fit is clear.
- **MEDIUM PRIORITY** — worth monitoring or experimenting with; promise exists but evidence or fit is partial.
- **LOW PRIORITY** — limited relevance or early-stage; keep on the radar only.
- **NOT RECOMMENDED** — significant limitations or insufficient evidence for this user.

Every rating must include reason, main evidence, main risk, and a next concrete action. A missing criterion is written as `unknown`, never guessed.

## Decision record format

```text
Finding: <name>
Rating: HIGH PRIORITY
Reason: <one or two sentences>
Evidence: <source links from the ledger>
Risk / limitation: <...>
Next action: <try / monitor / skip>
```

## Completion criterion

No finding reaches the report without a rating, a reason, and an explicit risk statement.
