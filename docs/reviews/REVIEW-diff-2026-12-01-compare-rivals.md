# DIFF review — `/compare`: seven rivals added on 1 December 2026

Branch `claude/compare-december-b60e99`, base `c3112f3` (origin/main). Adds Durable and Hostinger Website
Builder to the hosted group; Go for Launch, the Omnia migration skill, website-rebuild-skill, Wix Headless Kit
and Webflow's skills to the skills group; a per-row `checked` date, its render and its test. Sources and quotes:
`docs/competitors.md`, "Rivals added on 1 December 2026".

Depth: **Normal** (`src/data/compare.ts` and `src/pages/compare.astro` ship, so never Light; claims about
named rivals; no box, user data, logins, money, deletion or schema). Seats: **Codex alone (REVIEW-RULES)**,
with a fresh-eyes Sonnet sub-agent in round 1, and the claims sweep on the round-1 fixes. Verdict: **CLEAN at
round 2**. The owner's words, 2026-12-01: "Edit https://croftweaver.com/compare. Add Omnia,
website-rebuild-skill, Durable and Hostinger."; "Edit https://croftweaver.com/compare. Add Wix's own agent
skill to the "Skills for AI coding assistants" group, with an honest "choose it when". Today's run would add
Webflow's skills and Go for Launch beside it."; "Yes, start them".

| Round | Head | Reviewers | seconds, tokens per seat | BUG/RISK/NIT |
|---|---|---|---|---|
| 1 | `68e0425` | codex gpt-6.1-sol · fresh-eyes Sonnet sub-agent (high) | codex 134 s / 51,510 · fresh-eyes 127 s / 139,414 | codex 0 / 2 / 0 · fresh-eyes 1 / 3 / 5 |
| 2 | `82d0e0d` | codex gpt-6.1-sol (medium, verify) | codex 134 s / 71,701 | 0 / 0 / 0 |

Round 1 counted once per finding: 1 BUG, 3 RISK (two raised by both seats), 5 NIT.

| Id | Kind | Seat | Finding | Disposition |
|---|---|---|---|---|
| R1-1 | BUG | fresh-eyes | `BUILDER_OR_ASSISTANT.what` said the AI website builders are the AI app builders, while Durable, a hosted builder whose AI makes the site, joins the hosted group | fixed: "the AI app builders, and the hosted website builders whose own AI makes the site" |
| R1-2 | RISK | fresh-eyes | Durable "for small businesses" is not on Durable's pages | fixed: "An AI website and business builder" |
| R1-3 | RISK | both | the new Croftweaver clause "keeps every page as files in your own repository" implied the rivals do not (Omnia, Go for Launch and website-build-kit keep files in git) and overreached for established sites | fixed: clause removed; `chooseCroftweaver` is as before. `docs/competitors.md` says why |
| R1-4 | RISK | both | the group-date assertion used `section.locator('time')`, which matches two elements once a dated group holds a dated row; Playwright's strict mode then fails | fixed: scoped to `p.needs time` |
| R1-5 | NIT | fresh-eyes | Go for Launch "a PageSpeed score of 100" understates its gate | fixed: "PageSpeed scores of 100 in all four categories, on mobile and desktop" |
| R1-6 | NIT | fresh-eyes | the header comment did not give the date precedence (row, group, page) | fixed |
| R1-7 | NIT | fresh-eyes | the new test comment ran past the line width | fixed: rewrapped |
| R1-8 | NIT | fresh-eyes | Go for Launch does not call itself a skill | declined: its row says what it is (documentation, checklists, templates, verifiers, guidance for maintenance by AI agents); the owner named it for this group |
| R1-9 | NIT | fresh-eyes | the Wondel.ai row's counts (51 skills, 14 journeys) are stale against its README | not in this change's scope; recorded in `docs/competitors.md` and listed as a follow-up in the PR (this repo has no BUGLOG) |

Codex round 1 also listed UNVERIFIABLE claims (Go for Launch's "verifiers", Omnia, Durable and Hostinger read
from a sub-agent's quotes, Croftweaver's "every page"). The Croftweaver clause went (R1-3); the rival rows
restate quotes kept in `docs/competitors.md` from each rival's own page, read on 2026-12-01.

Claims sweep (`sweep_claims.sh --base 68e0425`): 19 sentences added or changed by the fixes, all consistent
with their sources.

Seeded failure: with the row-date render removed from `compare.astro`, `tests/seo.spec.ts` failed with
"hosted: the row for Durable: its own date"; the file was restored and rebuilt.

Checks on `82d0e0d`: `astro check` 0 errors, 0 warnings, 1 hint; build OK; Playwright, the full suite on
`68e0425`: 568 passed, 1 skipped (language-versions, nothing to compare); after the fixes, the `/compare`
tests in `seo` and `tone`: 29 passed.
