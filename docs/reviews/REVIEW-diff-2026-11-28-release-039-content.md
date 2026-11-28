# DIFF review: croftweaver.com content for Croftweaver release 0.39
Base `d7e477e` · depth: Normal · verdict: BUG fixed, two RISKs open for the owner's waiver (see the table) · made by session `local_15334307-76a2-482a-bbc5-09fdf0c04138`

Task: the site's content for release 0.39 (`website-builder-release` Step 7): `src/data/skills.ts`, `public/llms.txt`, `src/pages/roadmap.astro`, one paragraph on `src/pages/start.astro`, README row 5k. The claim ceiling is the customer part of the release notes of `v0.39`.

Depth and seats: Normal, because the diff changes shipped page text (REVIEW-RULES); no High-row topic, so Codex alone (`--seat codex`). No fresh-eyes subagent ran: the claims were checked against the tag by the host. The fresh-eyes seat is logged NOT-COUNTED.

Evidence sent: the tag's 40 skill folders (the same names as v0.38), the release notes, the language test (whole), the new-page, image and AGENTS.md text, the positioning selector, the Wrangler pin and the billing paragraphs of `PUBLISHING.md` and `CLOUDFLARE_FIRST_DEPLOY.md`. The claims sweep found only README row text that describes earlier PRs, plus "all of them in toolkit release 0.39" (checked: 40 and 40 folders).

| Round | Head | Seconds, tokens |
|---|---|---|
| 1 | `f508a06` | Codex 118 s / 56,322 |
| 2 (delta) | `0a5e738` | Codex 108 s / 49,697 |

| Sev | Round | Finding | Status | Evidence |
|---|---|---|---|---|
| BUG | 1 | The `/positioning` edit said "paragraph right under the heading", but this site's own test still reads the first paragraph | fixed: edit removed; follows the toolkit sync | round 2 confirmed `git diff origin/main -- src/pages/positioning.astro` is empty |
| BUG, not ours | 2 | `/positioning` line 154 says the term is dropped "from the first paragraph" while the sample failure also names the heading | not changed (old text, not in this diff); BUGLOG candidate | — |
| RISK | 1, 2 | The language test was only read in code, not run on a two-language fixture | disclosed; whole implementation sent in round 2, confirmed by reading | READ 10 |
| RISK | 1, 2 | Wrangler 4.168's billing scope, the token alternative and the logout rest on the tag's own statement that it measured them; the author did not | open for the owner | READ 8 |
| RISK | 1, 2 | The assistant's behaviour (every version changed, overlap questions, a shared picture style) rests on the toolkit's instructions and the release notes, not on a traced run | open for the owner | READs 4 to 6 |

Checks, before round 1 and after the last edit: `npm run check` 0 errors; `npm run build`; `npx playwright test` 567 passed (one earlier run: one phone-images timeout at load average over 300, the file passed alone); `tests/check_analytics_gate.sh` passed.
