# DIFF review — content/handover-editing — changes 9 and 11 (editing after the hand-over)

Base `e361a1f` · depth: Normal (public site copy whose claims rest on a test) · verdict: OPEN (R1 and R2 wait
for the owner: a waiver, or one added sentence each) · authority used: WORKTREE-WRITE and BRANCH-COMMIT, this
session's own stamped worktree and branch.
Plan and test record: `handover-editing/` in the private hub `karero/croftweaver-features`, at 0533014.

| Round | Head | Artifact | Reviewers | seconds, tokens per seat | BUG/RISK/NIT |
|---|---|---|---|---|---|
| 1 | 0840603 | full, without `docs/reviews/`; evidence 32,996 bytes | Codex (codex-cli 0.179.0, gpt-6.1-sol, config effort, read-only), alone (REVIEW-RULES); fresh-eyes Sonnet (sub-agent, read-only) | Codex 43 s, 35,350 · fresh-eyes 137 s, 195,949 | 1 / 5 / 2 |
| 2 | 482c686 | delta since 0840603, `--verify`; evidence 36,918 bytes | Codex gpt-6.1-sol (medium, read-only) | Codex 41 s, 31,920 | 0 / 0 / 0 |

| id | Sev | Source | Round | Finding | Status | Evidence |
|---|---|---|---|---|---|---|
| F1 | BUG | fresh-eyes | 1 | Notes said Keystatic was added "as `keystatic-setup` then said"; newer versions went in. | fixed, externally_reverified (r2) | test record, "Versions installed" |
| R1 | RISK | fresh-eyes | 1 | The FAQ answer and the /compare note do not say a saved edit goes live without waiting for the tests. | open | the plan bars any claim about tests on an editor's save (its gate, K1) |
| R2 | RISK | fresh-eyes | 1 | They do not say GitHub mode was not tried on a two-stage site. | open | the text says the test site "goes live as soon as its main branch changes" (plan gate G4) |
| R3 | RISK | fresh-eyes | 1 | heyweb and Surreal CMS rows do not warn that edits there never reach the repository. | refuted, r2 agrees | `what`: "with them the site is published their way instead"; `src/data/compare.ts:4-5` bars saying what another product lacks |
| R4 | RISK | fresh-eyes | 1 | "Configuration as tested" left out what adapter 15 had left in the tested site. | fixed, externally_reverified (r2) | `git show b8f1355:` package.json, tsconfig.json, cloudflare.config.ts; versions from its lockfile |
| R5 | RISK | fresh-eyes | 1 | The released `keystatic-setup` has stale pins, so the local editor would fail to install. | refuted, r2 agrees | v0.41 SKILL.md lines 32-33 install unpinned; line 63 says they resolve the right majors |
| N1 | NIT | fresh-eyes | 1 | The CI failure gave one cause only. | fixed, externally_reverified (r2) | |
| N2 | NIT | fresh-eyes | 1 | Kiln and Surreal quotes joined a heading to a price. | fixed, externally_reverified (r2) | page text |

Waivers and deferrals: none yet.
Follow-ups: the company deck says "There is no editor in the browser" (out of the plan's scope).
Notes: Unverifiable entries were settled where a page or the test copy could settle them: Surreal's $9 is billed
monthly; Kiln saves each edit to the repository. Closing checks at 482c686: `npm run check`, `npm run build`,
`npx playwright test` (599 passed, 1 skipped: `tests/language-versions.spec.ts`, no language sets on this site).
`check_external_links.sh`: exit 0, no new URL among its DEAD or UNVERIFIED entries. Claims sweep: 11 sentences.
