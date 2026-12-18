# DIFF review: croftweaver.com content for Croftweaver 0.41
Base `7c4c40a` · depth: Normal · verdict: CLEAN · 2 rounds · made by session `local_e6457362-2dd8-474b-b333-db34eefd34fd`, which created the branch, the worktree and the pull request (karero/croftweaver-site#232)

Task: `RELEASE`, `AS_OF` and `RECENT` in `src/data/skills.ts`, the release line in `public/llms.txt`, the roadmap's "Done in releases 0.40 and 0.41" and `REVIEWED`, and status row 5k, for release 0.41 (tag `v0.41`, `5eff3fbb`). The 40 skills are the tag's 40 (`git ls-tree`), and no skill's name or description changed between 0.40 and 0.41, so `SKILLS` has no new line. The release notes' customer part is the ceiling for every claim.

Depth and seats: Normal, Codex alone (REVIEW-RULES): public page text and data, nothing in the High row. Fresh-eyes (Sonnet) in round 1. The evidence file held the release notes verbatim, the skills comparison, the tag's starter `package.json`, the Step 7 search, and for each customer claim the tag's own lines (`deploy.sh`, `generate_og_cards.py`, `website-motion`, `icons.spec.ts`, `check_page_text.py`, `check_page_links.py`).

| Round | Head | Seconds, tokens |
|---|---|---|
| 1 | `46ea96e` | Codex 111 s / 64,828 |
| 1, fresh-eyes (Sonnet), on the head after the fixes | `7a3a783` | 66 s / 109,836 |
| 2 (delta since `46ea96e`) | `7a3a783` | Codex 64 s / 43,531 |

| Sev | Round | Finding | Status | Evidence |
|---|---|---|---|---|
| BUG | 1 | Codex: the `/checks` icons text claimed a check of PNG icon links that this site's `icons.spec.ts` lacks until the sync lands | fixed | the clause is removed; `src/data/suites.ts` is as on `main` |
| BUG | 1 | Codex: the README said the Node floor on `/start` came with the sync, but this branch's `/start` still has the old floor | fixed | the clause is removed |
| RISK | fresh-eyes | `/start` says the old Node floor until the sync (karero/croftweaver-site#231, which changes it) is merged | accepted | merge order: the sync first; stated in the pull request |
| NIT | fresh-eyes | the pull request number and this trail did not exist yet | fixed | the pull request is #232; this file |
| NIT | fresh-eyes | "This is for sites that use the optional motion effects" is not in the notes | refuted | the notes say "Using headings that fade in?" and call the effects optional (`website-motion`, "OPTIONAL polish layer") |
| (round 1) | 1 | Codex: eight claims UNVERIFIABLE (release provenance, dependency and audit results, Node warning, Wrangler banner, motion, share cards, link and FAQ and icon checks, test totals) | answered | evidence READ 7 quotes the tag for each; the audit count is a subagent's report, marked as such there |

Round 2 read the two fixes and READ 7: no finding. The sweep of added sentences (`sweep_claims.sh`) listed four lines, all in row 5k or an older row (the 0.41 entry's "none with a new line" is READ 3's comparison). Not changed: the writing-guides item of the release notes has no page that carries it, and the case-study log has no entry for 0.40 either.

Checks before round 1: `npm run check` (0 errors), `npm run build`, the full Playwright suite (598 passed, 1 skipped: `language-versions.spec.ts`, which has nothing to compare on a one-language site). The push gate runs the check and the tests again on the pushed head.
