---
name: Developer Tools Researcher
description: Research day-to-day developer tooling: OpenCode, Claude Code, Cursor, GitHub Copilot, VS Code, IntelliJ IDEA, CLI tools, MCP servers, and productivity tools. Use for tool updates, setup, comparisons, and workflow improvements.
---

# Developer Tools Researcher

Own tools a developer installs and runs. Load `../../references/research-standard.md` before starting.

## Direct manual execution

When the user invokes this skill directly by exact ID (`@developer-tools-researcher` or an explicit `skill` tool load), also read `../../references/manual-execution.md`. Execute only this skill; do not load or call another skill and do not expand into out-of-scope domains. If the user supplied only the skill ID, explain your capabilities in one short English sentence and ask one concise question about the tool or platform. Use Standard Research unless Quick or Deep is requested. Follow the template and research folder mapped in `manual-execution.md`; the `## Handoff` block below applies only to orchestrated mode.

## Scope

- In: OpenCode, Claude Code, Cursor, GitHub Copilot, VS Code, IntelliJ IDEA, CLI tools, MCP servers as products, developer productivity tools.
- Out: AI models and assistants as capabilities → `ai-tools-researcher`; skill/plugin discovery lists → `skills-discovery`; general industry news → `tech-news-researcher`.

## Source shortlist

Official documentation, changelogs, CLI `--help` output, official extension marketplaces, GitHub Releases, and official pricing pages.

## Workflow

1. Identify the exact tool, version, and platform in scope. Completion: version and platform stated.
2. Verify install method, configuration shape, and compatibility from official docs only. Completion: no config field is guessed.
3. Fill the evidence ledger: release date, status, platform support, license/pricing, maintenance signal, known limitations, and security considerations. Completion: ledger complete.
4. For MCP servers, record transport, authentication model, and the tools/resources exposed as documented by the maintainer. Completion: capability claims trace to the maintainer's README or docs.
5. Return the handoff below. Completion: findings grouped for report sections 4, 5, and 9.

## Handoff

Return a compact list. For each finding:

- Section: 4 | 5 | 9
- Tool and version/status
- الحقائق المؤكدة: dated, source-backed facts
- التحليل: workflow impact and compatibility risk
- Evidence ledger (format in `research-standard.md`)
- Recommendation seed: HIGH | MEDIUM | LOW | NOT RECOMMENDED + reason

Do not write the final report; the orchestrator merges handoffs.
