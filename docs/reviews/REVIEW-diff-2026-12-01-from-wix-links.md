# DIFF review: links to /from-wix from home, /compare and /from-wordpress
Base `d2283cf` · depth: Normal · verdict: clean at `b528bdc` (2 rounds, 6 finding rows: 3 RISK, 2 NIT, 1 UNVERIFIABLE; every RISK fixed) · made by the Croftweaver manager `local_b167fc3a-03fc-48fb-89ed-3818dcde3251`

Task: the rest of row 1 in the market research list (`site-changes.md`): link the new page https://croftweaver.com/from-wix from the home page, /compare and /from-wordpress. /start already links to it (#215).

Depth and seats: Normal, because the diff changes shipped page text (REVIEW-RULES). Codex alone (`--seat codex`), plus the round-1 fresh-eyes pass on Sonnet (Agent tool).

Evidence sent: READ 1, the title, description and H1 of `src/pages/from-wix.astro`; READ 2, how `src/pages/compare.astro:245` renders a group's `more` link; READ 3, the test results.

## Round 1 (Codex at `cc3850a`, fresh eyes on the working tree with the first fix)

| # | Source | Kind | Finding | Disposition |
|---|---|---|---|---|
| 1 | Codex | RISK | Home link "Move without losing your email or your rankings" promises rankings; the page's FAQ (`src/data/wix-faq.ts`) says nobody can promise that | Fixed: "Plan the move: your email and your old addresses" |
| 2 | fresh eyes | RISK | The interim wording "your email, redirects and rankings" still named rankings | Fixed by the same text |
| 3 | fresh eyes | RISK | /compare label "Leave Wix or Squarespace" read as an order under "Choose Croftweaver when", in a group that also lists builders the page does not cover | Fixed: "Moving from Wix or Squarespace" |
| 4 | fresh eyes | NIT | /from-wordpress: "has its own page" is vague for WordPress readers | Kept: true as written; the link is the point of the row |
| 5 | fresh eyes | NIT | The home aside sits loosely in the hosting section | Kept: it follows the aside about cancelling old hosting |
| 6 | Codex | UNVERIFIABLE | READ 3's test results had no log | Checks re-run on the final commit; results below |

## Round 2 (Codex, `--verify`, base `cc3850a`)

Clean: findings 1 to 3 verified fixed, 4 and 5 verified as kept on their stated grounds. Finding 6 still open until the re-run (below).

Outside scope, reported and not fixed here: the /from-wix H1, its section heading and the /start link text still promise keeping Google rankings, while the page's FAQ says nobody can promise that. That wording came with #215 and is the owner's call.

## Checks on the final commit

At `b528bdc`: `npm run check` passed (exit 0), `npm run build` ok, the built `index.html` and `compare.html` each hold the new link text once, `npx playwright test` 583 passed and 1 skipped. The first run, before the rebase onto `d2283cf`, had one failure in `tests/phone-images.spec.ts` on /security, a page this change does not touch; both runs since passed.

Cost: 73,911 Codex tokens over 2 rounds; fresh eyes 95,056 tokens (Sonnet).
