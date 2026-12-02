# DIFF review — `/compare`: Wondel.ai row follows its README

Branch `content/compare-wondel-counts`, base `4d799cb` (origin/main). The Wondel.ai skills row said
fifty-one skills; the repository's README (read 2 December 2026) lists 52 skills and 14 guided
journeys. The row now says fifty-two, with its own date (`DEC_2`, 2 December 2026). Sources and
quotes: `docs/competitors.md`, "Wondel.ai row re-read on 2 December 2026". The owner's words,
2026-12-02: "Can you fix this?", about the open item "the Wondel.ai counts".

Depth: **Normal** (`src/data/compare.ts` ships; a claim about a named rival). Seat: **Codex alone
(REVIEW-RULES)**; the diff is one row, a date constant and a note.

| Round | Head | Reviewer | seconds, tokens | BUG/RISK/NIT |
|---|---|---|---|---|
| 1 | `6933c1a` | codex gpt-6.1-sol | 91 s / 61,748 | 0 / 0 / 0 |

Codex listed one UNVERIFIABLE claim: that the GitHub description is "older" than the README (no
chronology was checked). Fixed by wording: it now says "differs from the README". The rest of the
note's claims it matched to the evidence excerpts.

Checks: `astro check` 0 errors; the `/compare` tests in `seo` and `tone` passed (5 in the first
run); the built `dist/compare.html` shows "Fifty-two skills ... Read on 2 December 2026".
