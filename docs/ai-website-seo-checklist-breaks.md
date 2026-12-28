# The breaks behind /ai-website-seo-checklist

Notes for the people and assistants who work on this site. No page serves this file.

The table on https://croftweaver.com/ai-website-seo-checklist says what happened when each check was
broken. This file keeps what was done, so that anyone can repeat it, and so that the breaks can be run
again when the toolkit changes. A row of the table is only as good as its break.

## What was run, and when

- 25 October 2026, on one Mac, with Node v26.12.1 and npm 11.20.0. The starter's `.nvmrc` says 24, so
  this was newer than the Node it names; nothing was run on 24. (First run: 22 October 2026, at `v0.32`,
  Node v26.12.0; every line gave the same result as now.)
- The subject is the Croftweaver starter at toolkit tag `v0.33`: the folder
  `skills/new-website/templates/astro` of https://github.com/karero/croftweaver, copied out with
  `git archive v0.33 skills/new-website/templates/astro`, then `npm ci` and `npm test`. The baseline gave
  109 passed and 1 skipped (at `v0.32`: 91 and 1; most of the new ones are `tables.spec.ts`), on
  Playwright 1.64.1 from the starter's lockfile. No Cloudflare or GitHub account was
  needed.
- One edit at a time, then the one spec that covers it (`npx playwright test tests/<spec>.spec.ts`),
  then the files put back. A full run took about four minutes on a heavily loaded machine; fifteen of
  them would have taken an hour.
- This site's own copies of the specs are not the starter's. Compared with the `v0.32` template,
  `tests/seo.spec.ts` differs by 224 lines, `tests/images.spec.ts` by 62 and `tests/navigation.spec.ts`
  by 445; `tests/anchors.spec.ts` is identical. `tests/TESTS-VERSION` names toolkit commit `a0fbfb18`,
  which is `v0.32` itself (it named `0597a28` until PR 115, 2026-10-22; at that commit the template's four
  specs were byte-identical to the `v0.32` ones). Since 2026-10-25 it named `a1f30899`, which is `v0.33`; since 2026-11-16 it named `8825573b`, which is `v0.35`,
  the version of an earlier run; since 2026-11-19 it named `39118dc7`, which is `v0.36`; since the sync of
  2026-11-20 it named `8e3c002e`, which is `v0.38`; since the sync of 2026-11-28 it named `6bd794ea`, which is `v0.39`; since the sync of 2026-12-07 it named `a53ba098`, which is `v0.40`; since the sync of 2026-12-17 it named `5eff3fbb`, which is `v0.41`; since the sync of 2026-12-28 it names `5b84c81d`, which is `v0.42`, the version of the last run. So the table
  describes the starter, and these breaks were not run against this site's copies.
- 29 October 2026, at `v0.34` (`99b72e10`), Node v26.13.0, Playwright 1.64.1, the starter copied out the
  same way. In the four specs, the tests these breaks use are unchanged from `v0.33`: `images`,
  `navigation`, `anchors` and `_helpers.ts` are byte-identical, and `seo.spec.ts` only gained one test,
  the generator tag. So the breaks were not all run again. Rerun: the baseline (115 passed and 1 skipped;
  most of the new ones are `phone-images.spec.ts`), the tie T and control C2 (10 passed each, one more
  than at `v0.33`: the generator-tag test), and break 15, which failed with the same message. The table
  below gave the `v0.33` counts until the next run.
- 15 November 2026, at `v0.35` (`8825573b`), Node v26.13.1 (the starter's `.nvmrc` now says 26), npm 11.20.0,
  Playwright 1.65.0 from the starter's lockfile, every run with `--workers=1` at a load average of 80 to 310.
  All eighteen lines were run again, because the template's `seo.spec.ts`, `_helpers.ts`, `public/robots.txt`,
  `playwright.config.ts` and `package.json` changed. One step comes before the baseline now: the starter as
  copied has no icon files, and `node scripts/make-icons.mjs --setup` refuses while `SITE.name` is the
  starter's "Example", so `SITE.name` was set to "Probe" and the icons made. Baseline: 97 passed and 1 skipped
  (fewer than at `v0.34` because the template dropped `analytics-server.spec.ts` and `middleware.spec.ts`).
  Every break failed in the same test with the same message as before, and run 4 timed out again. The seo
  spec has eleven tests now, so the tie and C2 pass 11. The table below gave these counts until the next run.
- 20 November 2026, at `v0.38` (`8e3c002e`), Node v26.13.1, npm 11.20.0, Playwright 1.65.1 from the
  starter's lockfile, every run with `--workers=1` at a load average of 180 to 480. All eighteen lines were
  run again, because the template's `anchors.spec.ts`, `navigation.spec.ts`, `playwright.config.ts` and
  the link scripts changed since `v0.35`. The starter was prepared as on 15 November (`SITE.name` set to
  "Probe", icons made). Baseline: 104 passed and 1 skipped. Every break failed in the same test with the
  same message as before, and run 4 timed out again, as it does by design. Run 1 was first made with a
  71-character title, which also failed; it was repeated with a 63-character one. The seo spec has eleven
  tests, so the tie and C2 pass 11. The table below gave these counts until the next run.
- 28 November 2026, at `v0.39` (`6bd794ea`), Node v26.13.1, npm 11.20.0, Playwright 1.65.1 from the
  starter's lockfile, every run with `--workers=1` at a one-minute load average of 58 to 300 during the
  runs. All eighteen lines were run again, because the template's `playwright.config.ts`, `package.json`
  and tests (`icons`, `placeholders`, `positioning`, and the new `language-versions`) changed since `v0.38`.
  The starter was prepared as before (`SITE.name` set to "Probe", icons made). Baseline: 105 passed and
  2 skipped (the new `language-versions.spec.ts`, which skips in a one-language site, and
  `positioning.spec.ts`). Every break failed in the same test with the same message as before, and run 4
  timed out again, as it does by design. Run 1's first title came out at 62 characters and failed with
  `is 62 chars > 60`; it was repeated with 63. The seo spec has eleven tests, so the tie and C2 pass 11.
  The table below gave these counts until the next run. The run was made by a subagent, from the files in
  the starter at the tag; its report is not kept in the repository.
- 7 December 2026, at `v0.40` (`a53ba098`), Node v26.14.0, npm 11.21.3, Playwright 1.65.1 from the
  starter's lockfile, every run with `--workers=1` at a one-minute load average of 38 to 78. All eighteen
  lines were run again, because the template's `package.json` (Wrangler) and tests
  (`check_ship_push.sh`, `language-versions`) changed since `v0.39`. The starter was prepared as before
  (`SITE.name` set to "Probe", icons made). Baseline: 105 passed and 2 skipped. Every break failed in the
  same test with the same message as before, and run 4 timed out again, as it does by design: the other
  eight tests of that spec passed, and a build with the same edit had no canonical link in
  `dist/index.html`. The seo spec has eleven tests, so the tie and C2 pass 11. The table below gave these
  counts until the next run.
- 17 December 2026, at `v0.41` (`5eff3fbb`), Node v26.15.0, npm 11.21.3, Playwright 1.66.0 from the
  starter's lockfile, every run with `--workers=1` at a one-minute load average of 27 to 40. All eighteen
  lines were run again, because the template's `package.json` (Astro, Wrangler, Playwright) and tests
  (`icons`, `check_ship_push.sh`, `language-versions`) changed since `v0.40`. The starter was prepared as
  before (`SITE.name` set to "Probe", icons made). Baseline: 106 passed and 2 skipped; the extra pass is
  in none of the four specs the breaks cover. Every break failed in the same test with the same message
  as before, and run 4 timed out again, as it does by design: the other eight tests of that spec passed,
  and a build with the same edit had no canonical link in `dist/index.html`. The seo spec has eleven
  tests, so the tie and C2 pass 11. The table below gave these counts until the next run. The run was made
  by a subagent, from the files in the starter at the tag; its report is not kept in the repository.
- 28 December 2026, at `v0.42` (`5b84c81d`), Node v26.15.1, npm 11.21.3, Playwright 1.66.1 from the
  starter's lockfile, every run with `--workers=1` at a one-minute load average of 5 to 10. All eighteen
  lines were run again, because the template's `package.json` (Astro, Wrangler, Playwright, the
  `css-select` override) and `check_ship_push.sh` changed since `v0.41`. The starter was prepared as
  before (`SITE.name` set to "Probe", icons made). Baseline: 106 passed and 2 skipped. Every break failed
  in the same test with the same message as before, and run 4 timed out again, as it does by design: the
  other eight tests of that spec passed, and a build with the same edit had no canonical link in
  `dist/index.html`. The seo spec has eleven tests, so the tie and C2 pass 11. The table below gives
  these counts. The run was made by a subagent, from the files in the starter at the tag; its report is
  not kept in the repository.

## The breaks

The last column holds, depending on the row, an excerpt of the failing assertion's message, a timeout
diagnostic (run 4), or the summary of a passing run (the controls and the tie). Excerpts are shortened
with "...", with the arrows and the not-equal sign of the original written in ASCII (`->`, `!=`).
Some messages start with a heading line first (the images tests print `image issues on /:`).

| # | Check | The edit | Spec | Failing test | Message |
|---|---|---|---|---|---|
| 1 | Title and description length | home title set so `<title>` is 63 characters | seo | head contract on `/` | `<title> "..." is 63 chars > 60` |
| 2 | same | home description of 170 characters | seo | head contract on `/` | `meta description 170 chars > 160` |
| 3 | same | home description of 100 characters | seo | head contract on `/` | `meta description 100 chars < 120 (wastes SERP space ...)` |
| 4 | Canonical address | `<link rel="canonical">` deleted from `Base.astro` | seo | head contract on every page | a 30 second timeout, not a message: `locator.getAttribute: Test timeout of 30000ms exceeded`, call log `waiting for locator('link[rel="canonical"]')` (`seo.spec.ts:71`) |
| 5 | same | `canonical` built from `https://example.org` in `Base.astro` | seo | head contract on every page | `canonical must be the absolute production URL for this path` |
| 6 | One main heading | a second `<h1>` on the home page | seo | head contract on `/` | `each page must have exactly one <h1>` |
| C1 | control | one good image: alt, width and height, WebP, `loading="lazy"` | images | none | 3 passed |
| 7 | Images | the image without `alt` | images | the images test for `/` | `<img src="/images/t.webp"> has no alt attribute` |
| 8 | same | without `width` and `height` | images | same | `<img src="/images/t.webp"> missing width/height (CLS risk)` |
| 9 | same | as `.jpg` | images | same | `"/images/t.jpg" (via <img src="/images/t.jpg">) is raw JPEG/PNG/GIF ...` |
| 10 | same | without `loading` | images | same | `<img src="/images/t.webp"> has no loading attribute ...` |
| 11 | Links to pages | `<a href="/nope">` on the home page | navigation | home page loads and its links resolve | `internal link /nope returned 404 (expected 200, no redirect hop)` |
| 12 | Links to sections | `<a href="/#nope">` | anchors | every internal anchor points at an id | `dead internal anchor(s): [/] /#nope -> no element with id="nope" on "/"` |
| 13 | The sitemap matches the pages | a new page `src/pages/extra.astro` not added to `PAGES` | seo | sitemap matches PAGES | `sitemap pages != PAGES ...` |
| 14 | robots.txt does not close the site | `Allow: /` replaced by `Disallow: /` | seo | robots.txt stays open | `robots.txt blocks the whole site (Disallow: /) for these search crawlers ...` |
| T | the tie (not a break) | `Disallow: /` added beside `Allow: /` | seo | none | 11 passed: the suite stays green |
| C2 | control | a valid hreflang set on `/`: `en` and `x-default` | seo | none | 11 passed |
| 15 | Hreflang | the set with `en` twice | seo | twin-page hreflang alternates | `/: duplicate hreflang codes in the cluster (en, en, x-default)` |

Edits 7 to 10 add `<img src="/images/t.webp" alt="A test image" width="40" height="40" loading="lazy" />`
to the home page first (control C1), with a one-pixel `t.webp` and `t.jpg` in `public/images/`, and
take one attribute away per run. Several messages carry a long dash or a contraction, which
`tests/tone.spec.ts` rejects in a page's body; that is why the page describes what failed in its own words.

## What the runs showed besides the table

- Run 4 is the one that is red by timeout. The test reads the link with
  `page.locator('link[rel="canonical"]').getAttribute('href')`, which waits for the element, so
  `expect(canonical, 'canonical missing')` is never reached. A build with the link deleted has no
  canonical link in `dist/index.html`, and the other tests in that spec passed in the same run, so the
  machine's load was not the cause. It was not repeated on a calm machine.
- The tie (T) stays green because the guard in `seo.spec.ts` lets an allow win a tie. A longer block
  beside an allow, `Disallow: /*` next to `Allow: /`, is caught by the suite's own unit cases, which
  were read and not run as a break.
- The images suite judges the format by the file name (the `RASTER` pattern on `src`, `srcset` and
  `<source>`), not by the file's bytes. Read in the source, not tried.
- At `v0.32`, four first-pass runs (1, 2, 4 and 10) ended in Playwright timeouts while other work kept
  the machine at a load average from 100 to 880. They were repeated with `--workers=1`. 1, 2 and 10 then
  gave real assertion failures; 4 timed out again, for the reason above. At `v0.33` every run used
  `--workers=1` (load average 160 to 310); only run 4 timed out, twice.

## Running them again

The page names the toolkit version the breaks ran on (`RED_RUNS` in
`src/data/ai-website-seo-checklist.ts`). Run them again, by hand, from the table above, when a new
release changes the template's tests: compare `skills/new-website/templates/astro/tests/` and the
template's `public/robots.txt`, `astro.config.mjs`, `playwright.config.ts` and `package.json` between
the version in `RED_RUNS` and the new release, and if any file differs, run the eighteen lines again.
Then change `RED_RUNS`. The build fails by itself only when `tests/TESTS-VERSION` names a different
toolkit commit than `RED_RUNS.suiteCommit`; it does not see edits to the specs.
