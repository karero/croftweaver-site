# DIFF review: croftweaver.com brought to Croftweaver 0.41
Base `7c4c40a` · depth: High · verdict: CLEAN · 1 round, a final full read and a wording pass · made by session `local_e6457362-2dd8-474b-b333-db34eefd34fd`, which created the branch, the worktree and the pull request (karero/croftweaver-site#231)

Task: the site's `package.json`, lockfile, tests, scripts and bundled skills brought from the 0.40 stamp (`a53ba098`) to release 0.41 (tag `v0.41`, `5eff3fbb`): Astro, Wrangler 4.173.1, Playwright 1.66.0, `node-html-parser`, the `css-what` override, the Node floor, `semver`, `tests/icons.spec.ts`, `tests/check_ship_push.sh`, `tests/language-versions.spec.ts`, `scripts/generate_og_cards.py`, four bundled skills, and the checklist page's breaks run again.

Depth and seats: High, because Wrangler is the deploy tool and the ship test guards publishing (the "deploy or infra" row), so Codex and GLM 5.3 on melious ran (this repo's content went to melious before, at 0.40), with a fresh-eyes pass on Opus in round 1. The lockfile (generated) was in round 1's diff and left out of the final full read, which had READ 3 (`npm ls`, `npm audit`) instead. The round's evidence file held the byte comparison of the starter's tracked files with the site (B1, tracked), the check that the site's edits to the three merged files are unchanged, `npm ls`, `npm audit`, the check results and the subagent's report of the breaks.

| Round | Head | Seconds, tokens |
|---|---|---|
| 1 | `3420427` | Codex 269 s / 154,277; GLM 333 s / 110,836; fresh-eyes (Opus) 188 s / 148,867 |
| final full read | `93034b2` | Claude Opus 129 s / 149,683 |
| wording pass (delta since `3420427`) | `82d06a4` | Codex 104 s / 52,424 |

Triage. Every BUG and RISK of round 1 is in a toolkit file exactly as `v0.41` ships it (byte comparison, B1, and the three merged files differ from the template only by the site's earlier edits), or is refuted. Kit findings go to the Croftweaver manager and are listed as deferred in the pull request; none is fixed in this site. No fix changed what runs, so no second round was owed.

| Sev | Round | Finding | Status | Evidence |
|---|---|---|---|---|
| BUG | 1 | Codex: `tests/icons.spec.ts` finds icon links on `/` only, though its comment says every other icon link | deferred (kit) | the template's file at `v0.41`; same lines on the site before and after |
| RISK | 1 | Codex: `motion-fixture.test.mjs` discards the child's exit status and global errors | deferred (kit) | bundled skill file byte-identical to `v0.41`; the site does not use motion |
| RISK | 1 | Codex: `check_page_links.py` has no document-mode handling | deferred (kit) | byte-identical; the comment names the limits |
| BUG | 1 | GLM: `LI_STOPS` should be list item scope, not the special category | refuted | WHATWG parsing, "A start tag whose tag name is li": "If node is in the special category, but is not an address, div, or p element, then jump to the step labeled done"; read with `curl` on 2026-12-17 |
| RISK | 1 | GLM: the `language-versions` filter relies on a check "above" that the diff does not show | refuted | `tests/language-versions.spec.ts:73` reports a page that lists versions but not itself |
| RISK | 1 | GLM and Codex: the OG height constants must mirror the drawing code | refuted | fresh-eyes and the final read ran every card (22) through both versions of `fit_title`: no size changes; the constants match the `draw.text` calls |
| RISK | 1 | GLM: no `# changed:` line marks the site's edits to `generate_og_cards.py` | refuted | the file is not tracked by `whats-new.sh` (not in B1's list); the README's "Kept at each sync" names it, which is where the next sync reads |
| RISK | 1 | GLM: the motion fixture skips without a starter install, and nothing shows it runs | deferred (kit) | the toolkit's `template-tests.yml:241` runs it with `MOTION_FIXTURE_REQUIRED=1`; it skips by default in a site, which has no starter install (reported) |
| NIT | 1 | GLM: the OG overflow message can also come from a width failure | deferred (kit) | byte-identical to `v0.41` |
| NIT | 1 | GLM: implicit `dd` and `dt` ends are not handled in `check_page_links.py` | deferred (kit) | byte-identical; the final read found it too |
| NIT | 1 | GLM: the icon test skips a non-PNG link that fails and requires square PNGs with `sizes="any"` | deferred (kit) | byte-identical to the template apart from the site's logo check |
| NIT | 1 | fresh-eyes: "PR #231" and the trail did not exist yet | fixed | the pull request is #231; this file |
| NIT | 1 | fresh-eyes: the `check_deploy.sh` `left_out:` line did not say 0.41 changed it | fixed | `tests/TESTS-VERSION` |
| NIT | 1 | fresh-eyes: "Node's security fixes of 2026-12-09" had no support in the evidence | refuted | the 0.41 release notes: "Node fixed security flaws on 9 December"; the final read found the kit's own record of the same date |
| NIT | 1 | fresh-eyes: the content PR for 0.41 is not announced | fixed | the pull request text says it follows |
| NIT | final | the README says `generate_og_cards.py` was unchanged by 0.41, which took 0.41's change | fixed | the README names it beside the ship and icon tests |
| NIT | final | the stamp says `WRANGLER_HIDE_BANNER=1`; the tag sets `=true` | fixed | the `left_out:` line now says 0.41 hides the banner |
| NIT | final | the public checklist page cites a run whose report is not in the repository | accepted | the same as at 0.40; the breaks doc says so |
| KIT | final | `motion-fixture.test.mjs` skips quietly in a site; `prerender` loads get no reveal | deferred (kit) | reported with the others |

The commits after round 1 touch only README, `tests/TESTS-VERSION` wording and this record, so no further round ran; Codex read them all in the wording pass: no finding. (The pass was run a second time by mistake, with the same input; that run's output was not used.)

Checks before round 1: `npm run check` (0 errors), `npm run build`, every `tests/check_*.sh` (`SHIP_TEST_TTY=1` for `check_ship_push.sh`: 96 outcomes, 732 checks), the full Playwright suite (598 passed, 1 skipped: `language-versions.spec.ts`, which has nothing to compare on a one-language site; one run of `phone-images.spec.ts` ended "did not settle at its end within 20 s" at a load average of 75 and passed alone). `npm audit`: 1 moderate (`semver` 7.8.5) after `npm install`, 0 after `npm audit fix`, which took the lockfile's `semver` 7.8.6 as the template does. The push gate runs the check and the tests again on the pushed head.
