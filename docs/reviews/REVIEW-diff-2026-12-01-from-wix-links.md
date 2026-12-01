# DIFF review: links to /from-wix, and its rankings wording
Base `d2283cf` · depth: Normal · verdict: clean at `1e643bf` (4 rounds, 12 finding rows: 2 BUG, 3 RISK, 2 NIT, 5 UNVERIFIABLE; every BUG and RISK fixed) · made by the Croftweaver manager `local_b167fc3a-03fc-48fb-89ed-3818dcde3251`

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

Outside scope, reported and not fixed here: the /from-wix H1, its section heading and the /start link text still promise keeping Google rankings, while the page's FAQ says nobody can promise that. That wording came with #215; the owner asked to fix it (rounds 3 and 4).

## Checks

At `b528bdc` (the links, before rounds 3 and 4): `npm run check` passed (exit 0), `npm run build` ok, the built `index.html` and `compare.html` each hold the new link text once, `npx playwright test` 583 passed and 1 skipped. The first run, before the rebase onto `d2283cf`, had one failure in `tests/phone-images.spec.ts` on /security, a page this change does not touch; both runs since passed.

## Round 3 (Codex, base `9e5f796`): the rankings wording

The owner asked to fix the /from-wix rankings promise too and approved the new wording in chat: the H1 now reads "Leave Wix or Squarespace: keep your email, and give your Google rankings their best chance", the section heading "Google rankings: one row per old page", the /start link "Leave Wix or Squarespace with your email intact", and the `llms.txt` line and the description no longer promise rankings. The title stays "Leave Wix or Squarespace: email and rankings", a list of topics: the first new title broke the 60-character limit in `tests/seo.spec.ts`.

| # | Kind | Finding | Disposition |
|---|---|---|---|
| 7 | BUG | `llms.txt`: "every old address answering" overstates the move; the page lets you retire addresses | Fixed: "the old addresses that matter still answering" |
| 8 | BUG | Description: "redirect each old page" contradicts keep, move or retire | Fixed: "copy the mail records first, then redirect the moved pages" (155 characters) |
| 9 | UNVERIFIABLE | Toolkit and provider behaviour behind the page | Unchanged page content, reviewed in #215's gate |
| 10 | UNVERIFIABLE | "their best chance" has no measured comparison | Kept: plain-language framing the owner approved; the FAQ's disclaimer stays |
| 11 | UNVERIFIABLE | Test counts had no log | Full suite runs in the pre-push hook and CI |
| 12 | UNVERIFIABLE | Owner approval not shown to the reviewer | The approval is in the manager's chat |

## Round 4 (Codex, `--verify`, earned by `address-promise`)

Clean: findings 7 and 8 verified fixed; 9 to 12 unchanged.

Cost: 177,328 Codex tokens over 4 rounds (the gate's log); fresh eyes 95,056 tokens (Sonnet).
