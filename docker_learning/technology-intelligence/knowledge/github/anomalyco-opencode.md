---
title: anomalyco/opencode
type: github
status: mixed
sources:
  - https://api.github.com/repos/anomalyco/opencode
  - https://api.github.com/repos/anomalyco/opencode/releases?per_page=10
  - https://api.github.com/repos/anomalyco/opencode/commits?per_page=10
  - https://api.github.com/repos/anomalyco/opencode/contributors?per_page=10
  - https://api.github.com/repos/anomalyco/opencode/issues?state=all&sort=updated&per_page=10
  - https://raw.githubusercontent.com/anomalyco/opencode/dev/README.md
  - https://raw.githubusercontent.com/anomalyco/opencode/dev/CONTRIBUTING.md
  - https://raw.githubusercontent.com/anomalyco/opencode/dev/CHANGELOG.md
  - https://raw.githubusercontent.com/anomalyco/opencode/dev/LICENSE
updated: 2026-11-30
health: active
---

# anomalyco/opencode — repository snapshots

| Accessed | created_at | pushed_at | Latest release | License | Stars (proxy) | Endpoints |
|---|---|---|---|---|---|---|
| 2026-11-30 | 2025-04-30 | 2026-11-30 | `v2.4.3` / 2026-11-29T19:38:33Z (stable) | MIT | 230,161 (2026-11-30) | [repo](https://api.github.com/repos/anomalyco/opencode), [releases](https://api.github.com/repos/anomalyco/opencode/releases?per_page=10), [commits](https://api.github.com/repos/anomalyco/opencode/commits?per_page=10), [contributors](https://api.github.com/repos/anomalyco/opencode/contributors?per_page=10), [issues](https://api.github.com/repos/anomalyco/opencode/issues?state=all&sort=updated&per_page=10) |

## Health judgment

- **Verdict:** `active`; classification is **established with new development** — `created_at` is 2025-04-30, while `pushed_at` is 2026-11-30T14:40:00Z and `v2.4.3` was published 2026-11-29T19:38:33Z. `archived` = false.
- **Maintenance (verified):** latest sampled commit `bfb0740fff358fcf165912a705015b5a6971f2d7` at 2026-11-30T14:39:58Z with `verified: true`; seven `v2.x` releases appear inside the 10-release sample between 2026-11-13 and 2026-11-29, all non-prerelease and non-draft.
- **Documentation and licensing (verified):** `README.md`, `CONTRIBUTING.md`, `CHANGELOG.md`, and `LICENSE` were actually opened; MIT is confirmed both by the API `license` field and by the raw LICENSE text (`Copyright (c) 2025 opencode`). The linked docs site was not opened.
- **Community (partly verified):** the contributors sample (10 entries) ranges from 3099 down to 516 contributions and includes bot accounts; the issues/PRs sample shows PR #67350 merged by a MEMBER at 2026-11-30T14:39:59Z and issue #67291 closed as `not_planned` by a bot. Aggregate response time and total contributor count are `غير موثّق`.
- **Not verified / limitations:** CI configuration and test folders were not opened, so no code-quality claim is made; `open_issues_count` = 4191 does not separate issues from PRs; rate-limit header values were not exposed by the retrieval tool; the release and issue evidence are 10-item samples only. Stars (230,161, accessed 2026-11-30) are a dated popularity proxy and not part of the verdict.
- **History:** baseline established — no earlier GitHub snapshot existed for this repository. Full report: [GitHub Intelligence 2026-11-30](../../research/github/2026-11-30-github-intelligence-opencode.md).
