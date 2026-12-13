# Technology Intelligence Skills System

An evidence-first research system for OpenCode and other Agent Skills-capable agents. It discovers, verifies, compares, and evaluates technology developments, then writes structured Arabic reports with original sources. Every skill is independently executable on demand; `@technology-intelligence` is the orchestrator. There are also two configured scheduled runs — this is not general continuous monitoring.

## What it does

- Coordinates eight specialized research skills through `technology-intelligence`.
- Researches tech news, AI tools, developer tools, engineering practices, frameworks, and discoverable skills/MCP servers.
- Tracks trends over time, assesses GitHub repository health, assigns radar rings, builds learning roadmaps, and evaluates project applicability.
- Applies one shared verification standard and one shared evaluation framework.
- Deduplicates findings against existing reports and knowledge notes.
- Writes Arabic reports; technical terms, versions, code, and commands stay in English.

## Modes

| Mode | Arabic/English trigger | Window | Template | Output folder |
|---|---|---|---|---|
| A — Daily Radar | `daily radar`, `آخر 24 ساعة`, `what changed today` | 24 hours | `templates/daily-report.md` | `research/daily/` |
| B — Weekly Intelligence | `weekly intelligence`, `هذا الأسبوع` | 7 days | `templates/weekly-report.md` | `research/weekly/` |
| C — Deep Research | a named technology, framework, practice, or system | none | `templates/deep-research.md` | `research/deep-research/` |
| Comparison | `compare X and Y`, `مقارنة` | none | `templates/comparison.md` | `research/comparisons/` |
| Trend Analysis | `trend analysis`, `اتجاه`, `is X growing`, `hype` | historical | `templates/trend-analysis.md` | `research/trends/` |
| GitHub Intelligence | `github intelligence`, `repo health`, `is this repo maintained` | snapshot | `templates/github-intelligence.md` | `research/github/` |
| Technology Radar | `technology radar`, `radar`, `ADOPT/TRIAL/ASSESS/HOLD` | none | `templates/technology-radar.md` | `research/radar/` |
| Learning Roadmap | `learning roadmap`, `how to learn X`, `خطة تعلّم` | none | `templates/learning-roadmap.md` | `research/roadmaps/` |
| Project Applicability | `project applicability`, `does X fit our stack`, `ملاءمة` | none | `templates/project-applicability.md` | `research/applicability/` |

## Manual execution

OpenCode V2 loads a skill by calling its `skill` tool with the exact path-derived ID. The documented user-side way to force that load is to start the prompt with `@<skill-id>`. Plain wording such as `Run github-intelligence ...` is only a natural-language request and does not guarantee exact skill selection. When selection matters, use `@<id>`.

| Mode | Prompt form | Behavior |
|---|---|---|
| Direct | `@<specialized-id> ...` | Executes exactly that skill. No other skill is loaded; the task is not expanded into unrelated domains. |
| Orchestrated | `@technology-intelligence ...` | The coordinator selects relevant specialized skills, delegates when available, or runs them inline, then writes one consolidated report. |
| Scheduled | none | Existing daily/weekly automations run unchanged. Manual runs never create, edit, pause, or delete them. |

If only a skill ID is supplied with no topic, the skill explains its capability in one English sentence and asks one concise question. Standard Research is the default.

| Depth | Output |
|---|---|
| Quick | Concise findings per template section, key sources, and a short recommendation. |
| Standard | Structured analysis, evidence ledger, separated facts/analysis/recommendations, and next actions. Default. |
| Deep | Comprehensive investigation, technical comparisons, limitations, conflicting evidence, missing-data marks, and a decision-ready recommendation. |

### Optional research parameters

All parameters are optional: **research topic**, **technology/framework**, **time range**, **research depth**, **target platforms**, **preferred sources**, **comparison targets**, and **expected output format**. An unsupported output-format request is reported and replaced by the skill's mapped template.

### Example prompts for every skill

| Skill ID | Example prompt |
|---|---|
| `technology-intelligence` | `@technology-intelligence Run Orchestrated Mode: compare Spring Boot and ASP.NET Core, Deep Research.` |
| `tech-news-researcher` | `@tech-news-researcher Quick Research: what changed in OpenCode in the last 24 hours?` |
| `ai-tools-researcher` | `@ai-tools-researcher Discover the latest AI coding agents, Standard Research.` |
| `developer-tools-researcher` | `@developer-tools-researcher Compare OpenCode with Claude Code on Windows.` |
| `engineering-best-practices` | `@engineering-best-practices Deep Research on modern DDD practices.` |
| `framework-researcher` | `@framework-researcher Compare Spring Boot with ASP.NET Core.` |
| `skills-discovery` | `@skills-discovery Discover Agent Skills and MCP servers for OpenCode V2.` |
| `technology-trend-analyst` | `@technology-trend-analyst Analyze AI-assisted software development trends.` |
| `github-intelligence` | `@github-intelligence Research new Java open-source projects.` |

### Manual output locations

| Skill family | Template | Folder |
|---|---|---|
| Tech news, ≤24 hours | `templates/daily-report.md` | `research/daily/` |
| Tech news, ≤7 days | `templates/weekly-report.md` | `research/weekly/` |
| AI tools, developer tools, practices, frameworks, skills discovery | `templates/deep-research.md` or `templates/comparison.md` | `research/deep-research/` or `research/comparisons/` |
| Trend Analysis | `templates/trend-analysis.md` | `research/trends/` |
| GitHub Intelligence | `templates/github-intelligence.md` | `research/github/` |
| Technology Radar | `templates/technology-radar.md` | `research/radar/` |
| Learning Roadmap | `templates/learning-roadmap.md` | `research/roadmaps/` |
| Project Applicability | `templates/project-applicability.md` | `research/applicability/` |

Reports are Arabic with English technical terms, use dated descriptive filenames, preserve prior files, include original source links and publication/release dates, separate facts/analysis/recommendations, and are followed by a knowledge note plus a `knowledge/INDEX.md` entry when appropriate. Full contract: `references/manual-execution.md`.

## Installation (already applied in this environment)

Skills are registered globally through `C:\Users\abood\.config\opencode\opencode.json`:

```json
{
  "$schema": "https://opencode.ai/config.json",
  "skills": [
    "D:/learning_concepts/docker_learning/technology-intelligence/skills"
  ]
}
```

The skill files themselves stay in this workspace as the single source of truth. Config changes apply live; `opencode reload` forces a reload. No restart is needed.

**Portability caveat:** the `skills` entry is an absolute path tied to this machine. On another machine, update the path or copy `technology-intelligence/skills` into that machine's `~/.config/opencode/skills` directory. Other agents may discover skills from `.claude/skills` or `.agents/skills` instead; the Markdown files are portable, but registration is agent-specific.

## Usage

Mention the coordinator explicitly when you want orchestration, or the exact specialized ID when you want one skill only:

```text
@technology-intelligence شغّل Daily Radar لآخر 24 ساعة
@technology-intelligence اعمل Weekly Intelligence لهذا الأسبوع
@technology-intelligence Deep Research عن Model Context Protocol
@technology-intelligence قارن بين Clean Architecture و Vertical Slice Architecture
@technology-intelligence ابحث عن MCP servers و Agent Skills جديدة
@technology-intelligence Trend Analysis عن OpenCode
@technology-intelligence GitHub Intelligence لـ anomalyco/opencode
@technology-intelligence Technology Radar لأدوات AI-assisted development
@technology-intelligence Learning Roadmap لـ Apache Camel
@technology-intelligence Project Applicability لـ RabbitMQ في ASP.NET Core
```

You can also just ask naturally — for example, "what changed in .NET and AI tools this week?" — and the model will load the coordinator from its `description`. English chat output stays English; the generated report is Arabic.

## Structure

```text
technology-intelligence/
├── README.md                     ← this file
├── references/                   ← shared standards (one source of truth)
│   ├── research-standard.md      ← source priority, evidence ledger, hard rules
│   ├── evaluation-framework.md   ← 12 criteria, 4 priority levels, decision record
│   ├── report-format.md          ← 10-section report, language, checklist
│   ├── domains.md                ← domain → owner skill map
│   ├── platform-notes.md         ← OpenCode specifics and portability
│   ├── trend-analysis.md         ← trend states and no-fabrication rules
│   ├── github-intelligence.md    ← official GitHub API evidence and health signals
│   ├── radar-classification.md   ← ADOPT / TRIAL / ASSESS / HOLD
│   ├── learning-roadmap.md       ← prerequisites, steps, hands-on projects
│   ├── project-applicability.md  ← stack fit, migration cost, risks
│   ├── knowledge-management.md   ← historical and longitudinal note rules
│   └── manual-execution.md       ← direct/orchestrated/scheduled manual contract
├── skills/                       ← nine model-invoked skills
│   ├── technology-intelligence/
│   ├── tech-news-researcher/
│   ├── ai-tools-researcher/
│   ├── developer-tools-researcher/
│   ├── engineering-best-practices/
│   ├── framework-researcher/
│   ├── skills-discovery/
│   ├── technology-trend-analyst/
│   └── github-intelligence/
├── templates/                    ← 9 report templates
├── research/
│   ├── daily/ weekly/ deep-research/ comparisons/
│   └── trends/ github/ radar/ roadmaps/ applicability/
└── knowledge/
    ├── technologies/ frameworks/ tools/ architecture/ best-practices/
    ├── history/ trends/ github/ radar/ roadmaps/ applicability/
    ├── KNOWLEDGE-NOTE-TEMPLATE.md
    ├── EXTENDED-NOTE-TEMPLATES.md
    └── INDEX.md
```

## Research standard (summary)

1. Official documentation → 2. official release notes/changelogs → 3. official GitHub repo → 4. official engineering blog → 5. reputable technical publication → 6. papers/reports → 7. community discussions (supplementary only).

Every important finding records original URL, publisher, publication date, release date when applicable, status (`stable`/`beta`/`preview`/`experimental`), compatibility, license/cost, maintenance, and limitations. Unverifiable claims are explicitly marked `غير موثّق`. Nothing is invented: no dates, stars, statistics, versions, or capabilities. Discovery time is never presented as release time. See `references/research-standard.md` for the full contract.

## Evaluation

Every finding is rated **HIGH PRIORITY**, **MEDIUM PRIORITY**, **LOW PRIORITY**, or **NOT RECOMMENDED**, with a reason, evidence, risk, and next action. Popularity is not treated as quality. Full criteria: `references/evaluation-framework.md`.

For adoption posture, `references/radar-classification.md` maps evidence to **ADOPT**, **TRIAL**, **ASSESS**, or **HOLD**. A radar ring is not the same thing as priority: a HIGH-priority item can remain TRIAL until local evidence exists.

## Phase 2 capabilities

- **Trend Analysis** reads dated observations from prior daily/weekly reports and `knowledge/trends/`, then labels signals EMERGING, ACCELERATING, STABLE, DECLINING, or FADED / HYPE. A single observation is a baseline, never a trend (`references/trend-analysis.md`).
- **GitHub Intelligence** uses official GitHub API endpoints with access dates for creation, releases, commits, contributors, license, and documentation. Stars are only a dated popularity proxy, never the quality verdict (`references/github-intelligence.md`).
- **Technology Radar** records ADOPT / TRIAL / ASSESS / HOLD with reasoning, prior ring, risk, and a review trigger (`references/radar-classification.md`).
- **Learning Roadmaps** separate essential from optional prerequisites, use official resources, and include hands-on projects tied to the user's stacks (`references/learning-roadmap.md`).
- **Project Applicability** gives FIT / PARTIAL FIT / NO FIT / UNKNOWN for .NET, Java/Spring, Python/Django, Docker/Kubernetes, messaging, databases, distributed systems, DDD, and AI-assisted development (`references/project-applicability.md`).

Historical and longitudinal records live in the extended `knowledge/` folders and are linked through `knowledge/INDEX.md`; earlier observations are appended, never overwritten.

## Scheduled runs

| Automation | Trigger (UTC+03:00) | Action |
|---|---|---|
| Technology Intelligence — Daily Radar | every day 20:00 | Fresh `general` subagent session; Mode A report into `research/daily/` |
| Technology Intelligence — Weekly Intelligence | every Friday 16:00 | Fresh `general` subagent session; Mode B report into `research/weekly/` |

The harness accepts IANA timezone names only; these use `Asia/Riyadh` (UTC+03:00, no DST), equivalent to the system's `Arab Standard Time`. A `general` subagent has fresh context but cannot launch further subagents, so scheduled runs follow the coordinator's sequential-inline fallback. Triggers only fire while OpenCode is running; a missed trigger is not replayed automatically. No other monitoring is configured. Manual runs are independent and never change these automations. Manage them with the harness automation tools (`automation.list`, `automation.delete`, `automation.pause`/`resume`).

## Platform compatibility

- **OpenCode V2 (v2.4.2 here):** skills load by exact path-derived ID with the `skill` tool; users force exact selection with `@<id>` in the prompt, while plain `Run <skill-name>` is not a guaranteed invocation; `subagent` delegation is available and used when present; live config reload via `opencode reload`.
- **Other agents:** may not support subagents, cross-skill invocation, or scheduling. The coordinator then runs specialized skills sequentially inline. Do not claim delegation or continuous monitoring on those platforms.
- Frontmatter is kept portable: `name` + `description` only. OpenCode-specific fields are intentionally absent.

## Maintenance

- Add a skill: create `skills/<kebab-case-id>/SKILL.md`, give it a distinct `description` trigger, point to `../../references/...`, and add it to `references/domains.md`.
- Change a standard once in `references/`, never in individual skills.
- Before writing a report, search `research/` and `knowledge/` for the same topic or sources; update rather than duplicate.
- Source basis: OpenCode V2 [Skills](https://opencode.ai/docs/skills/) and [Agents](https://opencode.ai/docs/agents/) docs, and Anthropic's [Agent Skills repository](https://github.com/anthropics/skills). The specification site `agentskills.io/specification` was unreachable from this environment, so no unverified spec detail is asserted.
