# DIFF review — `/compare`: lead-in before the Wix row's link

Branch `content/compare-wix-lead-in`, base `cecf4f0` (origin/main). The Wix Headless Kit row's link to
`/from-wix` now has the lead-in "Leaving Wix instead?", since the row is about staying on Wix and the
link is about leaving it. The owner chose this wording (option A of three shown in chat) on
2026-12-03; the answer was "a".

Depth: **Normal** (`src/data/compare.ts` and `src/pages/compare.astro` ship; a test changes). Seat:
**Codex alone (REVIEW-RULES)**.

| Round | Head | Reviewer | seconds, tokens | BUG/RISK/NIT |
|---|---|---|---|---|
| 1 | `a4dd46a` | codex gpt-6.1-sol | 124 s / 58,677 | 0 / 0 / 0 |

Codex listed three UNVERIFIABLE evidence claims: the owner's choice (made in chat), the built page,
and the seeded failure. The local `dist/` it read lacked the lead-in because the seeded-failure run
had rebuilt it from the mutated template; a rebuild after restoring shows "Leaving Wix instead?"
before the link.

Seeded failure: with `{e.more.lead}` removed from `compare.astro`, `tests/seo.spec.ts` failed with
"skills: the row for Wix Headless Kit: its lead-in before the link"; the file was restored.

Checks: `astro check` 0 errors; the `/compare` tests in `seo` and `tone`: 5 passed.
