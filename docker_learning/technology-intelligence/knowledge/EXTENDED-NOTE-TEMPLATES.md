# Extended knowledge note templates

Use these for the extended folders. Keep `KNOWLEDGE-NOTE-TEMPLATE.md` unchanged for base notes. Append dated entries; never overwrite earlier observations.

## Trend note — `knowledge/trends/<topic>.md`

```markdown
---
title: <topic>
type: trend
status: verified | unverified | mixed
sources: []
updated: YYYY-MM-DD
state: EMERGING | ACCELERATING | STABLE | DECLINING | FADED / HYPE
---

# <topic> — trend history

| Date | Signal | Value | Source | Report |
|---|---|---|---|---|
| YYYY-MM-DD | <observation> | <verified value or n/a> | [Title](URL) | [Report](../research/...) |

## Current interpretation
<Analysis and missing evidence, separate from the observation table.>

## Recommendation
<Next action and review trigger.>
```

## GitHub snapshot — `knowledge/github/<owner-repo>.md`

```markdown
---
title: <owner/repo>
type: github
status: verified | unverified | mixed
sources: []
updated: YYYY-MM-DD
health: active | slow | archived | unknown
---

# <owner/repo> — repository snapshots

| Accessed | created_at | pushed_at | Latest release | License | Stars (proxy) | Endpoints |
|---|---|---|---|---|---|---|
| YYYY-MM-DD | YYYY-MM-DD | YYYY-MM-DD | <tag/date> | <license/unknown> | <value + date> | [repo](URL) |

## Health judgment
<At least three non-star signals and their limitations.>
```

## Radar decision — `knowledge/radar/<topic>.md`

```markdown
---
title: <technology>
type: radar
status: verified | unverified | mixed
sources: []
updated: YYYY-MM-DD
ring: ADOPT | TRIAL | ASSESS | HOLD
---

# <technology> — radar history

| Date | Ring | Previous ring | Reason | Evidence | Review trigger |
|---|---|---|---|---|---|
| YYYY-MM-DD | <ring> | <ring or baseline> | <...> | <links> | <date/event> |

## Risk / missing evidence
<...>
```

## Learning roadmap note — `knowledge/roadmaps/<topic>.md`

```markdown
---
title: <topic>
type: roadmap
status: verified | unverified | mixed
sources: []
updated: YYYY-MM-DD
---

# <topic> — learning roadmap

## Essential prerequisites
<...>

## Optional advanced topics
<...>

## Ordered steps and checkpoints
1. <step> → <checkpoint>

## Hands-on project
<Project tied to the user's stacks.>
```

## Applicability note — `knowledge/applicability/<topic>.md`

```markdown
---
title: <technology>
type: applicability
status: verified | unverified | mixed
sources: []
updated: YYYY-MM-DD
verdict: FIT | PARTIAL FIT | NO FIT | UNKNOWN
---

# <technology> — project applicability

| Date | Verdict | Benefit | Migration cost | Compatibility | Risk | Evidence |
|---|---|---|---|---|---|---|
| YYYY-MM-DD | <verdict> | <...> | <...> | <...> | <...> | <links/paths> |

## Practical use case
<...>
```
