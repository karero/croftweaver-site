# DIFF review: the new page /claude-code-website, and the shorter Claude Code section on /compare
Base `2d1ccb9` · depth: Normal · verdict: clean at `0d2e208` (2 rounds, 8 rows: 2 BUG, 1 RISK that the second reader also raised as a NIT, 2 NIT, 1 aside, 2 UNVERIFIABLE groups; both BUGs and both NITs fixed, the RISK refuted as settled by the approved plan) · made by session `local_02b03b26-5d34-4d7a-9253-6ff16f04375a`, started by the Croftweaver manager `local_b167fc3a-03fc-48fb-89ed-3818dcde3251`

Task: a new page, https://croftweaver.com/claude-code-website, on building a website with Claude Code, told through the two published tests of 26 and 31 October 2026. Both result tables and their notes move there from /compare, which keeps a summary of each test under its old anchors (`#one-comparison`, `#one-change`). The text follows the approved draft in the private hub's `claude-code-page/` (PLAN gate clean after 3 rounds; the owner's go on 2 December 2026).

Depth and seats: Normal, because the diff adds shipped page text to a live site and touches no High-row topic (REVIEW-RULES). Codex alone (REVIEW-RULES), `--seat codex`, plus the round-1 fresh-eyes pass on Sonnet (Agent tool), as the plan asked.

Evidence sent (`--evidence`), 17 READs: the draft's Parts 1-3 (the text) and Part 4 (the source of every figure); the private run records `B-RUNS.md` and `M-RUNS.md`; `COMPARISON.md`, `MAINTENANCE.md` and `BRIEF.md` from both public test repositories; excerpts of both transcripts and of the stopped attempt's; the accessibility and SEO tests of the site built with Croftweaver at `e60fc67`; Claude Code's overview, fetched on 2 December 2026, with both quotes found in it; the four free tools and the brief link, each HTTP 200; the canonical links and sitemap of the site built on its own, read live. The fresh-eyes reader also had both public repositories cloned whole.

The claims sweep (`sweep_claims.sh --base origin/main` over the pages, `llms.txt` and the docs) listed 82 sentences, nearly all the draft's own. The builder checked the transcript lines behind the two full test runs (2 failed and 137 passed; then 139 passed) before round 1.

Changes from the draft:
- The brief's made-up address is written `jo&#64;example.com`: `tests/email.spec.ts` fails a plain address in the served HTML, and the page renders the same text.
- "The sites were built with Croftweaver 0.33 and changed with 0.34, both with Claude Code 2.1.308" became "The site with Croftweaver was built with 0.33 and changed with 0.34, and both tests used Claude Code 2.1.308": only one site used Croftweaver. A correction of fact, approved by the manager on 2 December 2026; sources `MAINTENANCE.md` (with) and `M-RUNS.md`.
- `CLAUDE_CODE_CHECKED` is now 2 December 2026, the day the overview was read again (the draft's Part 4 asked for it); both quotes still stand, on both pages.

Gate `20261202T200601Z-91841`.

| Round | Head | Seconds, tokens |
|---|---|---|
| 1 | `9184dde` | Codex 228 s / 90,972; fresh-eyes Sonnet 196 s / 190,631 (whole subagent) |
| 2 | `0d2e208` | Codex 94 s / 59,806 (verify, delta `9184dde..0d2e208`; the merged PR #223 files were in the delta and named as out of scope): no BUG, RISK or NIT |

Between the rounds `origin/main` (`c475787`, PR #223, the Wondel.ai row) was merged in; it touches `src/data/compare.ts` and `docs/competitors.md` in other places, with no conflict.

| Sev | Round | Seat | Finding | Status | Evidence |
|---|---|---|---|---|---|
| BUG | 1 | Codex | The page's header comment said the entity keeps the email test failing "any real address"; an address written with an entity passes it. | fixed: the comment says the test fails a plain address in the served HTML, and that a real one goes in `<EmailLink>` | `tests/email.spec.ts:16-22`, verified in round 2 |
| BUG | 1 | Codex | The test comment says "every column head", but the loops skipped "Measure" and counted no heads. | fixed: each table's heads are checked as one array, `['Measure', ...names]`, which also checks the count | mutation: renaming the first "Measure" head to "Measures" fails "the comparison column heads" |
| RISK | 1 | Codex; fresh-eyes (as NIT) | Times, costs and derived figures are typed by hand in the running text of both pages; a corrected table value could leave the prose behind while tests pass. | refuted: settled by the approved plan, step 3 ("No new check for the figures in running text … Nothing fails if that is forgotten"), after its PLAN gate cut such a check (row 22). The comment above the tables in `src/data/compare.ts` names both pages. Both seats compared every figure with its source and found them right | `claude-code-page/PLAN.md` in the private hub |
| NIT | 1 | fresh-eyes | The limits list said "The sites were built with Croftweaver 0.33 and changed with 0.34", as if both sites used Croftweaver. | fixed with the manager's approval: "The site with Croftweaver was built with 0.33 and changed with 0.34, and both tests used Claude Code 2.1.308." | `MAINTENANCE.md` (with): "The site keeps its 0.33 tests and bundled skills"; `M-RUNS.md` |
| NIT | 1 | fresh-eyes | The summary's two links on /compare were looked for anywhere in the section, so a summary could lose its links and the test pass. | fixed: looked for in the last paragraph after `#one-change` | mutation: moving the limits link into the `#one-comparison` paragraph fails "the summary links their limits" |
| aside | 1 | fresh-eyes | Moving the notes word for word repeats some facts (the change is told twice, the stopped attempt three times; "mistakes" beside "faults"). | left as the draft has it: the draft asks for the notes word for word | the draft, Part 1 |
| UNVERIFIABLE | 1 | Codex | Historical runs, tool scores and the overview's text rest on the published records and a grep of the fetched page, not on captures of the original tools. | left: the page attributes each figure to its record, and every record is public or in the evidence | READs 3-6, 13 |
| UNVERIFIABLE | 2 | Codex | That the plan settled the RISK, and that the two mutations failed as said: neither the plan nor the mutation output was in the evidence. | settled here: the plan is quoted above; the mutation runs failed with the messages quoted above (Playwright, 2 December 2026) | — |

Checks on `0d2e208`, after the last page edit: `npm run check` 0 errors, 0 warnings, 1 hint (in `tests/phone-images.spec.ts`, untouched); `npm run build` complete; `npm test` 598 passed, 1 skipped (`tests/language-versions.spec.ts:27`, which skips on a site without language versions, as on main); every `tests/check_*.sh` passed, `check_analytics_gate.sh` and `check_ship_push.sh` included. Both pages were looked at in a browser at 1280 and 360 pixels wide, light and dark: the tables stack on a phone, and on none of /claude-code-website, /compare, /start and /ai-website-seo-checklist is the document wider than the window.
