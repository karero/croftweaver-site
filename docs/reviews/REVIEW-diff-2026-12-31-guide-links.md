# DIFF review: links from page text to the guide's own pages
Base `6fa5727` · depth: Normal · verdict: CLEAN at round 2 (no BUG or RISK open in the code; one ship condition) · made by the Croftweaver manager session `local_b167fc3a-03fc-48fb-89ed-3818dcde3251`.

Task: eight pages name a topic the free guide covers and now link that guide page in their text; a test holds the links in place.

Depth and seats: Normal, Codex alone (REVIEW-RULES): public text and a test, nothing in the High row. Fresh-eyes (Sonnet) in round 1, one run for this change and the guide's. Gate `20261231T112653Z-62803`.

| Round | Head | Artifact | Seconds, tokens |
|---|---|---|---|
| 1 | `3cac4e9` | full | Codex gpt-6.1-sol 79 s / 38,088; fresh-eyes (Sonnet 5.6) 95 s / about 80,000 (half of a shared run) |
| 2 | `72c09f8` | delta | Codex 66 s / 33,139 |

| id | Sev | Source | Round | Finding | Status | Evidence |
|---|---|---|---|---|---|---|
| F1, C1 | RISK | fresh-eyes, codex | 1 | the case study promises a dated log the live guide does not have yet | ship condition | ship the guide first, then this site |
| F2 | NIT | fresh-eyes | 1 | "made in robots.txt" is flatter than the guide's page | fixed | `72c09f8`: "mostly" |
| F3 | NIT | fresh-eyes | 1 | "the AI crawlers" implies a full list | fixed | `72c09f8`: "the main AI crawlers" |
| F4 | NIT | fresh-eyes | 1 | an older test's title was no longer exact | fixed | `72c09f8` |
| F5 | NIT | fresh-eyes | 1 | "Our guide" beside "the content guide", a skill | fixed | `72c09f8`: "Our free Croftweaver Guide" |

Claims: the session read the source of each guide page it links and opened each address on 31 December 2026 (all answered 200).

Checks at `72c09f8`: `npm run check` 0 errors, `npm run build`, Playwright 600 passed, 1 skipped, the eight `tests/check_*.sh`.
