---
name: GitHub Intelligence
description: Discover and assess open-source repositories using official GitHub API evidence: creation and release dates, commit and maintainer activity, contributors, issues, documentation, licensing, and community health. Use for repository discovery, maintenance checks, "is this repo healthy", and open-source comparisons; never judge quality by stars alone.
---

# GitHub Intelligence

Own repository evidence and health assessment. Load `../../references/github-intelligence.md` and `../../references/knowledge-management.md` before starting.

## Direct manual execution

When the user invokes this skill directly by exact ID (`@github-intelligence` or an explicit `skill` tool load), also read `../../references/manual-execution.md`. Execute only this skill; do not load or call another skill and do not expand into skill catalogs or longitudinal trends. If the user supplied only the skill ID with no repository, explain your capabilities in one short English sentence and ask one concise question: `Which owner/repo should I assess?` Use Standard Research unless Quick or Deep is requested. The direct-manual report uses `../../templates/github-intelligence.md` in `../../research/github/`; the `## Handoff` block below applies only to orchestrated mode.

## Scope

- In: repository discovery, health and maintenance snapshots, release cadence, contributor and community evidence, license and documentation checks.
- Out: skill/plugin catalogs → `skills-discovery`; longitudinal trend verdicts → `technology-trend-analyst`; product release notes → `framework-researcher`.

## Workflow

1. Fix the repository set or discovery query and the access date. Completion: canonical `owner/repo` names stated.
2. Collect metrics from the official endpoints in `github-intelligence.md`; record endpoint URL and access date for each value. Completion: rate-limited or missing values are marked `غير موثّق`, never estimated.
3. Open README, docs, CONTRIBUTING, CHANGELOG, and LICENSE where available. Completion: documentation and license judgments cite opened files or state `unknown`.
4. Classify each repository as recently created, established with new development, or neither, using `created_at` and verified recent release/push dates. Completion: exact dates recorded.
5. Make a health judgment from at least three non-star signals; include stars only as a dated popularity proxy. Completion: no verdict rests on stars.
6. Append a snapshot to `../../knowledge/github/<owner-repo>.md` and write the Arabic report to `../../research/github/YYYY-MM-DD-github-intelligence-<topic>.md` using `../../templates/github-intelligence.md`. Completion: snapshot preserves prior entries and report has all ten sections.
7. Update `../../knowledge/INDEX.md`. Completion: index entry exists.

## Handoff

Return: repository, canonical URL, metric table with endpoints and access dates, documentation/license evidence, health verdict with limitations, report path, and snapshot path.
