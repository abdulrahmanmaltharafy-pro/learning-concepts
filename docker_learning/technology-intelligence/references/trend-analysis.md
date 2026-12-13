# Trend analysis

Use when a request asks what is emerging, accelerating, slowing, fading, or changing over time. Load `research-standard.md` first.

## Data sources — in order

1. Existing reports in `../../research/daily/` and `../../research/weekly/` (read their dated observations).
2. Existing notes in `../../knowledge/trends/` and `../../knowledge/history/`.
3. Official release notes, changelogs, and status pages for the technology.
4. Official GitHub API (`releases`, `commits`, `contributors`, `issues`) with access date.
5. Official registry/package download pages only when labelled as a popularity proxy, never as quality proof.
6. Community discussion only as supplementary evidence.

## Trend states

| State | Evidence bar |
|---|---|
| EMERGING | First verified stable release or official availability inside the tracked period; limited but nonzero evidence. |
| ACCELERATING | Increasing verified signal count or cadence across at least two dated observations; both observations cited. |
| STABLE | Signals continue at a steady level; no verified increase or decrease. |
| DECLINING | Fewer verified signals, slower release/commit cadence, or official deprecation/EOL notice; cite dates. |
| FADED / HYPE | High announcement volume but little verified availability, documentation, production use, or maintenance. Show both sides explicitly. |

## Hard rules

- Never invent a metric, percentage, star count, or growth rate. If it was not read from a dated source, omit it.
- A single observation establishes a **baseline**, not a trend. Say `baseline established` and state the date.
- Compare only the same axis across time (e.g., release cadence vs release cadence), never announcement count vs adoption.
- Discovery date is not release date and is not a trend signal.
- Distinguish a real technical advance (stable release, docs, security maintenance, production evidence) from announcement noise.
- Every trend claim cites at least two dated observations or is explicitly marked `baseline` / `غير موثّق`.
- Preserve history: append a dated observation to the existing `knowledge/trends/<topic>.md`; never overwrite earlier entries.

## Observation format

```text
YYYY-MM-DD | signal: <what was observed> | value: <verified value or n/a> | source: <URL> | report: <relative report path>
```

## Completion criterion

A trend report is done when every state label has dated evidence, missing evidence is explicit, and the linked trend note contains the new observation without losing earlier ones.
