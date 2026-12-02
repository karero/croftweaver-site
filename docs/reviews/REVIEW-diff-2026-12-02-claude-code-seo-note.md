# Review: why SEO is below 100 (/claude-code-website)

2 December 2026. One sentence above the first results table. Daniel approved its wording. DIFF gate, Normal,
1 round: Codex alone (REVIEW-RULES), and a Sonnet second reader. Reviewed head `f49cbb9`.

| # | Source | Sort | Finding | Outcome |
|---|---|---|---|---|
| 1 | Codex, second reader | RISK | nothing shows that the noindex alone explains 66 and 69 | refuted: in Lighthouse 13.5.0, the version used, `is-crawlable` weighs 93/23 and the nine other SEO items 1 each. Nine passed and that one failed gives 9 / (9 + 93/23) = 69; without the image item, 8 / (8 + 93/23) = 66. The test's records name that item as the only one that failed |
| 2 | second reader | RISK, sorted as NIT | "told" and "invented" could be misread | kept: the approved wording; the note under the table says it at length |
| 3 | second reader | NIT | elsewhere the page says "asking" and "fictional" | kept, as 2 |

Tokens: Codex 29,417, Sonnet 92,256.
