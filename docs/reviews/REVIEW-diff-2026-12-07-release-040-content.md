# DIFF review: croftweaver.com content for Croftweaver release 0.40
Base `6d43129` · depth: Normal · verdict: CLEAN · 2 rounds and a wording pass · made by session `local_8d1fb49f-25d3-453e-b5e5-6161dd128630`, which created the branch, the worktree and the pull request (karero/croftweaver-site#228)

Task: the site's content for release 0.40 (`website-builder-release` Step 7): `src/data/skills.ts`, `public/llms.txt`, `src/pages/roadmap.astro`, README row 5k. The claim ceiling is the customer part of the release notes of `v0.40`.

Depth and seats: Normal, because the diff changes shipped page text; no High-row topic, so Codex alone (REVIEW-RULES). No fresh-eyes subagent ran: the claims were checked against the tag by the author, and the seat is logged NOT-COUNTED.

Evidence sent: the release notes' customer part, the tag's 40 skill folders (the same names as on the site and on the toolkit's `main`), `npm audit` on the starter's lockfile at both tags (3 high at v0.39, 0 at v0.40), a run of the language test of both tags on the same pages (v0.39 skips, v0.40 fails), and how the v0.40 spec forms its sets.

| Round | Head | Seconds, tokens |
|---|---|---|
| 1 | `43c95c0` | Codex 133 s / 45,399 |
| 2 (delta) | `abfd62f` | Codex 181 s / 28,806 |
| wording pass (the pull request number) | `44d0f5e` | Codex 51 s / 30,893 |

| Sev | Round | Finding | Status | Evidence |
|---|---|---|---|---|
| BUG | 1 | The 0.39 text on `/roadmap` and `/skills` says the positioning test reads the "sentence" under the heading; it reads the whole paragraph (older text, still on the pages) | fixed | `tests/positioning.spec.ts:116` selects `h1 + p`; round 2 confirmed |
| RISK | 1 | "Never the site your visitors see" has no impact analysis | refuted | `ws`'s only path in the v0.39 starter lock is `wrangler` → `miniflare` → `ws`; `wrangler` is a development dependency; the starter's `wrangler.jsonc` names no script and serves `dist` as static files. The sentence is the release notes' own |
| UNVERIFIABLE | 2 | Whether any `ws` code reaches the built site | looked | the built v0.40 starter's `dist` has no file that mentions `WebSocket` or `permessage-deflate` |

One wording choice, stricter than the release notes: they say a page that leaves itself out of its list "is now compared with them too". The v0.40 test fails such a page; where it lists only one other version, no comparison runs until it names itself. The site says the test "fails until the page names itself".

Checks: `npm run check` (0 errors), `npm run build`, every `tests/check_*.sh`, the full Playwright suite (598 passed, 1 skipped). The push gate runs them again on the pushed head.
