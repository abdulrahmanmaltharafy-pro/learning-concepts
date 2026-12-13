---
name: Technology Intelligence
description: Coordinate technology research. Run Daily Radar (last 24 hours), Weekly Intelligence (last 7 days), Deep Research, a comparison, Trend Analysis, GitHub Intelligence, Technology Radar (ADOPT/TRIAL/ASSESS/HOLD), Learning Roadmaps, or Project Applicability; select domains, delegate to specialized skills when supported, deduplicate, verify, evaluate, and write Arabic reports with original sources. Use for tech news, releases, AI tools, developer tools, frameworks, architecture practices, MCP servers, skills, open-source health, trends, adoption decisions, learning plans, and stack fit.
---

# Technology Intelligence

Produce one evidence-backed Arabic report per request. Chat replies stay in English.

## Execution modes

- **Orchestrated (default here):** `@technology-intelligence` selects relevant owners from `../../references/domains.md`, delegates when `subagent` is available, or runs them sequentially inline otherwise, then consolidates one Arabic report.
- **Direct manual:** if the user explicitly names a specialized skill ID, load only that exact ID and do not invoke this coordinator. The correct OpenCode V2 syntax is `@<skill-id>`; the model loads it with the `skill` tool using that exact ID.
- **Scheduled:** the existing daily and weekly automations keep their triggers and prompts. Manual runs never create, edit, pause, or delete automations.

For every manual request, also read `../../references/manual-execution.md`. It defines optional parameters, the three research depths (standard by default), template/output mapping, and user-control guardrails. If only `@technology-intelligence` is supplied with no topic or mode, reply in English with a one-sentence capability summary and ask one concise question about the research topic.

## Modes

| Mode | Trigger | Window | Template | Output |
|---|---|---|---|---|
| A — Daily Radar | `daily radar`, `آخر 24 ساعة`, `what changed today` | 24 hours | `../../templates/daily-report.md` | `../../research/daily/YYYY-MM-DD-daily-radar.md` |
| B — Weekly Intelligence | `weekly intelligence`, `هذا الأسبوع` | 7 days | `../../templates/weekly-report.md` | `../../research/weekly/YYYY-MM-DD-weekly-intelligence.md` |
| C — Deep Research | a named technology, framework, practice, or system | none; source history allowed | `../../templates/deep-research.md` | `../../research/deep-research/YYYY-MM-DD-topic.md` |
| Comparison | `compare X and Y`, `مقارنة` | none | `../../templates/comparison.md` | `../../research/comparisons/YYYY-MM-DD-x-vs-y.md` |
| Trend Analysis | `trend analysis`, `اتجاه`, `is X growing`, `hype` | historical | `../../templates/trend-analysis.md` | `../../research/trends/YYYY-MM-DD-trend-analysis-topic.md` |
| GitHub Intelligence | `github intelligence`, `repo health`, `is this repo maintained` | snapshot | `../../templates/github-intelligence.md` | `../../research/github/YYYY-MM-DD-github-intelligence-topic.md` |
| Technology Radar | `technology radar`, `radar`, `ADOPT/TRIAL/ASSESS/HOLD` | none | `../../templates/technology-radar.md` | `../../research/radar/YYYY-MM-DD-technology-radar.md` |
| Learning Roadmap | `learning roadmap`, `how to learn X`, `خطة تعلّم` | none | `../../templates/learning-roadmap.md` | `../../research/roadmaps/YYYY-MM-DD-learning-roadmap-topic.md` |
| Project Applicability | `project applicability`, `does X fit our stack`, `ملاءمة` | none | `../../templates/project-applicability.md` | `../../research/applicability/YYYY-MM-DD-project-applicability-topic.md` |

## Workflow

1. **Classify.** Fix the mode, window (UTC and local UTC+03:00), domains, and output path. Completion: all four are stated before research starts.
2. **Load standards.** Read `../../references/research-standard.md`, `evaluation-framework.md`, `report-format.md`, `domains.md`, and `platform-notes.md`. For Phase 2 modes also read the matching reference: `trend-analysis.md`, `github-intelligence.md`, `radar-classification.md`, `learning-roadmap.md`, `project-applicability.md`, and `knowledge-management.md`. Completion: source priority, evidence ledger, rating rules, language rules, platform limits, and the selected analytical framework are in context.
3. **Select owners.** Map every in-scope domain to one specialized skill from `../../references/domains.md`. Completion: owner list has no duplicate assignments.
4. **Research.** In OpenCode, launch one `subagent` per owner with fresh context and this brief: "Load `<skill-id>`, research domain `<domain>` in mode `<A/B/C>`, and return the handoff required by the research standard referenced in your skill." In agents without `subagent`, load each skill sequentially with the `skill` tool and do the same work inline. Completion: each selected owner returns dated findings with sources and verified/unverified marks.
5. **Consolidate.** Merge by original URL and title; keep the earliest original source; split facts from analysis. Completion: no duplicate finding remains and each retained finding has a full evidence ledger.
6. **Evaluate.** Apply `../../references/evaluation-framework.md` to each retained finding. Completion: every finding has priority, reason, risk, and next action.
7. **Dedupe against history.** Search `../../research` and `../../knowledge` for the same topic, URLs, or window. Completion: an existing note or report is updated instead of a duplicate, or the absence is recorded.
8. **Write report.** Fill the chosen template with all ten sections in Arabic; keep technical terms in English. Completion: the file exists at the path from step 1 and passes the checklist in `report-format.md`.
9. **Update knowledge.** Use `../../knowledge/KNOWLEDGE-NOTE-TEMPLATE.md` for durable technologies, frameworks, tools, architecture, and practices. For trends, GitHub, radar, roadmaps, applicability, and history use `../../knowledge/EXTENDED-NOTE-TEMPLATES.md`, append dated entries, and add the report to `../../knowledge/INDEX.md`. Completion: relevant notes are updated with separate facts / analysis / recommendation blocks, no prior observation is lost, and the index links the report.
10. **Report back.** State the saved path and a three-bullet English summary. Completion: path and summary are in the chat reply; the chat stays English.

## Guardrails

Follow the hard rules in `../../references/research-standard.md`. If no verified development exists for a section, keep the heading and use the empty-section sentence from `report-format.md`.
