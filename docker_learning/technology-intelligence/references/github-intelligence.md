# GitHub intelligence

Use for repository discovery, health assessment, and maintenance tracking. Load `research-standard.md` first.

## Official data collection

Prefer the GitHub REST API and record the exact endpoint and access date:

- Repo metadata: `https://api.github.com/repos/<owner>/<repo>` — `created_at`, `updated_at`, `pushed_at`, `license`, `default_branch`, `archived`.
- Releases: `https://api.github.com/repos/<owner>/<repo>/releases?per_page=...` — tag, `published_at`, `prerelease`, `draft`.
- Commits: `https://api.github.com/repos/<owner>/<repo>/commits?per_page=...` — latest commit date.
- Contributors: `https://api.github.com/repos/<owner>/<repo>/contributors?per_page=...` — contributor count sample; state that it is a sample if paginated.
- Issues/PRs: `https://api.github.com/repos/<owner>/<repo>/issues?state=all&sort=updated&per_page=...` — activity sample only.
- License file from the raw repository path when the API license field is `null`.

If an endpoint is rate-limited or unreachable, mark that metric `غير موثّق`; never estimate it.

## Quality signals — never stars alone

| Signal | How to verify |
|---|---|
| Maintenance | recent release/commit dates, open/closed issue sample, archived flag |
| Documentation | README, docs folder, CONTRIBUTING, CHANGELOG actually opened |
| Licensing | API `license` field or raw LICENSE file; state `unknown` if absent |
| Community health | contributor sample, maintainer response evidence from issues/PRs; otherwise `unknown` |
| Code quality | CI config, test folders, and reviewer-visible structure only after actually reading files; avoid broad claims from a quick glance |
| Adoption | official case studies or package registry numbers with access date, labelled as popularity proxy |

Stars may be reported as a weak popularity signal **only** with the access date and alongside the other signals above. Never use stars as the quality verdict.

## New vs established

- **Recently created:** `created_at` falls inside the requested window. State the exact date.
- **Established with new development:** older `created_at` plus a verified recent release or push inside the window.
- Discovery today does not make a repository new.

## Completion criterion

Every repository finding has a metric table with endpoint URLs and access dates, a stated limitation per metric, and a judgment that cites at least three non-star signals.
