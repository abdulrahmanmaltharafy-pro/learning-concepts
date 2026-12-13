# Technology radar classification

Use when a request asks for ADOPT / TRIAL / ASSESS / HOLD decisions. Load `evaluation-framework.md` first.

## Rings

| Ring | Meaning | Evidence bar |
|---|---|---|
| **ADOPT** | Recommended for production adoption in this user's context. | Stable status, production evidence, official docs, acceptable security/licensing, verified maintenance, and clear fit with the target stack. |
| **TRIAL** | Worth experimenting with in a real project, with bounded scope. | Stable or late-beta, credible docs and maintenance, useful benefit, but limited local evidence or migration uncertainty. |
| **ASSESS** | Worth investigating further before any commitment. | Promising signal, but evidence is partial, conflicting, or availability is unclear. |
| **HOLD** | Not recommended for adoption yet. | Insufficient evidence, material risk, incompatibility, or unverifiable claims. State exactly what would change the decision. |

## Relationship to priority levels

Priority (`HIGH`/`MEDIUM`/`LOW`/`NOT RECOMMENDED`) answers "how important now". The radar ring answers "what adoption posture". They are related but not identical: a HIGH-priority item can remain TRIAL until local evidence exists.

## Decision record

```text
Technology: <name>
Ring: ADOPT | TRIAL | ASSESS | HOLD
Evidence: <dated source links, prior report paths>
Reason: <why this ring, not the adjacent one>
Risk / missing evidence: <...>
Review trigger: <date or event that should reopen the decision>
```

## Hard rules

- Every ring change must reference the previous radar decision in `../../knowledge/radar/` when one exists.
- Never classify from announcement alone; require availability evidence for ADOPT and TRIAL.
- State the target context explicitly (this user's backend stacks and Docker learning workspace).
- Keep facts, analysis, and recommendation separate.

## Completion criterion

Each classified technology has a ring, a reason contrasting it with the adjacent ring, evidence links, a risk statement, and a review trigger.
