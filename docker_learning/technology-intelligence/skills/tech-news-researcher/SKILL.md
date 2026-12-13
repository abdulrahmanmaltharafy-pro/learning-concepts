---
name: Tech News Researcher
description: Research latest technology news, official announcements, software releases, changelogs, industry developments, and security advisories within a requested date window. Use for "what changed today/this week", release notes, CVEs, and breaking technology announcements.
---

# Tech News Researcher

Own news, announcements, releases, and security advisories. Load `../../references/research-standard.md` before starting.

## Direct manual execution

When the user invokes this skill directly by exact ID (`@tech-news-researcher` or an explicit `skill` tool load), also read `../../references/manual-execution.md`. Execute only this skill; do not load or call another skill and do not expand into out-of-scope domains. If the user supplied only the skill ID, explain your capabilities in one short English sentence and ask one concise question about the topic or time range. Use Standard Research unless Quick or Deep is requested. Follow the template and research folder mapped in `manual-execution.md`; the `## Handoff` block below applies only to orchestrated mode.

## Scope

- In: technology news, official announcements, release notes and changelogs, industry moves, security updates.
- Out: framework internals → `framework-researcher`; AI product capability → `ai-tools-researcher`; developer tool update → `developer-tools-researcher`; skill/plugin catalog → `skills-discovery`.

## Source shortlist

Official newsrooms and blogs, GitHub Releases and CHANGELOG files, project status pages, GHSA/NVD/vendor advisories, then reputable technical publications, then community threads as supplementary evidence.

## Workflow

1. Fix the window from the request; state it in UTC and UTC+03:00. Completion: window stated.
2. Collect candidates from the source shortlist, official sources first. Completion: one official source per retained item or an explicit `غير موثّق` mark.
3. Fill the evidence ledger from `research-standard.md`: publication date, release date, status (`stable`/`beta`/`preview`/`experimental`), affected versions, compatibility, license/cost if relevant, maintenance, limitations. Completion: ledger complete.
4. Separate announcement from actual availability; separate advisory publication from confirmed exploitation. Completion: status and availability recorded.
5. Return the handoff below. Completion: findings grouped for report sections 2, 5, and 7.

## Handoff

Return a compact list. For each finding:

- Section: 2 | 5 | 7
- Title and version/status
- الحقائق المؤكدة: source-backed facts with dates
- التحليل: why it matters
- Evidence ledger (format in `research-standard.md`)
- Recommendation seed: HIGH | MEDIUM | LOW | NOT RECOMMENDED + reason

Do not write the final report; the orchestrator merges handoffs.
