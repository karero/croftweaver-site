# DIFF review: home FAQ "Will my site go offline if I stop paying?"
Base `589c4f3` · depth: Normal · verdict: clean at `eae0a8d` (2 rounds, 6 finding rows: 3 RISK, 2 NIT, 1 UNVERIFIABLE; every RISK and NIT fixed) · made by a session started by the Croftweaver manager `local_b167fc3a-03fc-48fb-89ed-3818dcde3251`

Task: row 3 of the market research list (`site-changes.md`): one home FAQ that answers the fear of a site going offline when a bill is declined, and names what the owner still pays for (the domain, the AI assistant) and what they do not.

Depth and seats: Normal, because the diff changes shipped page text (REVIEW-RULES). Codex alone (REVIEW-RULES), plus the round-1 fresh-eyes pass on Sonnet (Agent tool). Claims sweep (`sweep_claims.sh`) run on the first draft and on the round-1 fixes; every sentence it listed is in the evidence below.

## Sources, read 1 December 2026

- https://developers.cloudflare.com/registrar/faq/ : the domain resolves normally for the first 30 days after expiry, shows a parked suspension page from about day 30, and stops resolving from day 40; the 40-day grace period is for "most top-level domains", and .uk differs. Cited on the page.
- https://developers.cloudflare.com/billing/troubleshoot/troubleshoot-failed-payments/ : a failed recurring charge downgrades the account to Free after five days, and "does not suspend your website". Cited in the first draft, dropped in round 1 (finding 1).
- https://developers.cloudflare.com/workers/platform/pricing/ : requests to static assets are free and unlimited. Not cited on the page; supports "no hosting bill".
- https://www.cloudflare.com/terms/ (updated 12 September 2025): no clause on inactive or dormant accounts; §2.6 and §8 let Cloudflare end a free service at its sole discretion. So the answer promises nothing about an idle account.

## Round 1 (Codex and fresh eyes at `eed2092`)

| # | Source | Kind | Finding | Disposition |
|---|---|---|---|---|
| 1 | Codex | RISK | The paid-plan sentence (failed card, downgrade to Free after five days, site not suspended) does not show the billing policy covers Workers | Fixed: sentence and link removed; replaced by "so there is no hosting bill for a declined card to stop" |
| 2 | Codex | RISK | "a parking page replaces it 30 days after the domain expires" is an exact day the registrar FAQ's table puts at day 31 | Fixed: "the address keeps working for the first 30 days after it expires", where the FAQ's prose and table agree |
| 3 | fresh eyes | RISK | The timeline holds for most domain endings only (.uk differs) | Fixed: "for most domain endings" |
| 4 | fresh eyes | NIT | "runs on Cloudflare's free plan" while the page says any host can serve the files | Fixed: "by default the site runs on" |
| 5 | fresh eyes | NIT | "let it lapse, and your site goes offline" sounds immediate | Fixed: "let it lapse and, after a grace period, your site goes offline" |
| 6 | Codex | UNVERIFIABLE | Checks not reproduced | Re-run on `eae0a8d`; results below |

## Round 2 (Codex, `--verify`, at `eae0a8d`)

Clean: findings 1 to 5 verified fixed. Its remaining UNVERIFIABLE entries ask for primary sources the evidence quoted (listed above) and for the check results (below).

## Checks

At `eae0a8d`: `npm run check` exit 0, `npm run build` ok (the built `index.html` holds the new question and answer once), `npx playwright test` 583 passed and 1 skipped.

Cost: 96,104 Codex tokens over 2 rounds; fresh eyes 101,580 tokens (Sonnet); the source research 58,424 tokens (Sonnet, web fetch).
