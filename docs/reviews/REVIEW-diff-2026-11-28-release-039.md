# DIFF review: croftweaver.com tests, scripts and skills brought to Croftweaver 0.39
Base `d7e477e` · depth: High · verdict: CLEAN at round 1 (no BUG or RISK open; each one raised is deferred to the kit or refuted; two wording fixes made) · 1 round · made by session `local_67b6163c-4a2d-4785-a5e5-4632f16bbcd3`

Task: the site's tests, scripts and bundled skills brought from the 0.38 stamp (`8e3c002e`) to release 0.39 (tag `v0.39`, `6bd794ea`). The diff takes `scripts/ship.sh`, the "deploy or infra" row of the High depth, so two seats ran (Codex and GLM 5.3 on melious; this repo's content went to melious before, at 0.38).

No fresh-eyes subagent ran: the byte comparison (evidence READ 1 and 2, from `whats-new.sh`'s own file list at the tag) replaces it for a sync (`website-site-sync`, step 8), logged NOT-COUNTED. `NO PATH` files (`PUBLISHING.md`, `scripts/deploy.sh`) were compared by hand: both are left, with their reasons in `tests/TESTS-VERSION`.

| Round | Head | Seconds, tokens |
|---|---|---|
| 1 | `7671e0c` | Codex 248 s / 99,184; GLM 406 s / 59,049 |

Judgments sent to the reviewers to challenge: the breaks behind the checklist page were run on the 0.39 starter, not on this site's own spec copies, and all eighteen were rerun because the template's `playwright.config.ts`, `package.json` and tests changed; `AGENTS.md` and `PUBLISHING.md` stay left; the `/case-study` lead was reworded so the page's term sits in the sentence right under the H1 (see below); `package.json` stays with Dependabot.

| Sev | Round | Finding | Status | Evidence |
|---|---|---|---|---|
| BUG | 1 | Codex: `scripts/build-marker.mjs:64-72`, a nested `<metadata>` ends the skip at the first close tag, so an icon can be falsely flagged | deferred | Template file, byte-identical to v0.39 (READ 2); sent to the kit manager |
| BUG | 1 | Codex: `tests/language-versions.spec.ts:57-83`, when `/en` and `/de` both list only `/de`, differing headings are skipped as "nothing to compare" | deferred | Template file, byte-identical to v0.39 (READ 2); kit manager |
| RISK | 1 | GLM: `playwright.config.ts` `SHELL_PATH` names rest on the comment's claim about Playwright's registry; no run covers another platform | deferred | Template file, byte-identical (READ 2); Codex checked the names against Playwright's code (`coreBundle.js`); kit manager |
| RISK | 1 | GLM: `check_page_links.py` says exit 2 for a `--site` with no host, with no code or test in the diff | refuted | The code is in the file as copied, not in a hunk: `check_page_links.py --site https:// dist /` printed `cannot judge: --site 'https://' has no host`, exit 2 |
| NIT | 1 | GLM: `icons.spec.ts` comment says sizes are read for each link, but the `rel~="icon"` branch does not read `sizes` | deferred | Template text (READ 3 shows the merge keeps it); kit manager |
| NIT | 1 | GLM: `build-marker.mjs` is quote-aware only in `afterTag`/`afterElement`; a `<!--` inside an attribute value is misread | deferred | Template file; kit manager |
| NIT | 1 | GLM: `language-versions.spec.ts` resolves relative hreflang hrefs against `SITE.url`, not the declaring page | deferred | Template file; kit manager |
| UNVERIFIABLE | 1 | Both: the README and the `PUBLISHING.md` stamp line state Wrangler's billing permission "from 4.168" as fact | fixed | Both now say what the toolkit's `PUBLISHING.md` says, and the README adds "not checked here" |
| UNVERIFIABLE | 1 | GLM: the site's `package.json` versions (4.162.0, 4.14.0, 24.19.2) not shown | not changed | `grep -n 'wrangler\|@axe-core\|@types/node' package.json` on this branch prints them; the diff does not touch the file |
| UNVERIFIABLE | 1 | Codex, GLM: the starter's 18 breaks, the final run, tag identity, hosted settings (Workers Builds, ruleset, `ship.fromGitHub`), WHATWG backslash handling, "Google: each lists itself" | not changed | READ 8 and the breaks doc hold the host's runs; the rest is in template files or in settings no seat can reach |

Deferred BUGs and RISKs are in files taken whole from the template; none was introduced by this change, and the brief says not to fix the kit here. They go to the Croftweaver manager, one line each, and the PR lists them for the owner's word at merge.

One change of the site's own beyond the sync, for the owner to confirm at merge: 0.39 reads the paragraph right after the H1 as a page's intro (before: the first paragraph in `main`). On `/case-study` that paragraph was the kicker "Case study · live since …", the only place the page's term "case study" stood in its opening, so `positioning — "case study" carried on /case-study` failed. The lead now starts "This case study is croftweaver.com, which is built and maintained with Croftweaver." The rule row is unchanged.

The two wording fixes touch only README and `tests/TESTS-VERSION` text (no BUG or RISK was fixed in code), so no second round ran. After the last edit: `npm run check` (0 errors), `npm run build`, every `tests/check_*.sh` (`SHIP_TEST_TTY=1` for `check_ship_push.sh`: 96 outcomes, 732 checks) and the full Playwright suite (568 passed, 1 skipped: `language-versions.spec.ts`, which has nothing to compare on a one-language site).
