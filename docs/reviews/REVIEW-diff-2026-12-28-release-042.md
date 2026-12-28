# DIFF review: croftweaver.com brought to Croftweaver 0.42
Base `1d49649` · depth: High · verdict: CLEAN (no BUG or RISK open) · 1 round, a final full read and a prose-only re-gate · made by session `local_bc725fc9-1d11-4b68-85d9-4b95d0175869`, which created the branch, the worktree and the pull request (karero/croftweaver-site#235). Authority to commit, post and stamp: this session created all three.

Task: the site's `package.json`, lockfile, `scripts/ship.sh`, `tests/check_ship_push.sh`, one bundled skill and the stamps brought from release 0.41 to 0.42 (tag `v0.42`, `5b84c81d`), and the checklist page's breaks run again.

Depth and seats: High, because Wrangler is the deploy tool and `ship.sh` publishes (the "deploy or infra" row), so Codex and GLM 5.3 on melious ran (this repo's content went to melious before, at 0.40 and 0.41), with a fresh-eyes pass in round 1. The lockfile (generated) was in round 1's diff and left out of the final full read, which had the `npm ls` and `npm audit` output instead.

| Round | Head | Artifact | Seconds, tokens |
|---|---|---|---|
| 1 | `394531b` | full (`base: 1d49649`), evidence 22,854 bytes | Codex gpt-6.1-sol (effort from config) 63 s / 77,120; GLM 5.3 436 s / 95,118; fresh-eyes (Sonnet 5.6) 555 s / 206,481 |
| final full read | `e5af3c0` | whole change without the lockfile | Claude Opus subagent 867 s / 184,878 |

Triage. No fix changed what runs or what someone acts on, so no second round was owed. No finding is left for the toolkit.

| id | Sev | Source | Round | Finding | Status | Evidence |
|---|---|---|---|---|---|---|
| F1 | BUG | Codex (NIT from GLM and fresh-eyes) | 1 | README named a trail that did not exist, and "PR #TBD" | fixed, locally verified | this file; the pull request is #235 |
| F2 | RISK | GLM | 1 | the pattern for SSH's keepalive-timeout message has no support; if the message differs, the arm never fires | refuted | `strings /usr/bin/ssh` (OpenSSH_10.6p1) has the format `Timeout, server %s not responding.`; the file is the template's at `v0.42` |
| F3 | BUG | fresh-eyes | 1 | README left out that 0.40 changed the ship test | fixed, externally re-verified | `e5af3c0`; `git diff v0.39 v0.40` changes `check_ship_push.sh`; the final read checked it |
| F4 | NIT | fresh-eyes | 1 | README's lockfile steps did not give `@ungap/structured-clone` 1.4.0 | fixed, externally re-verified | `e5af3c0` |
| F5 | NIT | GLM | 1 | the checks ran before the last lockfile edit | fixed, locally verified | every check run again on the later trees |
| F6 | NIT | final | — | "Merged and checked at 0.39" no longer said what was checked | fixed, locally verified | the commit that adds this record |
| F7 | NIT | final | — | "its new `motion.spec.ts`": the spec is not new | fixed, locally verified | same commit; the toolkit added it on 2026-08-28 |

UNVERIFIABLE entries (questions, not findings), none confirmed as a finding: settled by reading were the SSH message (F2), the `website-motion` skill (byte-identical to `v0.42`), the toolkit's `@types/node` (26.6.12), run 4's missing canonical link (rebuilt: none in `dist/index.html`) and the load during the break runs (one-minute readings 5.4 to 9.6 in the run's output). Still open: that SSH keepalives stop GitHub from dropping the connection is not verified.

Checks after the last edit: `npm run check` (0 errors), `npm run build`, every `tests/check_*.sh` (`SHIP_TEST_TTY=1`), the full Playwright suite (599 passed, 1 skipped). Before round 1 also `npm ci`, `npm ls --all` (exit 0) and `npm audit` (0 vulnerabilities).
Notes: the commits after the final read touch only README wording and this record. One Codex pass reads them as the prose-only re-gate, with the delta since round 1's head; its figures and outcome are in the pull request comment.
