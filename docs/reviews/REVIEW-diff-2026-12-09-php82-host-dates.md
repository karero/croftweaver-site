# DIFF review: two hosts' PHP 8.2 dates on /from-wordpress
Base `6176965` · depth: Normal · verdict: no findings · made by session `local_b167fc3a-03fc-48fb-89ed-3818dcde3251`

Task: one sentence in the `#php` section of `src/pages/from-wordpress.astro`: Pressable retired PHP 8.2 on 8 December 2026, and WP Cloud (Automattic's) removes it on 15 December 2026; the closing aside dates the check. Source: site change 10 in the croftweaver-mi brief of 2026-12-06.

Depth and seats: Normal, as the 2026-12-01 PHP review chose for shipped page text; no High-row topic, so Codex alone. A Light round ran first on the same head and also found nothing; Normal is the one that counts.

Evidence sent: both host pages, read on 2026-12-09 (HTTP 200). Pressable's FAQ ("Last modified: December 8, 2026"): "Pressable retired PHP 8.2 on December 8, 2026". WP Cloud's notice (published 14 May 2026): "PHP 8.2 will be removed from WP Cloud on December 15, 2026"; footer "An Automattic venture". The claims sweep listed 3 claims (two dates, Automattic's platform); all held against the reads.

| Round | Head | Seconds, tokens |
|---|---|---|
| Light (not counted) | `0fe1d6a` | Codex 64 s / 36,217 |
| 1 (Normal) | `0fe1d6a` | Codex 60 s / 34,050 |

No findings. Codex's UNVERIFIABLE notes (the host pages are reports of a fetch, not captures) stand: a reviewer offline cannot fetch them.

Checks on `0fe1d6a`: `astro check` 0 errors, build OK, Playwright 598 passed, 1 skipped (`language-versions.spec.ts`: the site has one language).
