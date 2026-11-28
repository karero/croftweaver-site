# DIFF review: croftweaver.com content for Croftweaver release 0.39
Base `48b01cf` (after the toolkit sync, #207) · depth: Normal · verdict: no open BUG; two RISKs waived by Daniel (see the table) · made by session `local_15334307-76a2-482a-bbc5-09fdf0c04138`

Task: the site's content for release 0.39 (`website-builder-release` Step 7): `src/data/skills.ts`, `public/llms.txt`, `src/pages/roadmap.astro`, one paragraph on `src/pages/start.astro`, README row 5k. The claim ceiling is the customer part of the release notes of `v0.39`.

Depth and seats: Normal, because the diff changes shipped page text (REVIEW-RULES); no High-row topic, so Codex alone (`--seat codex`). No fresh-eyes subagent ran: the claims were checked against the tag by the host. The fresh-eyes seat is logged NOT-COUNTED.

Evidence sent: the tag's 40 skill folders (the same names as v0.38), the release notes, the language test (whole), the new-page, image and AGENTS.md text, the positioning selector, the Wrangler pin and the billing paragraphs of `PUBLISHING.md` and `CLOUDFLARE_FIRST_DEPLOY.md`. The claims sweep found only README row text that describes earlier PRs, plus "all of them in toolkit release 0.39" (checked: 40 and 40 folders).

| Round | Head | Seconds, tokens |
|---|---|---|
| 1 | `f508a06` | Codex 118 s / 56,322 |
| 2 (delta) | `0a5e738` | Codex 108 s / 49,697 |
| 3 (delta, after the rebase on #207) | `bfbefb9` | Codex 96 s / 40,076 |

| Sev | Round | Finding | Status | Evidence |
|---|---|---|---|---|
| BUG | 1 | The `/positioning` edit said "paragraph right under the heading", but this site's own test still reads the first paragraph | fixed: edit removed; follows the toolkit sync | round 2 confirmed `git diff origin/main -- src/pages/positioning.astro` is empty |
| BUG, not ours | 2 | `/positioning` line 154 says the term is dropped "from the first paragraph" while the sample failure also names the heading | fixed in round 3: the sync put `h1 + p` into this site's test, so `/positioning` and `CONTENT_GUIDE.md` now say "the paragraph under the heading" and line 154 names the title, the heading and that paragraph; round 3 reran the test's clause check and confirmed | round 3 |
| RISK | 1, 2 | The language test was only read in code, not run on a two-language fixture | disclosed; the spec is on this site since #207 and skips here (one language); it ran on a two-language site (GenAI-Wednesday) | READ 10 |
| RISK | 1, 2, 3 | Wrangler 4.168's billing scope, the token alternative and the logout rest on the tag's own statement that it measured them; the author did not | waived by Daniel in chat, 2026-11-28, on the question "Push both content PRs, with the two croftweaver.com RISKs waived?" (relayed by the Website coordinator, session `local_04a13825-5827-40d7-ad9e-e93f9172f5b2`; the author did not hear it first-hand) | READ 8 |
| RISK | 1, 2, 3 | The assistant's behaviour (every version changed, overlap questions, a shared picture style) rests on the toolkit's instructions and the release notes, not on a traced run | waived by Daniel in chat, 2026-11-28, on the same question (relayed as above) | READs 4 to 6 |

Checks, before round 1: `npm run check` 0 errors; `npm run build`; `npx playwright test` 567 passed (one earlier run: one phone-images timeout at load average over 300, the file passed alone); `tests/check_analytics_gate.sh` passed.

After the rebase on #207 and the round 3 edit: `npm ci`, `npm run check` (0 errors, 0 warnings), `npm run build` and the full `npx playwright test` (568 passed, 1 skipped: the language spec, one language here); then `tests/positioning.spec.ts`, `tone.spec.ts` and `seo.spec.ts` (126 passed) and `npm run check` again on the round 3 edit. The push gate (`scripts/hooks/pre-push`) runs the check and the tests once more on the pushed head.
