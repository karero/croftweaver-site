# DIFF review: croftweaver.com brought to Croftweaver 0.40
Base `6d43129` · depth: High · verdict: CLEAN · 1 round, a final full read and a wording pass · made by session `local_8d1fb49f-25d3-453e-b5e5-6161dd128630`, which created the branch, the worktree and the pull request (karero/croftweaver-site#227)

Task: the site's tests, scripts and bundled skills brought from the 0.39 stamp (`6bd794ea`) to release 0.40 (tag `v0.40`, `a53ba098`): Wrangler 4.171.0, `tests/language-versions.spec.ts`, `tests/check_ship_push.sh`, the `website-qa` skill, the checklist page's breaks run again, one sentence on `/checks`.

Depth and seats: High, because Wrangler is the deploy tool and the ship test guards publishing (the "deploy or infra" row), so Codex and GLM 5.3 on melious ran (this repo's content went to melious before). No fresh-eyes subagent in round 1: the byte comparison replaces it for a sync (`website-site-sync`, step 8), logged NOT-COUNTED. The final full read was one Claude Opus subagent on the fixed diff.

| Round | Head | Seconds, tokens |
|---|---|---|
| 1 | `3e53d2b` | Codex 225 s / 78,281; GLM 488 s / 46,114 |
| final full read | `afd0baf` | Claude Opus 207 s / 132,196 |
| wording pass (delta since `3e53d2b`) | `0f547f9` | Codex 86 s / 44,005 |

| Sev | Round | Finding | Status | Evidence |
|---|---|---|---|---|
| BUG | 1 | Codex: the README names a review trail that does not exist | fixed | this file |
| BUG | 1 | GLM: "the site's copies stay at the 0.35 to 0.38 text", though it has no copy of three of the five left-out files | fixed | `ls`: the site has `AGENTS.md` and `PUBLISHING.md` only; the README now says so |
| NIT | 1 | GLM: the hook check is not "at the end" of `check_ship_push.sh` | fixed | the block starts at line 1038 of 2632; README and `tests/TESTS-VERSION` reworded |
| NIT | 1, final | "PR #TBD" with no reminder left to fill it | fixed | the number goes in after the pull request opens |
| BUG | final | The README says earlier syncs are in status row 11, which stops at 0.38; the new line had dropped the 0.39 record | fixed | the bullet names 0.39's pull request and trail |

The commits after round 1 touch only README and `tests/TESTS-VERSION` wording, so no further round ran; Codex read them all in the wording pass: no finding.

Checks before round 1: `npm run check` (0 errors), `npm run build`, every `tests/check_*.sh` (`SHIP_TEST_TTY=1` for `check_ship_push.sh`: 96 outcomes, 732 checks), the full Playwright suite (598 passed, 1 skipped: `language-versions.spec.ts`, which has nothing to compare on a one-language site). `npm audit`: 3 high on `main`, 0 here. The push gate runs the check and the tests again on the pushed head.
