# croftweaver.com

Project homepage for **Croftweaver**, the open-source suite of website skills for AI
coding assistants (https://github.com/karero/croftweaver). Built with Croftweaver itself.

## Decision record (new-website interview, 2026-07-02)

1. **Pages:** 14 flat pages and a 404, no collections. The site started with three
   (`/`, `/privacy`, `/imprint`); more were planned on 2026-10-03 and built from
   2026-10-04. Inventory: `CONTENT_GUIDE.md`.
2. **Dynamic:** Tier 1, fully static pages, no forms. Since 2026-11-18 the live domain is
   served by a Worker with no code of its own (`wrangler.jsonc`). The old Pages project
   keeps one middleware (`functions/_middleware.ts`) until it is retired: it sets noindex on
   previews and, once CANONICAL_URL is set in Cloudflare, redirects the production alias to
   the live domain. It has been set since 2026-10-12 (step 8).
3. **Editors:** owner + AI assistant via git. No CMS.
4. **Language:** English only, unprefixed default (German stays additive later).
5. **Analytics:** Google Search Console, and (configured 2026-10-12) cookieless Plausible
   on M-Squad's own instance, analytics.m-squad.com. The script loads on the live build
   only (`CF_PAGES_BRANCH`, or on Workers Builds `WORKERS_CI_BRANCH`, equals `PROD_BRANCH` in
   `src/config.ts`). No cookies, no banner
   (a position the owner accepted on 2026-10-12; see "Launch requirements" and the header of
   `src/pages/privacy.astro`).
6. **Publish model:** two-stage. `main` = noindexed preview
   (https://main.croftweaver-site.pages.dev, built by Pages), `production` = live at
   https://croftweaver.com (built by Workers Builds). Publish with `npm run ship`.

## Decisions (owner, 2026-10-03, 2026-10-04, 2026-10-08 and 2026-10-26)

- **Positioning:** lead with being found by search engines and AI assistants; the test
  gate is the proof; ownership is the brand voice. Hero: "Build a complete website with AI.", under the kicker "Weave websites that rank."
  (from 2026-10-26; from 2026-10-08 the hero was "Weave websites that rank.", before that
  "Build websites that rank."). A subline names Google and AI answers; it replaced the
  2026-10-08 one-liner on 2026-10-26. Details, the wording
  rule and the routes not chosen: `POSITIONING.md`; the home page story: `STORY.md`.
- **Name in text:** "Croftweaver". Lower case only in code contexts (domain, repo).
- **GitHub:** rename `karero/website-builder` to `karero/croftweaver` in place. The old
  name is never created again, or its redirect stops working.
- **Name and trademark check:** commissioned before the rename, which was to wait for
  its result. The rename went ahead on 2026-10-11 and release v0.31 came out on
  2026-10-12. The owner's own searches on 2026-10-12 found nothing (step 0a).
- **Pitch deck:** rebuilt as the page `/why`, with the deck as a PDF download.
- **Colour:** an own moss palette with green-tinted neutrals; the values land in
  `BRAND.md` in step 2.
- **Logo:** designed by the owner; the site is built with the name as text until it
  lands.
- **Languages:** English first; German is the last step.
- **Proof:** `/proof` shows one site, genai-wednesday.de (owner, 2026-10-04). This
  replaces the earlier launch requirement of three sites.

## Differentiation contract

genai-wednesday.de/builder-lab is the community showcase and owns GenAI Wednesday's own
evidence (its scorecard, the AI score table, FAQPage schema). This site is the project
home (the promise, the test gate, skills catalogue, quickstart, a proof page for one
site, SoftwareSourceCode schema). No shared copy apart from one attributed
testimonial and, by owner decision on 2026-10-08, the panel's scores and its one-line
prompt, shown with their date, a link and the Lab's caveats. This site links to the Lab;
the Lab links back in step 9. Details:
`POSITIONING.md`.

## Working on the site

```bash
npm install          # once
npm run dev          # local dev server
npm run build        # static build into dist/ (+ anchor ids + build marker)
npm test             # a11y / seo / navigation / anchors / orphans / images /
                     # tone / positioning / placeholders / email / links /
                     # llms-coverage / middleware (preview handling)
npm run og           # regenerate OG share cards after brand/copy changes
npm run deck         # remake each slide deck whose PDF is not current
```

The slide deck reads three things from the built pages, so they are never typed: the
evidence section of `/why`, the sentence with the test-suite count in its "Check" step,
and the suite groups and names on `/checks`. When one of those, the slides in
`scripts/deck-slides.mjs`, the logo or the site address changes, `npm test` fails until
you run `npm run deck` and commit the new `public/croftweaver-why.pdf` and
`scripts/deck.lock.json`. The rest of the slides is copy written for the deck, and no
test compares it with the pages: after changing an argument on `/why` or a description
on `/checks`, read `scripts/deck-slides.mjs` and change it by hand. The deck needs Node
22.18 or newer, and making it needs Python 3 with `pypdf` for the PDF's title.

A second deck, `handouts/croftweaver-for-companies.pdf`, is a handout for M-Squad's pitch to
companies that will not build their site themselves. It is not in `public/`, so the site does
not serve it. Its slides are in `scripts/company-deck-slides.mjs`, and its lock is
`scripts/company-deck.lock.json`. It reads the `/why` evidence (its introduction, its caveat and
the figures and dates in its three items, which slide 2 draws as charts and numbers), the move steps, the rankings
answer and "Stay on WordPress when" on `/from-wordpress`, the two request paths and the
no-ranking sentence on `/security`, and the name, company, city and phone in `COMPANY`
(`src/config.ts`; the email on the last slide is typed in the slide script); a change to any
of those also turns `npm test` red until `npm run deck` runs. `npm run deck`
remakes only the decks whose PDF is not current, so an edit to `/security` leaves the served
`/why` PDF alone. `node scripts/build-deck.mjs --deck why` remakes one deck anyway, and
`--out <folder>` writes the PDFs elsewhere without touching a lock. Make the decks on a Mac: they
are set in the system font, which is wider on Linux, and there the build refuses slides that no
longer fit.

Add a page: add the route to `tests/_helpers.ts` `PAGES` first (suite goes red),
build the page until green, update `public/llms.txt`, commit. Voice rules live in
`CONTENT_GUIDE.md`, positioning in `POSITIONING.md`, visuals in `BRAND.md`.

Folders on the owner's Mac: this repository is checked out in `~/Devel/croftweaver-site`.
The owner renamed that folder from `croftweaver` to `croftweaver-site`, to keep the website
apart from the work on the skills (the owner, on 2026-10-14; the date of the rename is not
recorded). The skills, the repository `karero/croftweaver`, are worked on in
`~/Devel/website-builder`. Neither folder name is the name of the Cloudflare Pages project
(status row 8).

## Toolkit sync

Run the `website-site-sync` skill from `~/Devel/website-builder`, one pull request per sync.

- **Last synced:** release 0.42 (`5b84c81d`), 2026-12-28, PR #235: `package.json` and the lockfile (Astro, Playwright, Wrangler, the `css-select` override), `scripts/ship.sh`, `tests/check_ship_push.sh`, one bundled skill (`website-motion`) and the break runs behind `/ai-website-seo-checklist`; review trail `docs/reviews/REVIEW-diff-2026-12-28-release-042.md`.
  The stamps are `tests/TESTS-VERSION` and `.claude/skills/SUITE-VERSION`. Before it: 0.41, PR #231
  (trail `docs/reviews/REVIEW-diff-2026-12-17-release-041.md`); 0.40, PR #227
  (trail `docs/reviews/REVIEW-diff-2026-12-07-release-040.md`); 0.39, PR #207
  (trail `docs/reviews/REVIEW-diff-2026-11-28-release-039.md`); syncs up to 0.38 are in status row 11.
- **Kept at each sync:** the site's edits to template files are the `# changed:` and `kept:`
  lines of `tests/TESTS-VERSION`, and the other site-only choices are in status row 11 (not
  re-checked at 0.39). The edits under "Kept:" below were merged and checked at 0.39. Since then 0.40 changed the ship test, 0.41 the
  ship test, the icon test and `scripts/generate_og_cards.py`, and 0.42 the ship test; each took the
  release's changes beside its site edits. Kept: the route lists in `tests/positioning.spec.ts`
  (0.39's intro is the paragraph right after the H1), `UNFILLED_UNTIL_LAUNCH` empty and `/imprint`
  in the pinned examples of `tests/placeholders.spec.ts`, the `COMPANY.logo` check in
  `tests/icons.spec.ts`, the pre-push hook check in `tests/check_ship_push.sh`, and the site's page
  list and colours in `scripts/generate_og_cards.py`.
  `src/layouts/Base.astro` keeps its Organization and Person nodes (see "The structured data keeps the operator" below).
- **Left on purpose** (each with its reason in a `left_out:` line of `tests/TESTS-VERSION`;
  0.42 changed one comment in `scripts/deploy.sh`, and none of the other four): `AGENTS.md` and `PUBLISHING.md`, where the site keeps its own
  text, and `scripts/deploy.sh`, `scripts/verify.mjs` and `tests/check_deploy.sh`, which it does
  not have. 0.41's change to `deploy.sh` hides Wrangler's banner; the site calls Wrangler from no script of its own.
  `package.json` versions otherwise stay with Dependabot; 0.42's were taken with the sync, as 0.41's were:
  Astro `^7.5.3`, `@playwright/test` `^1.66.1`, Wrangler 4.177.0 and `css-select` `^7.0.0` in the `svgo` overrides.
  The lockfile was not remade from scratch: that also moved packages the release does not ask for, so only
  `svgo`'s old `css-select` entry was dropped before `npm install`, and `@ungap/structured-clone`, which
  that moved without a reason, was put back to 1.4.0.
  The toolkit's 0.42 has `@types/node` 26.6.12, the site stays on 24. `website-motion` is bundled but unused here, so its
  `motion.spec.ts` is not in `tests/`.
  Wrangler's login asks for a billing permission from 4.168 on, which the site now has; publishing does not
  use that login (Workers Builds does it); the rollback and deployment-list commands in `PUBLISHING.md` do. Also left: the rest of `SETUP.md`,
  `.github/workflows/ci.yml` and `dependabot.yml`, `public/_headers`, the rest of
  `scripts/hooks/pre-push` and `.claude/settings.json`, and three files the site does not have:
  `CROFTWEAVER-LICENSE.md`, `.gitattributes`, `.claude/hooks/git-stand.mjs`. Bundled skills the
  toolkit copies and the site does not have, each the owner's call: `website-story`,
  `website-scorecard`, `website-brand-kit`, `website-tagline`, `website-new-page` and
  `website-launch-check`.
- **Checks:** `npm ci`, `npm run check`, `npm run build`, every `tests/check_*.sh`
  (`SHIP_TEST_TTY=1` when the sync touches `scripts/ship.sh`), then `npx playwright test`. The
  full run includes `tests/language-versions.spec.ts`, which has nothing to compare while the site
  is in one language. Look at `uptime` first: a timeout under high load is no result.
- **Extra steps:** none for the toolkit. The slide decks are a site fact (see "Working on the site").
- **How it ships:** `npm run ship`, by the owner only. The owner's clone has `ship.fromGitHub`
  set, so it publishes GitHub's `main` as fetched to `production`, and Workers Builds builds from
  `production`. List what waits (`git log --first-parent --oneline origin/production..origin/main`)
  before asking.

## Status: rename and launch

One row per step. Update the row as part of finishing the step; evidence is a commit, a
pull request or an explicit "—". "Owner" steps need Daniel; the rest arrive as pull
requests.

| # | Step | Who | State | Evidence |
|---|---|---|---|---|
| 0 | Decisions (positioning, lines, name, rename route, deck, palette) | owner | done | section "Decisions" above; positioning in `POSITIONING.md` |
| 0a | Name and trademark check for "Croftweaver" | owner | done: the owner searched for "Croftweaver" on 2026-10-12 and found nothing ("ALL GREEN nothing found"). These were the owner's own searches, with no legal opinion; the owner had asked for the search pages of the US, EU, WIPO and UK registers, and which of them were searched is not recorded here. The earlier check was for the dropped name "Webcroft" (owner's own searches, 2026-10-04: no identical hit in TMview, USPTO, the UK register and EUIPO; similar marks "webcraft", "web craft" and "croft" in classes 9, 35 and 42, no legal opinion). Webcroft was then dropped as too close to an existing company | the owner's statement, 2026-10-12 |
| 0b | Fresh, publishable proof figures | owner | PageSpeed for three sites is on `/more-proof` (step 4b). Owner, 2026-10-04: `/proof` uses genai-wednesday.de only. Its Search Console figures (28 days to 4 November 2026, refreshed on 2026-11-07 together with the GenAI Wednesday page) and the AI check (seven check days, 26 September to 19 October 2026; the days of 12 and 19 October were added on 2026-10-23) are on `/proof` (step 5) | karero/croftweaver-site#7, merged 2026-10-04 (`646bcd1`) |
| 1 | Requirements: `POSITIONING.md`, `CONTENT_GUIDE.md`, this table | PR | done | karero/croftweaver-site#3, merged 2026-10-04 (`f304bef`) |
| 2 | Brand: palette tokens, share-card colours, 404 page, `_headers` placeholder, `llms.txt` licence wording | PR | done | karero/croftweaver-site#4, merged 2026-10-04 (`0d38a11`) |
| 2a | Legal address into `imprint.astro` and `privacy.astro` | owner fact + PR | done: the operator is M-Squad GmbH, with the address, managing director, register entry and VAT ID the owner gave on 2026-10-09, and a phone number (owner, 2026-10-11). The structured data (`legalName` in `src/config.ts`) names the same company | karero/croftweaver-site#39, merged 2026-10-12 (`151fd44`) |
| 2b | Dependency: sharp 0.35.5, to clear an npm audit advisory | PR | done | karero/croftweaver-site#28, merged 2026-10-09 (`03992f3`); dependabot's pull request for the same bump (karero/croftweaver-site#29) was closed |
| 3 | Logo, favicon and app icons, schema logo | owner + PR | done | karero/croftweaver-site#18, merged 2026-10-08 (`48b1738`) |
| 4 | Header and navigation; home page rewrite | PR | done | karero/croftweaver-site#5, merged 2026-10-04 (`f7e7eb1`) |
| 4a | Home page as the visitor's story: hero "Weave websites that rank.", the villain, the one-liner, the plan, a short learning section (`STORY.md`) | PRs | done; a fresh-eyes check of the page then led to three fixes: the Quickstart leads with the one-prompt route; the hero says who the site is for; one scene shows life after, and two long sections became one | karero/croftweaver-site#19, merged 2026-10-08 (`d98ff84`); `STORY.md` and the page: karero/croftweaver-site#20, merged 2026-10-08 (`bfe7b0b`); the three fixes: karero/croftweaver-site#31, merged 2026-10-09 (`4f3f604`) |
| 4b | Home proof strip: the AI panel's SEO and GEO scores first, a try-it prompt, and a `/more-proof` page for PageSpeed and E-E-A-T | PR | done | karero/croftweaver-site#21, merged 2026-10-08 (`24b3738`) |
| 4c | Home page after a story check: the stakes section names both of a site's jobs (a rule for the home page, `POSITIONING.md` §4), the paragraph under it points to `/positioning`, and the third hero line and third card say "You catch common slips" (`STORY.md`) | PR | done | karero/croftweaver-site#46, merged 2026-10-12 (`a9c8e3c`) |
| 5 | Pages `/proof` + `/checks`, then `/skills` + `/start` | PRs | done | karero/croftweaver-site#6 (`40c6031`), karero/croftweaver-site#7 (`646bcd1`), karero/croftweaver-site#8 (`2ea1bd2`), all merged 2026-10-04 |
| 5a | Deck refresh and PDF export | owner + assistant | done: the deck is made in this repository (`npm run deck`), 11 slides as `public/croftweaver-why.pdf`. No record here that the owner has read the slide wording. The Google Slides decks are not part of this and are not refreshed | karero/croftweaver-site#40, merged 2026-10-12 (`59a8983`) |
| 5b | Page `/why` with the PDF | PR | done | page: karero/croftweaver-site#10, merged 2026-10-04 (`bea52e7`); download button and PDF: karero/croftweaver-site#40, merged 2026-10-12 (`59a8983`) |
| 5c | Pages `/compare` + `/roadmap` | PR | done (built before 5b: `/why` waited for the deck) | karero/croftweaver-site#9, merged 2026-10-04 (`fe7a5dc`) |
| 5d | Page `/positioning`: how the positioning is worked out and tested, with credits for both source methods (also on `/skills`) | PR | done | spec: karero/croftweaver-site#14, merged 2026-10-04 (`268fbe4`); page: karero/croftweaver-site#15, merged 2026-10-04 (`98f30be`) |
| 5e | Page `/partner-assets`: the partner kit (badge, logo, icon) to download, the code for a footer, the rules for using it and the request to credit Croftweaver; the badge in every footer | PR | done | karero/croftweaver-site#26, merged 2026-10-09 (`60fcbf4`) |
| 5f | Charts on `/proof`: Search Console clicks as a rolling 28-day total, and the AI check as one mark per call | PR | done | karero/croftweaver-site#23, merged 2026-10-09 (`fd45b44`) |
| 5g | The AI check of 8 October 2026 on `/proof` and as a published CSV file, for genai-wednesday.de only (`scripts/export-ai-check.py` makes the file) | PR | done | karero/croftweaver-site#24, merged 2026-10-09 (`904b69a`) |
| 5h | Page `/established-sites`: Croftweaver for sites that already exist | PR | done | karero/croftweaver-site#25, merged 2026-10-09 (`a4969ff`) |
| 5i | Launch wording: genai-wednesday.de launched on 27 March 2026 and was not relaunched (`/proof`, `/more-proof`, `/why`, `STORY.md`, `public/llms.txt`) | PR | done | karero/croftweaver-site#27, merged 2026-10-09 (`c48b39e`) |
| 5j | Perplexity's count in the AI check is worded as what it measures, not as a citation; the export script no longer stops on a valid row | PR | done | karero/croftweaver-site#30, merged 2026-10-09 (`fb2b415`) |
| 5k | `/skills` lists 40 skills, all of them in toolkit release 0.43. At the next release, update `RELEASE`, `SKILLS`, `RECENT` and `AS_OF` in `src/data/skills.ts`, clear `ADDED_SINCE`, change the release line in `public/llms.txt` (the footer and the home page's structured data read `RELEASE`), update `REVIEWED`, the "Done in release" section and its release-notes link in `src/pages/roadmap.astro`, and open the footer's release-notes link once | PRs | releases up to 0.43 done | release 0.43: karero/croftweaver-site#237, review trail `docs/reviews/REVIEW-diff-2026-12-29-release-043-content.md` (the same 40 skills; `keystatic-setup` has a new line; `RECENT`, the roadmap's "Done in releases 0.42 and 0.43" and `llms.txt` say 0.43; browser editing on `/what-it-runs-on`, `/compare`, `/from-wordpress`, `/from-wix`, `/why`, `/checks`, `/security` and `/roadmap`, and slide 5 of the company deck); release 0.42: karero/croftweaver-site#236, review trail `docs/reviews/REVIEW-diff-2026-12-28-release-042-content.md` (the same 40 skills, none with a new line; `RECENT`, the roadmap's "Done in releases 0.41 and 0.42", its plugin-directory item and `llms.txt` say 0.42); release 0.41: karero/croftweaver-site#232, review trail `docs/reviews/REVIEW-diff-2026-12-17-release-041-content.md` (the same 40 skills, none with a new line; `RECENT`, the roadmap's "Done in releases 0.40 and 0.41" and `llms.txt` say 0.41); release 0.40: karero/croftweaver-site#228, review trail `docs/reviews/REVIEW-diff-2026-12-07-release-040-content.md` (the same 40 skills; `RECENT`, the roadmap's "Done in releases 0.39 and 0.40" and `llms.txt` say 0.40); release 0.39: karero/croftweaver-site#209, merged 2026-11-28 (`a1d69c2`) and live the same day, review trail `docs/reviews/REVIEW-diff-2026-11-28-release-039-content.md` (the same 40 skills; `website-new-page` and `image` have new lines; `RECENT`, the roadmap's "Done in releases 0.38 and 0.39", `/start` and `llms.txt` say 0.39; `/positioning` and `CONTENT_GUIDE.md` say "the paragraph under the heading", as `tests/positioning.spec.ts` does since the sync, karero/croftweaver-site#207); release 0.38 (with 0.37, which added no skill): karero/croftweaver-site#205, merged 2026-11-21 (`f73ad77`) and live the same day, review trail `docs/reviews/REVIEW-diff-2026-11-20-release-038-content.md` (the same 40 skills; `website-new-page` and `internal-link-audit` have new lines; `RECENT`, the roadmap's "Done in releases 0.37 and 0.38" and its plugin-directory item, and `llms.txt` say 0.38); release 0.36: karero/croftweaver-site#200, merged 2026-11-19 (`5ff4a7c`), review trail `docs/reviews/REVIEW-diff-2026-11-19-release-036.md` (the same 40 skills; `RECENT`, the roadmap's "Done in release 0.36", `llms.txt` and the Node floor on `/start` say 0.36; the checklist guard names the 0.36 suite commit); release 0.35: karero/croftweaver-site#190, merged 2026-11-14 (`954c373`) and live the same day, review trail `docs/reviews/REVIEW-diff-2026-11-14-release-035.md` (adds `website-new-page`; new sites on Workers: `/what-it-runs-on`, `/security` and `llms.txt` say so, `/from-wordpress` keeps the function's limit to sites still on Pages, and `/start` no longer offers counting through Cloudflare; the tests followed on 2026-11-15, row 11); release 0.34: karero/croftweaver-site#154 (adds `website-launch-check`); release 0.33: karero/croftweaver-site#137, merged 2026-10-24 (`a6c1dd5`); release 0.32: karero/croftweaver-site#92, merged 2026-10-16 (`8d08615`); release 0.31: karero/croftweaver-site#41; 33 skills: karero/croftweaver-site#32, merged 2026-10-09 (`dc4b20f`); the 34th, `facts-check`, and the `/established-sites` answers that no longer call it "in review": karero/croftweaver-site#37, merged 2026-10-11 (`2020179`) |
| 5l | Page `/about`: a note from the maintainer in his own words, and who he is; on `/established-sites`, an offer of help for the team that runs the site | PR | done; live since 2026-10-14 (`npm run ship`, build `84c5e45` verified on croftweaver.com) | karero/croftweaver-site#75, merged 2026-10-14 (`ac7b2ee`) |
| 6 | Toolkit rename pull request (in the toolkit repo) | PR | done. Replaced karero/website-builder#147, which used the dropped name Webcroft | karero/croftweaver#212, merged 2026-10-12 (`0597a28`) |
| 7 | GitHub rename `website-builder` → `croftweaver`, release v0.31 (site links assume it; v0.30 ships first under the old name) | owner | done: the repository answers at `github.com/karero/croftweaver` and the old address leads there (seen 2026-10-11); v0.30 came out on 2026-10-11 and v0.31 on 2026-10-12. Step 0a, which this step was to wait for, got its result afterwards, on 2026-10-12: nothing found | releases `v0.30` and `v0.31` of karero/croftweaver |
| 8 | Launch: mailbox `hello@croftweaver.com` (set up, owner, 2026-10-08), Pages project, `production` branch, domain, Search Console, `npm run ship` | owner | live since 2026-10-12. Cloudflare Pages project `croftweaver` (owner), connected to this repository, production branch `production`, croftweaver.com attached. The project's name differs from its addresses, `croftweaver-site.pages.dev` and the preview `main.croftweaver-site.pages.dev`: on the evening of 2026-10-12 Wrangler 4.149.0 listed one project for this site, named `croftweaver`, with the domains `croftweaver-site.pages.dev` and `croftweaver.com`, and refused the name `croftweaver-site` (first refusal at 21:14 CEST), which it had still taken at 15:31 CEST the same day (both times from Wrangler's own logs on the computer the commands ran on). No record here of who changed the name or why. What to do when Wrangler does not find the project is at the top of `AGENTS.md`. The first publish was an upload with Wrangler, because Cloudflare showed the project as disconnected from GitHub and built nothing on a push or a merge. The owner repaired the connection the same day, and Cloudflare then built a pushed branch by itself (the preview of karero/croftweaver-site#41). `npm run ship` ran for the first time on 2026-10-12 and confirmed build `b129697` on the live domain. A test mail to `hello@croftweaver.com` arrived (owner, 2026-10-12). `CANONICAL_URL` is set to `https://croftweaver.com` for Production (owner, 2026-10-12); from the production build after that, `https://croftweaver-site.pages.dev` answers with a 301 to the same path and query on the live domain, and `https://main.croftweaver-site.pages.dev` stays the preview (both seen 2026-10-12). The sitemap `https://croftweaver.com/sitemap-index.xml` was submitted in Search Console on 2026-10-12 (read from Search Console the same day: pending, no errors) | `https://croftweaver.com/build.txt` served `b129697` on 2026-10-12; the project's name: `wrangler pages project list`, 2026-10-12 |
| 9 | Builder Lab, footers and other sites point at the new name | PRs | open | — |
| 10 | German translation | PRs | open | — |
| 11 | The rest of the toolkit template, from commit `8ea17a7` to release 0.38. The spec files, `tests/_helpers.ts`, `tests/check_ship_push.sh` with `scripts/ship.sh`, and `playwright.config.ts` with `scripts/build-marker.mjs` are done, and `tests/TESTS-VERSION` names release 0.38 (8e3c002e), so the toolkit's `scripts/whats-new.sh` no longer lists them. The site has all 18 of the toolkit's suites at v0.38 (`git ls-tree` of its template `tests/` folder) and one of its own. `workers-config.spec.ts` is the 0.36 copy of 2026-11-19, without the template's skip, so a missing `wrangler.jsonc` fails, and with three wording changes (the header's label for the decision, a sentence of the header comment and the message for a Worker that sets `main`). Kept: `middleware.spec.ts` from 0.34; 0.35 dropped it with Pages Functions, and the old Pages project still runs `functions/_middleware.ts` until it is retired; `/checks` says so. The stamp file records the copy above as a `# changed:` comment line and the middleware spec as a `kept:` line; `whats-new.sh --stamp-tests` at 0.36 keeps `#` lines, `kept:` and `left_out:` lines, and drops a `changed:` line (checked: `git show v0.36:scripts/whats-new.sh | grep -c left_out` is 16). Kept at each sync: the route lists name `/imprint`, not `/legal-notice`; `UNFILLED_UNTIL_LAUNCH` is empty, since the site has launched; `tables.spec.ts` names `global.css`; `a11y.spec.ts` keeps its site-only tests; `scripts/generate_og_cards.py` has the template's fail-loud font fix, with the site's own page list and colours; `check_ship_push.sh` keeps its hook check; `icons.spec.ts` keeps the `COMPANY.logo` check. 0.35's `placeholders.spec.ts` reads the legal-pages line in this README (the owner's answer, 2026-11-15); the site adds `imprint` to its list of legal page names, so `/imprint` is checked like `/privacy` (the toolkit's `skills/new-website/scripts/cloudflare-setup.mjs` keeps the same list for its launch stop and lacks it; reported for 0.36). `email.spec.ts` is the template's, with the site's two phone-number tests added. Taken in on 2026-11-19 (release 0.36): `scripts/ship.sh` and `tests/check_ship_push.sh` (marker 0.34 plus the site's hook check), `scripts/build-marker.mjs`, `scripts/check_internal_links.sh`, `scripts/make-icons.mjs` with `tests/icons.spec.ts` (its logo check still reads `COMPANY.logo`: 0.36 reads the logo from the home page's structured data, and this site's names none, by the owner's decision of 2026-10-13), `playwright.config.ts`, the 0.36 changes to `email.spec.ts`, `placeholders.spec.ts` and `check_analytics_gate.sh` (the site's own copy, which already had most of them), the comment in `scripts/hooks/pre-push`, the Node floor (`package.json` engines, the lock, `SETUP.md`) and the `wrangler.jsonc` comment on trailing commas. None of the 23 bundled skills changed upstream at 0.36, so `.claude/skills/SUITE-VERSION` only moved to 39118dc7. The package versions in `package.json` (Astro, Playwright, Wrangler) stay with Dependabot. Taken in on 2026-11-20 (release 0.38, from the 0.36 stamp): the unlinked-pages list moves out of `tests/orphans.spec.ts` into `orphan-exempt.txt` (the site had no entries, so the file only holds the template's comments), read by `scripts/orphan-exempt.mjs`, which `tests/orphans.spec.ts` and `scripts/check_internal_links.sh` run, so all four are new or changed together; `scripts/ship.sh` and `tests/check_ship_push.sh` (marker 0.36, plus the site's hook check), `scripts/build-marker.mjs`, `scripts/check_external_links.sh`, `playwright.config.ts`, `tests/anchors.spec.ts`, `tests/served-build.spec.ts`, `tests/icons.spec.ts` (with its `SITE.url` guard; the logo check still reads `COMPANY.logo`), `tests/navigation.spec.ts` (merged into the site's longer copy) and the comment in `tests/llms-coverage.spec.ts`; and the two bundled skills that changed upstream, `internal-link-audit` (with its new `scripts/check_page_links.py`) and `website-qa`. Left, with the reasons in `tests/TESTS-VERSION`: `AGENTS.md` (0.38 adds the "Ship again?" push as an exception to the no-direct-push rule, which this site's ruleset refuses), `PUBLISHING.md`, and `scripts/deploy.sh` (0.38 changed it; still not used here). The bundled skill `website-new-page` (in the kit since 0.35, updated at 0.38) is not in `.claude/skills`; adding it is the owner's call. Also taken in on 2026-11-16: the 19 bundled skills that changed upstream (`whats-new.sh --refresh`, none pinned, `.claude/skills/SUITE-VERSION` then at 8825573b), `CONTENT_GUIDE.md`, the legal-pages rule in `AGENTS.md` section 5 that `placeholders.spec.ts` points to (with a sentence naming `/imprint`, since the site has no `_impressum.astro`), and `PUBLISHING.md`'s ship wait (6 minutes). Left, each with its reason in a `left_out:` line of `tests/TESTS-VERSION`: `AGENTS.md` (0.36 changed only its offer of a German Impressum, which the site's section 5 already covers in its own words) and `PUBLISHING.md` (the Pages-era text with 0.35's ship wait and 0.36's "Ship again?" paragraph, reworded: on this site the answer is n, because the ruleset on `main` refuses the upload; a rewrite for Workers is its own change); `scripts/deploy.sh`, `scripts/verify.mjs`, `tests/check_deploy.sh`, because the site is published by `npm run ship` and Workers Builds and nothing deploys from a computer. Not changed by 0.36, and still left: the rest of `SETUP.md`, `.github/workflows/ci.yml` and `dependabot.yml`, `public/_headers`, the rest of `scripts/hooks/pre-push` and `.claude/settings.json`; three files the site does not have: `CROFTWEAVER-LICENSE.md`, `.gitattributes`, `.claude/hooks/git-stand.mjs`. The `/ai-website-seo-checklist` guard names 8e3c002e: the breaks were run again on the 0.38 starter (`src/data/ai-website-seo-checklist.ts`, `docs/ai-website-seo-checklist-breaks.md`). Node 26 is already in: karero/croftweaver-site#194 set `.nvmrc` and the Node version in `ci.yml`, both as in the template. `whats-new.sh` does not list the left files: its stamp covers them, and its report lists the `left_out:` lines. To see them, in a clone of the toolkit: `git diff 8ea17a7 v0.38 -- skills/new-website/templates` | PRs | release 0.38 of the tests, scripts and skills: karero/croftweaver-site#204, merged 2026-11-21 (`c53bea4`), live the same day, review trail `docs/reviews/REVIEW-diff-2026-11-20-release-038.md`; release 0.36 of the tests, scripts and documents merged 2026-11-19 (`5ff4a7c`), review trail `docs/reviews/REVIEW-diff-2026-11-19-release-036.md`; release 0.35 merged 2026-11-16 (`9661ad9`), review trail `docs/reviews/REVIEW-diff-2026-11-16-toolkit-035-tests.md`; the move to Workers happened on 2026-11-18 | karero/croftweaver-site#192, karero/croftweaver-site#200 |
| 12 | `security.txt`: the file at `public/.well-known/security.txt` expires on 2027-04-22 (`Expires`). Renew it, to a date about six months ahead, by 2027-03-08, 45 days before. `tests/check_security_txt.sh` warns from 2027-03-23 and fails from 2027-04-15, but only when someone pushes, so the date is kept here | owner | open: renew by 2027-03-08 | `public/.well-known/security.txt`, `tests/check_security_txt.sh` |
| 13 | croftweaver.com names the GenAI Wednesday page "Builder Lab" in its visible links and in `public/llms.txt`, but that page now calls itself "Croftweaver: the free AI Website Builder" (read 2026-11-02). Choose the label, then change every place together; `src/data/proof.ts` also quotes the old name in an error message | owner, then a PR | done: the owner chose "GenAI Wednesday page" (2026-11-06); visible copy, `public/llms.txt` and the `src/data/proof.ts` message changed; code comments keep the old name | branch `copy/builder-lab-name` |
| 14 | The imprint and privacy pages Croftweaver drafts are called drafts for the reader to have reviewed: notes on `/start`, `/terms`, `/positioning` and `/more-proof` (the pull request's table lists every place), then the three places its review left with the old wording (`/why`, the deck, `public/llms.txt`) | PR | done; the first pull request has been live since 2026-10-23, the second since 2026-11-03 (`npm run ship`, build `0973ed8` verified on croftweaver.com) | karero/croftweaver-site#126, merged 2026-10-23 (`abf5ba1`); karero/croftweaver-site#129, merged 2026-11-02 (`f136f19`) |
| 15 | The case study says when it is due, and its tests card finds its own entry: `scripts/case-study-audit.py` (checks the data, the weekly run and the unlogged pull requests; `tests/check_case_study_audit.sh` in CI), `src/data/case-study-log.ts` with `newestTestCount` (`tests/check_case_study_card.sh` in CI, after the build), and the Monday reminder `croftweaver-case-study-weekly`. Plan: `docs/reviews/PLAN-2026-11-03-case-study-upkeep.md` | PR, then owner | open: merged 2026-11-04 (review: four rounds, a wording pass and a merge link). The reminder is registered (2026-11-04: cron `30 11 * * 1`, jitter 453 s, next run 2026-11-09 11:37 Berlin) and ran once by hand; seen running on its own: the schedule started a run on 2026-11-09 (11:45 Berlin, 8 minutes after the 11:37 next run, succeeded; scheduler session `local_d7d3ddd0-6c6b-4434-b65f-b81d47fdb23f`, task `croftweaver-case-study-weekly`), the run scenario A6 waited for | karero/croftweaver-site#168, merged 2026-11-04 (`9ed659b`); review trail `docs/reviews/REVIEW-diff-2026-11-04-case-study-upkeep.md` |

How the legal pages were checked (owner, 2026-11-15). The line below is the record
`tests/placeholders.spec.ts` reads since toolkit 0.35; it must stay bare, on a line of its own:

legal pages: own texts (2026-11-15)

Launch requirements that no test enforces:

- No unfilled slot in `src` or `public`. The `[STREET AND NUMBER]` and `[POSTCODE]`
  slots in `src/pages/imprint.astro` and `src/pages/privacy.astro` were filled in
  karero/croftweaver-site#39 (step 2a). CI catches `[MISSING:` in the source, and since
  2026-10-13 `tests/placeholders.spec.ts` reads the built pages for the slot shapes it knows.
- The privacy page names M-Squad GmbH as controller and calls Cloudflare "our
  processor". That holds while the Cloudflare account that serves the site is the
  company's: the owner confirmed on 2026-10-11 that it is M-Squad GmbH's. If the site
  moves to another account, read that sentence again. Four more points from the review
  of karero/croftweaver-site#39 were answered the same day: the imprint has a phone
  number as a second contact channel; the number stays in plain text in the source, as
  the email address does, and is hidden in the served HTML; the privacy page does not
  name the mail host; and the Organization structured data keeps "M-Squad GmbH" as its
  name.
- The structured data keeps the operator, the website and the software apart (owner,
  2026-10-13, after an outside audit). The Organization is M-Squad GmbH and its address is
  `https://m-squad.com`; it no longer carries "Croftweaver" as a second name, the product's
  description, the product's logo, or links to the toolkit's repository and the Builder Lab.
  Those facts are on the software's own node on the home page (`SoftwareSourceCode`, with the
  identifier `https://croftweaver.com/#software`), which the website and the home page point
  at. A Person node names Daniel Melter as author and maintainer, with his LinkedIn profile,
  M-Squad's team page and his GitHub account. Two tests in `tests/seo.spec.ts` guard this.
  The identifiers must not change once published. `src/layouts/Base.astro` now differs from
  the toolkit's starter on purpose: the starter gives the Organization the site's name and
  description, which is right where a site is the company's own. Keep that out at the next
  sync; the tests fail if it comes back.
- `hello@croftweaver.com` is set up (owner, 2026-10-08). The domain's DNS is on Cloudflare
  and its MX records point to Google (seen 2026-10-08). Before launch a test mail to it
  must arrive, because the imprint and privacy pages publish it as their contact; record
  the date here. A test mail arrived (owner, 2026-10-12).
- The AI panel on `/more-proof` (on the home page too until 2026-10-27) is copied from the
  Builder Lab (read 2026-10-08, second round of 20 August 2026). Re-read the Lab before launch
  and update `src/data/proof.ts` if its numbers changed, and the caveat sentences in
  `src/pages/more-proof.astro` if its caveats changed; the
  build only checks that the rows still average to the figures copied that day.
- `/proof` with fresh, dated figures for genai-wednesday.de (one site by owner
  decision, 2026-10-04; the earlier requirement was three sites). The AI check file comes
  from `python3 scripts/export-ai-check.py --out public/data/genai-wednesday-de-ai-check.csv`,
  which needs the tracker's history on the owner's machine and publishes that one site and
  nothing else (`tests/check_export_ai_check.sh` keeps that true). An assistant the check
  was not run for on a day is declared in `NOT_RUN` in `src/data/proof.ts`; the page
  build stops on any other gap in the file. When the Search Console file is refreshed,
  read the event pages on genai-wednesday.de again and update `EVENTS` in
  `src/data/proof.ts`: the page says which events fall inside the best 28 days and that
  none followed, and the build stops if the new file no longer fits that. `EVENTS` lists
  its two days oldest first: the page also says the rise had begun before the first of
  them, with the 28-day totals on the day before it and two weeks earlier, and the build
  stops unless the later total is at least twice the earlier one. Next to the latest
  figure the page says that no event fell inside the latest 28 days and how many weeks
  before them the last one was; the build stops if the last event is no longer before
  them. That no event took place over the summer and the early autumn of 2026 is the
  owner's statement of 2026-10-13, and the event pages agree. The two Gemini
  answers asked by hand and the attempt without a sign-in (`byHand`, also in
  `src/data/proof.ts`) are dated and stay as they are; a new one is the owner's to add.
- Real icons and a logo in `public/` (icon-192/512, maskable, apple-touch, favicon,
  `images/logo.png`).
- The external link audit (`scripts/check_external_links.sh`) reports no warning. The
  links to `github.com/karero/croftweaver` could not resolve before step 7, so the audit
  ran after it: on 2026-10-12, on the build of karero/croftweaver-site#41 at `15c3c5b`,
  it read 38 links and reported none dead, none redirected to another domain and none
  unverified. It does not report a redirect within the same domain. The slide deck PDF
  carries the same link and the audit does not read PDFs; the deck takes the address
  from `SITE.repo`, which resolves since step 7.
- The cache rule for `/brand/*` in `public/_headers` is tested from the file, because
  `astro preview` does not apply `_headers`. After launch run
  `curl -sI https://croftweaver.com/brand/badge/built-with-croftweaver-light.svg` and
  expect the `cache-control` value that the `/brand/*` rule in `public/_headers` sets.
  A Cloudflare Cache Rule or Browser Cache TTL on the zone could change what visitors
  get; record the date here. Seen on 2026-10-12: `cache-control: public, max-age=86400`,
  the value the rule sets. The zone's Browser Cache TTL is 4 hours (owner's setting,
  2026-10-12). Seen that day with it in place: the brand files keep the rule's value,
  files without a rule of their own (`/favicon.svg`, the deck PDF) are sent with
  `max-age=14400`, and pages with `max-age=0`.
- `/terms` (2026-10-17) adds no liability clause under German law beside the MIT
  licence's "as is", names no governing law or place of jurisdiction, and has no German
  version. Each is the owner's call; the page's source comment lists them. Not legal
  advice.
- Search engines. Bing Webmaster Tools is connected (owner, 2026-10-12). Crawler Hints,
  the Cloudflare switch that tells Bing about changed pages, can only be set in the
  dashboard; nothing here records that it is on. Search Console positions for seven
  search terms are read every Monday at 09:00 by a scheduled job on the owner's Mac (set
  up 2026-10-12); the history stays on that Mac, not in this repository.
- Cloudflare's settings for the whole domain, read through Cloudflare's API on
  2026-10-13: Always Use HTTPS on; Minimum TLS Version 1.2; HSTS on since 2026-10-12, for
  six months, subdomains included, preload off; Network Error Logging off, with a rule
  that removes the `NEL` and `Report-To` headers; Bot Fight Mode off; no AI crawler
  blocked. Email Address Obfuscation was on and was switched off that day, on the
  owner's word: the site hides its addresses itself (`EmailLink`), and the toolkit's
  Cloudflare checklist asks for it off. The toolkit's outside check
  (`cloudflare-check.mjs`) found nothing to fix on the live domain before and after.
  For a trial of a setup script planned in karero/croftweaver#265, the hosts
  `spike.croftweaver.com` and `spike2.croftweaver.com` were attached to two throwaway
  Pages projects on 2026-10-13, with two test TXT records at `_spike-test`. All of it
  was removed on 2026-10-14; the zone has the 14 records it had before.
- Analytics (Plausible on analytics.m-squad.com, live build only). The privacy page
  states things that only the owner can confirm. Write each line with its date when it
  is true:
  - Where the instance runs: on a server of M-Squad GmbH, in the EU or EEA (name the
    hosting provider if it is rented, and add it to section 3 as a recipient). Its web
    server or reverse proxy keeps no IP addresses in access logs. The Cloudflare zone in
    front of analytics.m-squad.com is in the account confirmed for the site above (section
    2, which section 3 points to, calls Cloudflare a processor). Cloudflare Web Analytics
    is off for this project (it would inject a beacon that section 3 does not describe).
  - What the instance does, from the instance itself and not from Plausible's hosted data
    policy: its version, that its event and session tables hold no IP address or raw
    user-agent column, and how its daily salt is handled. If any of that differs, change
    the sentences in section 3 that say it. The `deploy/plausible-m-squad` folder of the
    m-squad-website repository names Community Edition v3.2.1 with ClickHouse 24.12 and
    sets no retention or purge. The box's copy differs: ClickHouse was moved to 26.8.16.41 on
    2026-10-04 (apreet-stack, docs/CHANGES.md) and the stack sits in
    /home/prixi2/plausible-m-squad. OBSERVED 2026-10-12 at 22:55 CEST, on the box, by the owner:
    `docker inspect` on the app container `plausible-m-squad-plausible-1` returns the image
    tag `ghcr.io/plausible/community-edition:v3.2.1`. That is the tag the container was
    created from, not a digest, and the lookup did not record whether it was running. Not
    confirmed by that lookup: that nothing but the TTL below deletes records.
  - A goal for the email-click event: in the instance, Settings > Goals > Add goal > Custom event,
    named `Email Tap`. The site sends it when an email address is clicked, from
    `src/components/EmailLink.astro`; without the goal the events are stored but not shown.
    Section 3 says it.
  - Settings > General > Tracking in the instance: "Outbound links" and "File downloads"
    ticked, "Form submissions" unticked (the site has no form). Section 3 has one sentence
    for each of the two ticked ones; when the ticks change, change the sentences. After the
    first click on an outbound link and on a download on the live site, the instance's
    reports must list the address: section 3 says it is sent and stored.
  - What deletes old records in the instance (a retention setting, a table TTL or a job
    you run), and the period it enforces. If nothing deletes, set a table TTL or a job
    first, then state its period (Art. 13(2)(a) GDPR wants the period or the criteria).
    State only that period in section 3 (the page asks for the period, not the mechanism).
    The slot is filled; the CI placeholder grep no longer fails on it.
    Decided 2026-10-12 (owner): 24 months for the whole instance. The same sentence is to appear
    on the croftweaver.com, m-squad.com and apreet.com pages (the others are separate pull
    requests); this repository's section 3 says it now, and a test in `tests/a11y.spec.ts`
    holds it. The table TTL on `events_v2` and `sessions_v2` was applied by the owner on
    the server: APPLIED 2026-10-12 at 15:21 CEST on the box (`/home/prixi2/plausible-m-squad`), by
    the owner; `SHOW CREATE TABLE` shows `TTL timestamp + toIntervalMonth(24)` on `events_v2` and
    `TTL start + toIntervalMonth(24)` on `sessions_v2`. The oldest event was 2026-05-22 (3,284
    events, queried at 14:41 CEST, before the ALTER), so the TTL had nothing to delete (the sessions table was not queried on its own; the
    instance's first event is that day). Rows older than the period go at the next background
    merge, which can be hours or days later. Re-check after every Plausible or ClickHouse upgrade, and
    re-read the session lookup the open-visit sentence in section 3 stands on: the list of files and functions is
    kept in one place, the m-squad-website README (section "Retention").
    The same output also shows that neither table has an IP address or a raw user-agent column
    (ClickHouse 26.8). The daily salt, OBSERVED 2026-10-12 at 22:55 CEST on the box: the
    `salts` table in the instance's Postgres holds two rows, with `inserted_at` 2026-10-11
    00:00:01 and 2026-10-12 00:00:00 (the column has no time zone; read here as UTC, which the
    database clock's +00 offset at 20:55 suggests). A value added at each midnight with nothing
    older left is what daily replacement and a clean-up leave behind, and it does not contradict
    section 3 ("replaced every 24 hours"). It does not show which salt an identifier is built
    from or when a value stops being used, so the snapshot alone does not settle section 3's sentence about
    the replacement. The v3.2.1 source settles it (read on 2026-10-13: `lib/plausible/session/salts.ex`,
    `lib/plausible/session/cache_store.ex`, `lib/plausible/ingestion/event.ex`, `config/runtime.exs`): a salt
    is 16 random bytes; a new one is made at midnight UTC and salts older than 48 hours are deleted; and an
    event that finds no open visit under today's identifier looks under the previous day's, accepting a visit
    whose last event is under 31 minutes old. Section 3 says exactly that: only a visit still going at that
    moment continues as the same visit. The code was read at the v3.2.1 tag on GitHub; what runs on the box is
    the image tagged v3.2.1.
    Copies: this instance is in the nightly backup (box script read 2026-10-13: `backup_instance m-squad`).
    Section 3 says in two sentences that encrypted copies are stored at Cloudflare and kept for about 30
    days, and that a copy holds the earlier daily values, those of the last days or weeks and possibly older ones. How far that is verified, the
    evidence and the checks still open are in the m-squad-website README (section "Retention"), which also
    holds the scratch-table probe for the TTL mechanism (not yet run).
  - The no-banner position (see the header of `src/pages/privacy.astro`): ACCEPTED on
    2026-10-12 by Daniel Melter, managing director of M-Squad GmbH, who instructed the ship
    and this record after the sources in that header were set out to him in the working
    session (EDPB Guidelines 2/2023 v2.0, paras 33, 53 and 56; DSK Orientierungshilfe
    Digitale Dienste v1.2, Rz. 87 to 90; § 25 TDDDG). It is a position, not a settled fact,
    and no counsel's view was taken. If it is ever rejected, the script must not load
    before consent, or analytics comes out. Then set
    `ANALYTICS.enabled` false in `src/config.ts` and, in the same change, remove the
    "Analytics gate" step in `.github/workflows/ci.yml` and `tests/check_analytics_gate.sh`
    (or change them to match), rewrite section 3, and take out the host in the CSP of
    `public/_headers`, README decision 5, this bullet block and the comments in
    `src/config.ts` and `public/_headers` that name the gate.
  - After the first ship: `curl -sI https://croftweaver.com/ | grep -i content-security-policy`
    shows analytics.m-squad.com in script-src and connect-src, and the installer's
    "Verify" step passes. `astro preview` does not apply `_headers`, so no test sees it.
    The gate test pins the script address; when the installer gives another one, change the
    pin in `tests/check_analytics_gate.sh` in the same change as `src/config.ts`, ship, run
    Verify, and revert both if it fails.
  - Exclude your own browser: run `localStorage.plausible_ignore = 'true'` in the console,
    once per address you visit: croftweaver.com, each production deployment's hash URL
    (`<hash>.croftweaver-site.pages.dev`; a preview deployment's carries no script) you open, and the production alias (`croftweaver-site.pages.dev`,
    not redirected until CANONICAL_URL is set). The production build is served at all of
    them with the domain written into the script, so a visit counts as a visit to
    croftweaver.com. The flag is stored per address.
