# DIFF review: /from-wix links the guide page on moving and rankings
Base `ff64d16` · depth: Normal · verdict: clean at `6827d93` (1 round, 3 finding rows: 1 NIT, 2 UNVERIFIABLE) · made by the Croftweaver manager `local_b167fc3a-03fc-48fb-89ed-3818dcde3251`

Task: row 5 of the market research list names /from-wix as one of the pages that link to the new guide page (croftweaver/guide#35).

Depth and seats: Normal, because the diff changes shipped page text. Codex alone (REVIEW-RULES), plus the round-1 fresh-eyes pass on Sonnet. Gate `20261202T080355Z-72193`.

| # | Source | Kind | Finding | Disposition |
|---|---|---|---|---|
| 1 | fresh eyes | NIT | The link's source line is longer than its neighbours | Kept: other lines on the page are longer |
| 2 | Codex | UNVERIFIABLE | The guide page is not shown to be live | Merge condition: this PR merges only once https://guide.croftweaver.com/moving-without-losing-rankings answers 200 |
| 3 | Codex | UNVERIFIABLE | The guide's Google quotes were not checked against Google | Out of this diff: the guide page's own review covers them (croftweaver/guide#35) |

Checks at `6827d93`: `npm run check` and `npm run build` ok, `npx playwright test` 583 passed and 1 skipped.

Cost: 41,357 Codex tokens; fresh eyes 95,754 tokens (Sonnet).
