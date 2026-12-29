# DIFF review: croftweaver.com content for Croftweaver 0.43
Base `49b763ba` · depth: Normal · verdict: CLEAN at round 2 (no BUG or RISK open) · made by session `local_886bb6ee-fa50-4d2b-a9e7-7dc02cd01185`, which created the branch and the pull request (karero/croftweaver-site#237). Authority to commit, post and stamp: this session created both; the manager session's brief covers the review, the push and the pull request.

Task: bring the site from release 0.42 to 0.43 (tag `v0.43`, `58e1c150`): release number and history, and each sentence 0.43 made false or incomplete about editing in the browser; slide 5 of the company deck; status row 5k. The release notes' customer part is the ceiling for every claim. The tag's 40 skill folders are those of `v0.42`.

Depth and seats: Normal, Codex alone (REVIEW-RULES): public page text and data, nothing in the High row. Fresh-eyes (Sonnet) in round 1.

| Round | Head | Artifact | Seconds, tokens |
|---|---|---|---|
| 1 | `67322e9` | full (`base: 49b763ba`), evidence 15,348 bytes | Codex gpt-6.1-sol (effort from config) 51 s / 43,567; fresh-eyes (Sonnet 5.6) 183 s / 198,267 |
| 2 | `1e0eab0` | delta since `67322e9`, `evidence-r2.md` 21,613 bytes | Codex gpt-6.1-sol (medium) 62 s / 37,203 |

Fresh-eyes read the files in the worktree while `1afb647` (the deck) was committed, and said so.

| id | Sev | Source | Round | Finding | Status | Evidence |
|---|---|---|---|---|---|---|
| C1 | BUG | codex | 1 | the company deck was stale and still said there is no editor in the browser | fixed, externally re-verified | `1afb647`; old and new PDF compared by text and pixels: only page 5 differs (host check) |
| C2 | BUG | codex | 1 | roadmap "nobody can delete it" contradicts the admin exception | refuted for deletion, re-checked in round 2 | `website-team-setup` at `v0.43`: the rule against deleting `production` has no bypass actor; the test's admin delete removed a content entry, which is a commit. "only you" now says "as the repository's admin" (`1e0eab0`) |
| E1 | BUG | fresh-eyes | 1 | `/from-wordpress` still said "no admin login" | fixed, externally re-verified | `1e0eab0` |
| C3 | RISK | codex | 1 | that GitHub refuses someone who is not an admin is unproven | refuted as documented behaviour | GitHub's rules page: only users with bypass permissions can push. The site says no second account was tried |
| C4 | RISK | codex | 1 | "checks pass with it" rests on release prose | refuted | job `keystatic-github` passed at the release commit (run 52346746999) |
| E2 | RISK | fresh-eyes | 1 | "static" and "no code of its own" unqualified beside an editor that needs a server part | fixed, externally re-verified | `1e0eab0`: `/what-it-runs-on` twice, one sentence on `/security` |
| E3 | RISK | fresh-eyes | 1 | on a two-step site only a repository admin can then publish; nowhere said | fixed, externally re-verified | `1e0eab0` |
| E4/C5 | RISK | fresh-eyes, codex | 1 | row 5k named a pull request and a trail that did not exist | fixed, locally verified | this file; the pull request is #237 |
| E5 | NIT | fresh-eyes | 1 | a browser save "does not pass the hook" reads as failing it | fixed, externally re-verified | `1e0eab0` |
| E6 | NIT | fresh-eyes | 1 | `/compare` "one of these editors" took in Keystatic for single pages | fixed, externally re-verified | `1e0eab0` |
| E7 | NIT | fresh-eyes | 1 | protecting `main` needs a public project or a paid plan | fixed, externally re-verified | `1e0eab0` |
| E8 | NIT | fresh-eyes | 1 | "the editor can do that too": person or screen | fixed, externally re-verified | `1e0eab0` |
| E9 | NIT | fresh-eyes | 1 | roadmap: "only you", and no word on what was not tried | fixed, externally re-verified | `1e0eab0` |
| E10 | NIT | fresh-eyes | 1 | deck slide 5: "Changes are made by someone working with an AI coding assistant" sits above the editor bullet | fixed with W1 | see W1 |
| W1 | BUG | codex | wording pass | slide 5 said changes are made with an assistant and then offered an editor that needs none; this record had called the first sentence "the default", which the slide does not say | fixed | the editor bullet, the one sentence under `scripts/` the manager allowed, now starts "One exception, if you ask:"; deck remade, only page 5's text differs, slide viewed |

Claims marked UNVERIFIABLE in round 2 (where the editor's server code runs, a second account, the whole of the CI job, the PDF comparison): no finding; the first three rest on the tagged skill and the release, and the last on the host's comparison in C1.

Checks: before round 1, `npm run check` (0 errors), `npm run build`, the Playwright suite with five deck tests failing (C1). After the fixes: `npm run check` (0 errors), `npm run build`, both decks current, the suite 599 passed, 1 skipped; the push gate ran it again on the pushed head.
Notes: round 2 had no finding. The wording pass (`4f30372`, 62 s, 37,122 tokens) found W1. Its fix changes a line that is not prose, so it is checked again at full scope; that run is in the pull request comment.
