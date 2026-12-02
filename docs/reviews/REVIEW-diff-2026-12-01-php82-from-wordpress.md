# DIFF review: PHP 8.2 section on /from-wordpress
Base `c3112f3` · depth: Normal · verdict: no open BUG or RISK; one NIT left for Daniel (placement) · made by session `local_2047017f-dbcc-4026-aac4-aaa1e1191d88`

Task: a new `#php` section on `src/pages/from-wordpress.astro` with the PHP 8.2 end-of-support date, WordPress.org's PHP figures and when a static site makes sense; the page's closing aside dates the new sources. Source: site change 8 in the croftweaver-mi brief of 2026-12-01.

Depth and seats: Normal, because the diff changes shipped page text (REVIEW-RULES); no High-row topic, so Codex alone (`--seat codex`), plus the fresh-eyes pass on Sonnet in round 1.

Evidence sent: php.net's supported-versions table, WordPress.org's requirements page, WordPress.org's PHP stats API (`api.wordpress.org/stats/php/1.0/`, read 2026-12-01T09:54Z: versions 8.2 and older sum to 53.02%), and Adam Greenough's post on what the statistics count. The claims sweep listed 7 sentences; the heading's "no security fixes" was too broad (hosts and distributions keep patching) and became "official security fixes"; the rest held.

| Round | Head | Seconds, tokens |
|---|---|---|
| 1 | `2f1934f` | Codex 138 s / 58,409; fresh-eyes (Sonnet) 52 s / 108,497 |
| 2 (delta, `--verify`) | `030d3bc` | Codex 82 s / 35,991 |
| 3 (delta: llms.txt and the content guide row) | `01e6e15` | Codex 66 s / 33,935 |

| Sev | Round | Finding | Status | Evidence |
|---|---|---|---|---|
| RISK | 1 (fresh-eyes) | The 53% was called WordPress.org's figure but was read only on a blog | fixed: the page now links WordPress.org's stats page and gives the figure from its own API, dated 1 December 2026 | READ 3; round 2 confirmed (53.025% rounds to 53%) |
| RISK | 1 (fresh-eyes) | The text would read as stale after 31 December 2026 | fixed: the heading is a noun phrase and the body says php.net "lists security support ... until" | round 2 confirmed |
| NIT | 1 (fresh-eyes) | "content you change a few times a year" is an invented threshold | fixed: "when you rarely change the site's content" | round 2 confirmed |
| NIT | 1, 2 | "Many hosts offer it as a setting" has no source | fixed after round 2: "ask your host how to switch" | `c23a4c6`, the NIT's own suggested wording |
| NIT | 1 (fresh-eyes) | The section sits before `#why`; a dated item ahead of evergreen text | kept: Daniel chose to keep it after `#fit` (chat, 2026-12-01: "Yes, do both", on keeping the placement and naming the section in `llms.txt` and the content guide) | — |
| RISK | 3 | The new `llms.txt` and content-guide lines repeat the 31 December 2026 date, and round 3's evidence held no php.net capture | refuted: round 3's evidence held only the page section by mistake; the date is php.net's table (round 1 evidence, READ 1, curl 2026-12-01T09:51Z: 8.2 security support until 31 Dec 2026), which rounds 1 and 2 verified | READ 1 |

Codex round 1 found nothing on the first version. Its UNVERIFIABLE notes (the source pages are captures, not live reads) stand: a reviewer offline cannot fetch them.

Checks on the final text (`c23a4c6`): `npm run check` (0 errors, 0 warnings), `npm run build`, the full `npx playwright test` (568 passed, 1 skipped: the language-versions spec, one language here) and `tests/check_analytics_gate.sh` (7 builds, passed). After round 3 (`01e6e15`): `npm run check` (0 errors, 0 warnings), `npm run build` and the full `npx playwright test` (568 passed, 1 skipped, the same spec). The push gate (`scripts/hooks/pre-push`) runs the check and the tests once more on the pushed head.
