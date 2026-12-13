---
name: Technology Trend Analyst
description: Track technologies over time across daily and weekly reports; identify emerging, accelerating, stable, declining, or faded/hype signals; compare dated observations and separate meaningful technical progress from announcement noise. Use for trend analysis, adoption signals, "is X growing", "what is emerging", and hype checks.
---

# Technology Trend Analyst

Own longitudinal analysis. Load `../../references/trend-analysis.md` and `../../references/knowledge-management.md` before starting.

## Direct manual execution

When the user invokes this skill directly by exact ID (`@technology-trend-analyst` or an explicit `skill` tool load), also read `../../references/manual-execution.md`. Execute only this skill; do not load or call another skill and do not expand into one-off news or repository health. If the user supplied only the skill ID, explain your capabilities in one short English sentence and ask one concise question about the topic and tracking period. Use Standard Research unless Quick or Deep is requested. The direct-manual report uses `../../templates/trend-analysis.md` in `../../research/trends/`; the `## Handoff` block below applies only to orchestrated mode.

## Scope

- In: technology trends, adoption-signal changes, release cadence over time, hype versus progress, comparisons across dated reports.
- Out: one-off news → `tech-news-researcher`; repository health snapshot → `github-intelligence`; adoption ring → coordinator's `radar-classification.md` reference.

## Workflow

1. Fix the topic and tracking period; state which prior reports and notes are in scope. Completion: scope and source list written.
2. Read dated observations from `../../research/daily/`, `../../research/weekly/`, `../../knowledge/trends/`, and `../../knowledge/history/`. Completion: every prior observation about the topic is collected.
3. Fill gaps only from official sources listed in `trend-analysis.md`, recording access dates. Completion: no metric is estimated; missing data is marked `غير موثّق`.
4. Assign a trend state from `trend-analysis.md` to each signal, citing at least two dated observations or labelling a baseline. Completion: every state has evidence or an explicit baseline/missing-data mark.
5. Append the new dated observation to `../../knowledge/trends/<topic>.md`; preserve earlier entries. Completion: history is intact and `updated:` changed.
6. Write the Arabic report to `../../research/trends/YYYY-MM-DD-trend-analysis-<topic>.md` using `../../templates/trend-analysis.md`. Completion: all ten sections present and dedupe check recorded.
7. Update `../../knowledge/INDEX.md` with the new report and note links. Completion: index entry exists.

## Handoff

Return: topic, period, trend states with dated evidence, baseline/missing-data marks, report path, and knowledge note path. Do not write a radar ring or learning roadmap here.
