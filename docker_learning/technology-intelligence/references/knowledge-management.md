# Knowledge management (extended)

The base structure holds durable facts. This reference adds longitudinal and decision records.

## Folders

| Folder | Stores |
|---|---|
| `knowledge/history/` | Technology history and version timelines. |
| `knowledge/trends/` | One note per tracked topic with dated observation rows; append only. |
| `knowledge/github/` | Repository health snapshots with API endpoints and access dates. |
| `knowledge/radar/` | Radar decisions, prior rings, and review triggers. |
| `knowledge/roadmaps/` | Learning roadmaps with prerequisites and checkpoints. |
| `knowledge/applicability/` | Project applicability verdicts by stack. |
| `knowledge/INDEX.md` | Topic → reports/notes link index. Update after each report. |

Use `knowledge/EXTENDED-NOTE-TEMPLATES.md` for new notes in these folders; keep the original `KNOWLEDGE-NOTE-TEMPLATE.md` unchanged for base notes.

## Link format

```markdown
- [Daily Radar 2026-11-30](../../research/daily/2026-11-30-daily-radar.md)
- [Trend note: OpenCode](history-or-trends-note.md)
```

Always use relative paths so notes remain portable within the workspace.

## Dedupe and history rules

1. Search `knowledge/INDEX.md`, the relevant `knowledge/` folder, and `research/` before writing.
2. If a note exists, append a dated entry and update its `updated:` field; preserve earlier entries verbatim.
3. Never create a second note for the same topic in the same folder.
4. Link every new report to at least one prior report or note when one exists; otherwise write `baseline established`.
5. Radar ring changes reference the previous ring and reason.
6. Trend observations never overwrite older observations; corrections are appended with a `correction` label and date.

## Completion criterion

After a report is written, the relevant note exists or was updated, `INDEX.md` points to the report, and no prior observation was lost.
