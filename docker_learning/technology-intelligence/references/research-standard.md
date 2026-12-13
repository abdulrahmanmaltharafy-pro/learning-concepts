# Research standard

Shared by all seven skills. Load it before any research step.

## Source priority (highest first)

1. Official documentation.
2. Official release notes and changelogs.
3. Official GitHub repository (releases, tags, maintainer issues and commits).
4. Official engineering blog.
5. Reputable technical publication.
6. Research paper or technical report.
7. Developer community discussion (Reddit, Hacker News, forums, Stack Overflow).

Community evidence is supplementary. A claim supported only by a community thread is marked `unverified` until an official source confirms it.

## Evidence ledger — required for every retained finding

Record each field; write `n/a` when it genuinely does not apply:

- Original source title and URL.
- Publisher / maintainer.
- Publication date (`YYYY-MM-DD`).
- Release date (`YYYY-MM-DD`) when applicable; distinguish announcement date from availability date.
- Status: `stable` | `beta` | `preview` | `experimental` | `deprecated`.
- Compatibility and platform support.
- Pricing and license when relevant.
- Maintenance signal: last commit or release date, or `unknown`; never guess.
- Known limitations and adoption risks.

Citation format used in reports:

`[Title](URL) — Publisher، نُشر YYYY-MM-DD، وُصول YYYY-MM-DD`

## Hard rules

- Never fabricate dates, statistics, star counts, versions, or capabilities.
- Never call an older technology "newly released" because it was discovered now. Discovery date is not release date.
- If a fact cannot be verified from an allowed source, label it `غير موثّق` and say what is missing.
- Prefer the earliest original source; a secondary article only points back to it.
- Separate what the source says from what you infer.
- For security items, name the advisory/CVE and affected versions; never infer impact beyond the advisory.
- Use the request's window (24h or 7 days) as a filter on publication/release dates, not on when you read about it.
- An empty result is a valid result: report "no verified developments" rather than filling the gap with weaker sources.

## Completion criterion

A research round is done only when every retained finding has a complete ledger, a status label, and an explicit verified/unverified mark.
