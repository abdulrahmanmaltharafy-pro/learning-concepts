---
title: OpenCode
type: trend
status: mixed
sources:
  - https://api.github.com/repos/anomalyco/opencode/releases?per_page=8
  - https://api.github.com/repos/anomalyco/opencode
  - https://github.com/anomalyco/opencode/releases/tag/v2.4.3
  - https://opencode.ai/changelog/v2.4.3
  - https://opencode.ai/changelog/v2.4.2
  - https://opencode.ai/changelog/v2.4.1
  - https://opencode.ai/docs/skills/
updated: 2026-11-30
state: STABLE
---

# OpenCode — trend history

| Date | Signal | Value | Source | Report |
|---|---|---|---|---|
| 2026-11-16 | `process-daemon-v0.6.0` published (separate release line, excluded from core cadence axis) | `v0.6.0`, `draft: false`, `prerelease: false` | [GitHub API releases](https://api.github.com/repos/anomalyco/opencode/releases?per_page=8) | [Trend Analysis 2026-11-30](../../research/trends/2026-11-30-trend-analysis-opencode.md) |
| 2026-11-17 | `v1.19.6` published (older line, context only) | `v1.19.6`, `stable` | [GitHub API releases](https://api.github.com/repos/anomalyco/opencode/releases?per_page=8) | [Trend Analysis 2026-11-30](../../research/trends/2026-11-30-trend-analysis-opencode.md) |
| 2026-11-18 | `v2.3.1` and `v2.3.2` published | two `stable` releases | [GitHub API releases](https://api.github.com/repos/anomalyco/opencode/releases?per_page=8) | [Trend Analysis 2026-11-30](../../research/trends/2026-11-30-trend-analysis-opencode.md) |
| 2026-11-23 | `v2.4.0` and `v2.4.1` published; Extensions adds `ctx.experimental.automation` | two `stable` releases; changelog dated 2026-11-23 | [changelog v2.4.1](https://opencode.ai/changelog/v2.4.1) | [Trend Analysis 2026-11-30](../../research/trends/2026-11-30-trend-analysis-opencode.md) |
| 2026-11-26 | `v2.4.2` published; automations continue after a failed run; archived-session send covers skills | `stable`, dated 2026-11-26 | [changelog v2.4.2](https://opencode.ai/changelog/v2.4.2) | [Deep Research 2026-11-30](../../research/deep-research/2026-11-30-agent-skills.md) |
| 2026-11-29 | `v2.4.3` published; Automations view shipped in Desktop; per-version MCP skill approval; `context.tool.call`; flag-gated APIs | `v2.4.3`, `stable`, `draft: false`, `prerelease: false`, `immutable: true` | [changelog v2.4.3](https://opencode.ai/changelog/v2.4.3) | [Daily Radar 2026-11-30](../../research/daily/2026-11-30-daily-radar.md) |
| 2026-11-30 | Repository metadata snapshot: `pushed_at = 2026-11-30T14:40:00Z` | push activity on 2026-11-30; prior snapshot recorded `13:49:08Z` the same day | [GitHub API repository metadata](https://api.github.com/repos/anomalyco/opencode) | [Trend Analysis 2026-11-30](../../research/trends/2026-11-30-trend-analysis-opencode.md) |
| 2026-11-30 | Skills documentation opened; no publication date on the page | `n/a` for date; content verified at access time | [Skills docs](https://opencode.ai/docs/skills/) | [Deep Research 2026-11-30](../../research/deep-research/2026-11-30-agent-skills.md) |

## Current interpretation

- **Core release cadence — STABLE.** Four dated observations on the release axis: 2026-11-18, 2026-11-23 (`v2.4.0`/`v2.4.1`), 2026-11-26 (`v2.4.2`) and 2026-11-29 (`v2.4.3`). No verified sustained increase or decrease and no deprecation notice, so neither ACCELERATING nor DECLINING is assigned. Star counts and asset download counts were deliberately excluded as popularity proxies.
- **Desktop Automations view — EMERGING.** Two dated observations on the same axis: the 2026-11-26 changelog records automation behaviour after a failed run, and the 2026-11-29 changelog records the Automations view shipped to all Desktop builds (#66393, #66899). This is verified availability inside the tracked period, not announcement only.
- **Per-version MCP skill approval — EMERGING, baseline established 2026-11-29.** A single dated observation (#66731 in `v2.4.3`) establishes a baseline; it does not by itself establish a trend.
- **Skills mechanism — baseline established 2026-11-30.** The official Skills page was opened but carries no publication date, and no earlier dated observation of the same axis exists in prior reports. Any temporal claim about the document or the `SKILL.md` format is `غير موثّق`.
- **SDK / Code Mode APIs — EMERGING with baseline mark.** `v2.4.2` (2026-11-26) and `v2.4.3` (2026-11-29) show an expanding SDK surface, but `agent()` / `llm()` and the Windows worker are behind `codemode_agents` and `machines`; no verified default-availability date exists.
- **Repository maintenance — STABLE.** Two same-day `pushed_at` snapshots (2026-11-30T13:49:08Z in the earlier report, 2026-11-30T14:40:00Z in this round) confirm continued activity within one day; they do not support a multi-day cadence claim.
- **Hype versus progress:** stable availability, dated official changelogs and security-relevant fixes (`context.tool.call` preserves validation, hooks and permission checks; MCP OAuth fixes) support technical progress. The caveat is flag-gated capabilities and the absence of adoption metrics; no FADED / HYPE verdict is warranted.
- **Missing evidence:** no weekly or earlier daily reports before 2026-11-16; no official adoption or production-use case studies; no publication date on the Skills documentation page; no default-availability date for flag-gated features; no OpenCode-specific advisory opened in this round; the local `v2.4.2` installation in the deep-research report is a workspace file check, not an official web source.

## Recommendation

Keep `state: STABLE` as the overall reading for release cadence and maintenance; keep the per-signal states above separate rather than merging them into one growth claim. Next action: monitor the next two stable releases and re-check the Automations view and MCP per-version approval prompts in an isolated project before wider use; do not build production workflows on flag-gated APIs until a dated default-availability source appears. Review trigger: a new `stable` release after `v2.4.3`, an official deprecation notice, a dated changelog for the Skills documentation, or the first official adoption/production evidence. Corrections to any row must be appended with a `correction` label and date, never overwritten.
