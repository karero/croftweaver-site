# DIFF review: `/compare`, the Wix Headless Kit row links /from-wix

Branch `content/compare-wix-row-link`, base `3f8a3a9` (origin/main). A row in `src/data/compare.ts` may
carry its own pointer to a page of this site (`more`), shown after its statement and date; the Wix
Headless Kit row uses it for `/from-wix`. `src/pages/compare.astro` renders it and `tests/seo.spec.ts`
holds it. Follow-up from the trail of the /compare rivals of 1 December 2026
(`REVIEW-diff-2026-12-01-compare-rivals.md`).

Depth: **Normal** (the template, data and a test ship; no box, user data, logins, money, deletion or
schema). Seats: **Codex alone (REVIEW-RULES)**, with a fresh-eyes Sonnet sub-agent. Verdict: **CLEAN at
round 1**, no finding. The owner's words, 2026-12-02: "link the Wix row to /from-wix".

| Round | Head | Reviewers | seconds, tokens per seat | BUG/RISK/NIT |
|---|---|---|---|---|
| 1 | `e57e819` | codex gpt-6.1-sol · fresh-eyes Sonnet sub-agent (high) | codex 118 s / 55,318 · fresh-eyes 42 s / 103,600 | codex 0 / 0 / 0 · fresh-eyes 0 / 0 / 3 |

| Id | Kind | Seat | Finding | Disposition |
|---|---|---|---|---|
| R1-1 | NIT | fresh-eyes | the new test checks only one way: a row without `more` is not asserted to show no extra link | declined: rendering is driven by the data, so the two cannot drift apart; the `checked` branch asserts the opposite only because a stray date would be a false statement |
| R1-2 | NIT | fresh-eyes | the header comment of `compare.ts` does not name a row's `more`; the group's `more` is not named either | declined: matches existing practice |
| R1-3 | NIT | fresh-eyes | the row names Wix's own kit and the link is about leaving Wix, with no lead-in between them | declined, reported to the owner: the label states what the page is, as the group's link does |

Codex's one UNVERIFIABLE entry concerns the row's unchanged capability claims (reviewed with the
rivals of 1 December), not this change.

Seeded failure: with the row's link left out of `compare.astro`, `tests/seo.spec.ts` failed with
"skills: the row for Wix Headless Kit does not link /from-wix"; the file was restored and rebuilt.

Checks on `e57e819`: `astro check` 0 errors; build OK; `seo`, `tone`, `links`, `anchors`, `orphans` and
`a11y` specs: 221 passed.
