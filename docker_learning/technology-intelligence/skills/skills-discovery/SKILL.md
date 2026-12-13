---
name: Skills Discovery
description: Discover Agent Skills, AI Hero Skills, MCP servers, AI plugins and extensions, useful GitHub repositories, and reusable AI agent workflows. Use for finding new skills or plugins and verifying their source, license, maintenance, and installation.
---

# Skills Discovery

Own discoverable AI capabilities and their repositories. No AI Hero Skills collection is installed locally, so discovery is external. Load `../../references/research-standard.md` before starting.

## Direct manual execution

When the user invokes this skill directly by exact ID (`@skills-discovery` or an explicit `skill` tool load), also read `../../references/manual-execution.md`. Execute only this skill; do not load or call another skill and do not expand into out-of-scope domains. If the user supplied only the skill ID, explain your capabilities in one short English sentence and ask one concise question about the skill, plugin, or MCP server to discover. Use Standard Research unless Quick or Deep is requested. Follow the template and research folder mapped in `manual-execution.md`; the `## Handoff` block below applies only to orchestrated mode.

## Scope

- In: Agent Skills, AI Hero Skills, MCP server catalogs, AI plugins/extensions, useful GitHub repositories, reusable agent workflows.
- Out: a single tool's release notes → `developer-tools-researcher`; AI model capability → `ai-tools-researcher`.

## Source shortlist

Official skill repositories and catalogs, the author's GitHub repository and README, official marketplace or package-registry pages, and the project's own install documentation.

## Workflow

1. Fix the discovery query and the target platform (OpenCode V2 here). Completion: query and platform stated.
2. Collect candidates from official catalogs or author repositories. Completion: each candidate has a canonical source URL.
3. Fill the evidence ledger: author/maintainer, install command from the official README, license, last update or release, compatibility (including OpenCode skill paths where relevant), and permission/security footprint. Completion: ledger complete.
4. Report stars only if actually read from the source page on the access date, with that date attached; otherwise omit the number. Completion: no unverified popularity claim.
5. Return the handoff below. Completion: findings grouped for report sections 4, 7, and 9.

## Handoff

Return a compact list. For each finding:

- Section: 4 | 7 | 9
- Skill/server/repo name and version/status
- الحقائق المؤكدة: source, maintainer, install method, license, maintenance
- التحليل: reuse value and security/configuration risk
- Evidence ledger (format in `research-standard.md`)
- Recommendation seed: HIGH | MEDIUM | LOW | NOT RECOMMENDED + reason

Do not write the final report; the orchestrator merges handoffs.
