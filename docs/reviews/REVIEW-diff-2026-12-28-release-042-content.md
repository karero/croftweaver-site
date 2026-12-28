# DIFF review: croftweaver.com content for Croftweaver 0.42
Base `1d49649` · depth: Normal · verdict: CLEAN at round 2 (no BUG or RISK open) · made by session `local_bc725fc9-1d11-4b68-85d9-4b95d0175869`, which created the branch, the worktree and the pull request (karero/croftweaver-site#236). Authority to commit, post and stamp: this session created all three.

Task: `RELEASE`, `AS_OF` and `RECENT` in `src/data/skills.ts`, the release line in `public/llms.txt`, the roadmap's "Done in releases 0.41 and 0.42", its plugin-directory item and `REVIEWED`, and status row 5k, for release 0.42 (tag `v0.42`, `5b84c81d`). The tag's 40 skill folders are the list's 40, so `SKILLS` has no new line. The release notes' customer part is the ceiling for every claim.

Depth and seats: Normal, Codex alone (REVIEW-RULES): public page text and data, nothing in the High row. Fresh-eyes (Sonnet) in round 1.

| Round | Head | Artifact | Seconds, tokens |
|---|---|---|---|
| 1 | `692670d` | full (`base: 1d49649`), evidence 22,148 bytes | Codex gpt-6.1-sol (effort from config) 50 s / 39,168; fresh-eyes (Sonnet 5.6) 147 s / 173,332 |
| 2 | `64fa392` | delta since `692670d`, same evidence | Codex gpt-6.1-sol (medium) 46 s / 35,719 |

| id | Sev | Source | Round | Finding | Status | Evidence |
|---|---|---|---|---|---|---|
| F1 | BUG | fresh-eyes (Codex asked it as a question) | 1 | `REVIEWED` and `AS_OF` said 23 December, the release date; the page was read and the list checked on 28 December | fixed, externally re-verified | `64fa392` |
| F2 | BUG | fresh-eyes | 1 | the new text says the Keystatic skill gives steps for editing in the browser, while other pages say Croftweaver sets up no editor in the browser | fixed in the new text, externally re-verified; the older sentences stay | `64fa392` adds "By default the skill still sets up the editor on your own computer." At the tag the skill heads that section "GitHub mode (browser editing; documented, not wired by default)" |
| F3 | BUG | fresh-eyes | 1 | the roadmap still said Wrangler "is updated to 4.173" | fixed, externally re-verified | `64fa392`: the 0.41 items are in the past tense; the two "Safer parts" openings are now distinct |
| F4 | NIT | Codex, fresh-eyes | 1 | README row 5k named a pull request and a trail that did not exist yet | fixed, locally verified | this file; the pull request is #236 |

Round 1's Codex claims marked UNVERIFIABLE (tag facts, the advisories, the Keystatic run, links and checks, the dates): the dates became F1; the rest rest on the evidence file, which quotes the tag and the release notes, and on the checks below.

Checks before round 1 and after the fixes: `npm run check` (0 errors), `npm run build`, the full Playwright suite (599 passed, 1 skipped). The push gate builds and runs the tests again on the pushed head (not `npm run check`).
Notes: round 2 read the three fixes: no finding. The wording pass over the commit that adds this record and the pull request number runs after it; its figures and outcome are in the pull request comment.
