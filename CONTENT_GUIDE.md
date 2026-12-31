<!--
  CONTENT_GUIDE.md — per-site voice & content guide (tone of voice + EEAT).
  Copy this into the project root and fill every [BRACKET]. Single source of truth
  for HOW the site says things. POSITIONING (what you offer, for whom, the market
  category) lives in POSITIONING.md — owned by website-positioning and worked out
  first; read it, do not restate it here. Pairs with BRAND.md (how it looks) and is
  enforced by the tone test (tests/tone.spec.ts). Build after POSITIONING.md,
  before any page copy — per the new-website pipeline.
-->
# Croftweaver — content guide

## Positioning (owned by website-positioning — read, do not restate)

The positioning statement, target customer, market category and boilerplate live
in **POSITIONING.md** (worked out first, via `website-positioning`). Read them from
there; do not duplicate them here. This guide covers voice, EEAT, and the
page-level content that hangs off that positioning.

- **Top 3 jobs-to-be-done (for copy):** understand in one screen what Croftweaver does for being found · judge the proof (dated results, links to re-run them) · get from zero to a first site (quickstart)
- **Primary action we want:** visit the GitHub repo (star / clone).
- **Two audiences:** the home page speaks to owners first (founders, organizers, experts and small teams) and to the people who build for them second; `/why` makes the case for decision-makers.

## Tone of voice

Write like a craftsperson showing you around their workshop: warm, concrete,
understated, a little wry. Proof over claims. Active voice. Speak to the reader as "you".
Where a page calls the reader "the owner", say once, before the first table or list that uses it,
that the owner means you; for the maintainer, use his name, not "the owner".

**Hard rules (enforced by the tone test — run after every copy change):**
- **No em dashes (—).** Use a comma, period, or colon.
- **No contractions.** Long form: "cannot", "it is", "you are", "we are".
- **No buzzwords:** supercharge, world-class, leverage, unlock, seamless, robust,
  cutting-edge, empower, holistic, revolutionary, synergy, next-level.
- Genuine quoted customer/human voice is exempt: wrap in `<blockquote>`, `<q>`,
  or add `data-tov-exempt`.

**Do / don't examples**
- Do: "A croft is a small farm, worked and owned by the family that lives on it."
- Don't: "Croftweaver empowers you to unlock seamless websites" (three banned buzzwords, zero facts).

## Honesty rules (not enforced by a test; check them in review)

The wording rule in `POSITIONING.md` says what a headline may promise. These rules keep
the body copy true:

- **Say what each check checks.** The positioning test proves the term is present and
  consistent, not that the positioning is good. A green run proves the listed checks
  passed, nothing more.
- **Figures are per named site and dated.** Tool, value, date and a link to re-run it.
  Re-check every figure against the live source before reuse.
- **Charts say what they show, start their axis at zero and come with the figures behind
  them,** as a table in the same section or as the file the section links to. A chart
  shows the whole series or says which day it shows, and its text alternative gives the
  numbers a reader needs. Nothing enforces this for a new chart. The two on `/proof` have
  their own tests in `tests/a11y.spec.ts` (they read the drawing back against the CSV
  files), and a new chart needs the same.
- **AI panel scores are assessments** by assistants, not evidence that assistants
  recommend the site.
- **"Fifteen test suites" means fifteen spec files**, each with several assertions. A
  count in copy is rendered from the suite itself, never typed.
- **Assistants:** write "install guides for three assistants", developed and used with
  Claude Code, and Codex and Antigravity each tested from start to finish on one site (the
  maintainer's word, 18 October 2026; no written record yet). "Runs in" waits for a dated,
  written test record.
- **Comparisons** are factual, sourced and dated. Never "the only".
- **"GEO"** is explained once per page where it appears (how AI assistants read and
  cite a site).
- **"EEAT"** is explained once per page where it appears (experience, expertise,
  authoritativeness, trustworthiness: what Google's quality raters look for). It is not a score,
  and Google says it is not a ranking factor by itself. Say which signals are built in
  and which a test checks (structured data present and parsing; links inside the site
  written from the root or with the full address; a link relative to the page only
  where it points to a section; not outside links or profiles); never promise an effect
  on rankings.

## EEAT signals (build in from the start)

Google calls these E-E-A-T: Experience, Expertise, Authoritativeness, Trust. It
says E-E-A-T "itself isn't a specific ranking factor" and that "trust is most
important" ([Google](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)). Ship these, not just claims:
- **Experience / Expertise:** named authors with a real bio + `@id`; first-hand
  detail, specifics, dates; cite primary sources inline for claim-heavy copy.
- **Authoritativeness:** real `sameAs` profiles (LinkedIn, GitHub, register
  entry) that resolve; corroborating external mentions; Organization schema.
- **Trust:** legal entity / imprint page; clear contact; privacy page;
  last-updated timestamps on substantive pages; HTTPS; no broken links.
- **Claims:** every figure carries its source, its date and what it counts; a
  study by a company that sells what it measures says so; what the source found
  stays apart from what the business concludes; each figure is in the facts list.

## Page inventory

Planned pages are built in the order of the status table in `README.md`. A planned
title is a draft: at most 46 characters, because the layout appends " | Croftweaver". The
home page is the exception: it passes `title={SITE.name}` to the layout, which then
uses `SITE.titleHome` as the whole title, so that one may be up to 60 characters.

| Page | URL | Purpose | Primary keyword | Target `<title>` (≤60 rendered) | Status |
|---|---|---|---|---|---|
| Home | `/` | the promise and the villain, the proof, the plan, the gate, the loop, a short learning project | website skills for search and AI visibility | Croftweaver: website skills for search and AI visibility | [x] |
| Checks | `/checks` | the test gate in detail, suite by suite | website test gate | The test gate in every Croftweaver site | [x] |
| Skills | `/skills` | catalogue by lifecycle: Build, Verify, Launch, Grow | website skills | Website skills catalogue | [x] |
| Start | `/start` | zero to a first site | quickstart | Quickstart: your first site | [x] |
| Proof | `/proof` | one site built with it, measured; re-runnable where possible | built with Croftweaver | Built with Croftweaver: one site, measured | [x] |
| More proof | `/more-proof` | PageSpeed and technical SEO for three sites; the AI panel's SEO, GEO and E-E-A-T scores; what none of it shows | more proof | More proof: speed, trust and technical SEO | [x] |
| Why | `/why` | the case for decision-makers, with the deck as PDF | search and AI visibility | Why build for search and AI visibility | [x] page and the deck as PDF (`npm run deck`) |
| Compare | `/compare` | a guide by what you are building, then AI website builder or AI coding assistant, then Claude Code on its own or with Croftweaver, then what Croftweaver does first (positioning and proof), then honest alternatives, "choose X when" | alternatives | Which website tool fits? The alternatives | [x] |
| Build a website with Claude Code | `/claude-code-website` | how to build a website with Claude Code, told through the two published tests (26 and 31 October 2026): the brief, the prompts, the checks each run did and did not do, four free tools to measure a site, both result tables with their notes (moved from `/compare`, which keeps a summary under `#one-comparison` and `#one-change`), whether Claude Code is a website builder, when it is enough on its own, and what the tests do not show; plan and sources in the private hub's `claude-code-page/` | build a website with Claude Code | Build a website with Claude Code: two tests | [x] |
| Roadmap | `/roadmap` | what is missing, planned, deliberately out | roadmap | Roadmap: what is missing, what comes next | [x] |
| From WordPress | `/from-wordpress` | for WordPress content sites: who it fits, the end of PHP 8.2 fixes on 31 December 2026 (how to check, try a newer PHP first; sourced, dated), why owners leave (sourced, dated), what changes and what stays the owner's job, the move around `wordpress-inspector`, other ways out, FAQ; says first that there is no import | wordpress to astro | WordPress to Astro, with your AI assistant | [x] |
| SEO checklist for AI-built websites | `/ai-website-seo-checklist` | a checklist of eight checks for a site an AI assistant built: the Croftweaver suite behind each, what happened when each was broken (22 October 2026, starter 0.32), what a pass does not prove; two dated reports of what Google staff said; Lovable and Bolt named in one passage, neutrally; promises no ranking | SEO checklist for AI-built websites | SEO checklist for AI-built websites | [x] |
| What it runs on | `/what-it-runs-on` | the technology behind a Croftweaver site, in plain words: the three places (your computer, GitHub, Cloudflare), Astro (what builds the pages) and your assistant (what does the work); what each part costs, with dated limits; where Keystatic and Plausible fit; what the checks enforce and what they do not; what you can swap; where a Shopify shop fits; promises no ranking and claims no endorsement by a vendor | what it runs on (and "tech stack" in the body) | What it runs on: Astro, Cloudflare, GitHub | [x] |
| Positioning | `/positioning` | how Croftweaver works out what a site says before any copy, and how a test keeps each page on it | positioning | Positioning first: what your site says | [x] spec below |
| Partner assets | `/partner-assets` | the partner kit (badge, logo, icon) to download, the code for a footer, the rules for using it, and the request to credit Croftweaver (never a condition) | partner assets | Partner assets: badge, logo and icon | [x] |
| About | `/about` | a note from the maintainer in his own words (owner-approved 2026-10-14), who he is, how to reach him; figures read from `src/data/proof.ts` | maintainer | About Croftweaver and its maintainer | [x] |
| Security | `/security` | how to build a secure website, and what a static website changes for security: first a direct answer (five steps from the checklist, and where an attacker can try to get in), then what runs on a visit, what Cloudflare handles, what stays with the owner, a checklist, four checks a reader can run and croftweaver.com's own result; every fact a dated claim in `src/data/security.ts` (plan and sources: the private hub's `security-page/`) | secure website | How to build a secure website | [x] |
| Privacy | `/privacy` | GDPR | — | Privacy Policy | [x] |
| Imprint | `/imprint` | § 5 DDG legal disclosure | — | Imprint | [x] |
| 404 | (not a route in `PAGES`) | not found | — | — | [ ] |

### Page `/positioning` (spec, 2026-10-04; built the same day)

**Why this page (as things stood before it was built).** Tested positioning is what
the comparable kits do not have (`POSITIONING.md`, alternatives). `/checks` explained
the positioning check; no page explained how the positioning is worked out before any
copy, and no page credited the two methods the skills build on. The page is about how Croftweaver does it. It is not a summary
of anyone's book.

**Reader.** The owner who is about to be asked for "competitive alternatives" and has
never worked through positioning; and the decision-maker who wonders why the build
starts with questions and not with a design.

**Term and metadata (as built on 2026-10-04).**

- Positioning term: `positioning`. Not "website positioning": a search on 2026-10-04
  showed that phrase means search ranking, so it would file the page under the wrong
  topic.
- Title: "Positioning first: what your site says" (38 characters, 52 rendered).
- H1 on the page: "Decide what your site says. Then build it." The owner has not
  chosen yet; the other candidates are "Say what you offer before you write a word."
  and "Know what your site says first."
- Description: 155 characters, carrying the term (`AGENTS.md` wants 140 to 160; the
  test allows 120 to 160).

**Sections, in this order.**

| # | Section | What it must contain | Source |
|---|---|---|---|
| 1 | Hero | H1, one paragraph with the term, buttons to the quickstart and GitHub | this spec |
| 2 | What positioning is | one paragraph in our own words: what you offer, for whom, what they would use instead, and the category that makes the value obvious; why it comes before keywords and copy | toolkit skill `website-positioning` |
| 3 | The five questions | the five parts by name, each with one line and the question the assistant asks; the sentence "The method is April Dunford's, from her book Obviously Awesome." | same skill |
| 4 | What you get | `POSITIONING.md` in your repo: the five parts, a one-paragraph statement, a 50-word description, one term per page. Worked example: this site's own file, linked, and this site's page-and-term table | this repo's `POSITIONING.md`, `tests/positioning.spec.ts` |
| 5 | How the test keeps it true | what the positioning suite checks (term in the title, the description, and the H1 or the paragraph under it; on the home page also the category in the body), one failure message, when it runs | `tests/positioning.spec.ts`, `/checks` |
| 6 | Limits | the test proves the term is present and consistent, not that the positioning is good; it is no keyword-density check; the judgment stays with the owner; the optional skill `website-positioning-check` gives a look from outside | honesty rules above |
| 7 | Then make it believable: trust signals (EEAT) | what EEAT stands for, said once; that it is the framework Google's quality raters use, not a score and not a ranking factor by itself; the signals the skills build in (structured data for the organisation with profiles that resolve, a named author with a bio where there is one, sources cited, draft imprint and privacy pages for the owner to have reviewed, a contact page, links that resolve); which of these a test checks (structured data is present and parses; links inside the site resolve when they are written from the site root or with the full address; a link written relative to a page is checked only where it points to a section, by the anchors suite) and which a test does not check: other links written relative to a page, and whether a profile or another outside link still works. An outside link that appears as a link on a page is looked at by the link audit; a profile that appears only in the structured data is checked by hand. The facts themselves come from the owner. Short: the content guide owns this layer, not positioning | toolkit skill `website-content-guide`; "EEAT signals" above; Google Search Central, "Creating helpful, reliable, people-first content" (read 2026-10-04) |
| 8 | The story layer (optional) | `website-story`: the home page told as the visitor's story, in seven sections; optional, offered once after positioning; this site uses it for its home page (`STORY.md`). "Inspired by Donald Miller's StoryBrand framework, in Croftweaver's own words." | toolkit skill `website-story` |
| 9 | Sources | the books, with links (below), and the no-endorsement sentence | owner, 2026-10-04 |
| 10 | Next step | quickstart, GitHub | page template |

**Sources section: links.** Plain links, no affiliate tag, no country detection, no
cover images (no third-party request, no copyright question). For each book: the
author's own page first, then Amazon.com and Amazon.de. The German pages later link the
German edition where one exists. Checked on 2026-10-04: all nine links answer the
request the link audit sends with 200, and each page title names the right book. They
are checked again when the page is built.

Open, for the owner: the launch gate in `README.md` wants the external link audit to
report no warning. Today it would report none for these links, but a shop can refuse
automated requests on another day, and the audit then lists the link as unverified.
Either a dated check by hand counts for a link a shop refuses to answer, or the page
links the authors' own pages only.

| Book | Role on the page | Author's page | Amazon (as supplied by the owner, 2026-10-04) |
|---|---|---|---|
| April Dunford, *Obviously Awesome* | the method the positioning skill uses | aprildunford.com/books | amazon.com/dp/B0GLHYWFT9 · amazon.de/dp/B0GLHYWFT9 |
| April Dunford, *Sales Pitch* | further reading; Croftweaver does not use it, and the page says so | aprildunford.com/books | amazon.com/dp/B0CHY6BNDN · amazon.de/dp/B0CHY6BNDN |
| Donald Miller, *Building a StoryBrand 2.0* | the idea behind the optional story skill | storybrand.com/building-a-storybrand-book-new/ | amazon.com/dp/B0CWTNCZCH · amazon.de/dp/B0CWTNCZCH; German edition for the German page: amazon.de/dp/3800676621 |

No-endorsement sentence, on the page and next to the credit on `/skills`: "Croftweaver is
not affiliated with April Dunford or Donald Miller, and neither endorses it. StoryBrand
is a trademark of its owner."

**What the page must not do.**

- Retell a book. Our own words throughout; no quoted passages, no diagrams, no
  framework graphics. The five parts are named, as the skill names them.
- Use an author's name or "StoryBrand" in the address, the title or the H1.
- Claim what the test cannot prove (honesty rules).
- Promise a better "EEAT score" or a ranking effect. There is no such score.
- Add a header link. (The rule was written when the header had no phone menu. It has one since 2026-10-12, so a new header link is now the owner's call, not a question of room.)

**Where it is linked from.** `/skills` (the `website-positioning` entry and the
credits), `/checks` (the positioning suite), the home page (the note on the positioning
test, in the section on what is built in and checked). The same pull request adds the credit for both methods to `/skills`, which named
neither before.

**Scenarios it has to pass.**

| Given | When | Then |
|---|---|---|
| a visitor who has never heard of positioning | they read the first screen | they can say what Croftweaver asks before it writes copy, and why |
| the page is built | the test suite runs | the positioning suite finds "positioning" in the title, the description and the H1 or the paragraph under it |
| someone changes a page's term in the test map | the site is rebuilt | the page-and-term table on `/positioning` shows the new term, with no edit to the page; a map the build cannot read fails the build |
| a reader wants the book | they reach the sources section | they find the author's page and plain Amazon.com and Amazon.de links, with no tag in the address |
| a reader who knows StoryBrand | they read the story section and the sources | the story section says "inspired by" and that the skill is optional; the sources section says neither author endorses Croftweaver |
| a reader who has heard of EEAT | they read the trust section | it says what the letters stand for, that it is no score, which signals the skills build in, which of them a test checks, and that outside links and profiles are not among them |
| a reader looks at `/skills` | they read the credits | April Dunford and Donald Miller are named beside the existing credit |
| a phone 360 pixels wide | the page loads | the header is the site's own, with no link added for this page, and nothing scrolls sideways |

How the page-and-term table gets its rows: the build reads `tests/positioning.spec.ts`
as text and takes the map from it. It never imports the file, because importing it would
run the test registration outside the test runner. Both forms of an entry (one term, or
separate rules per surface) are handled; anything else fails the build, as `/checks`
does for its suite list.

How the two scenarios without a test are checked, when the page is built:

- First screen: the owner reads it and answers two questions without scrolling: what
  does Croftweaver ask before it writes copy, and why does that come first?
- Phone: the page is opened 360 pixels wide in a browser; the document is no wider than
  the window, and the header shows the same links as on `main`. Apart from the header's
  own phone tests in `tests/navigation.spec.ts`, the test suite runs at desktop width,
  so this is a check by hand, recorded in the pull request.

The per-page contract applies as for every page: route in `PAGES`, line in
`public/llms.txt`, own share card, entry in the positioning map and in the spine table
of `POSITIONING.md`, reachable by links from `/`.

## Per-page-type copy template

**Product page** (`/checks`, `/skills`, `/start`, `/why`, `/compare`, `/roadmap`):
- **Section order:** hero → what this is, in one paragraph → the substance (list or table) → limits (what it does not do or prove) → next step.
- **Hero:** H1 states the reader benefit in active voice; the paragraph under the H1 carries the page's positioning term; primary CTA.
- **Body sections:** concrete and checkable: what it does, how to see it for yourself, where it stops.
- **Proof block:** figures only with named site, tool, date and link; quotes verbatim with attribution.
- **CTA:** "Get Croftweaver on GitHub", repeated once at the end; secondary: "Quickstart".

**Proof entry** (one per site on `/proof`):
- Site name and address, owner, when it was built and with which toolkit release.
- Figures: tool, value, date, link to re-run or the published export.
- One or two sentences on what was done, written fresh for this site.
- Approved by the site's owner (date).

## New-page checklist

- [ ] Positioning term threaded (positioning.spec.ts) + ToV applied; tone + positioning tests green
- [ ] One `<h1>`; headings nest without skips
- [ ] Rendered `<title>` at most 60 characters (the test enforces the maximum; 50–60 is the editorial target where the page title allows it), `<meta description>` 140–160 (the test allows 120–160; see website-seo-geo)
- [ ] og/twitter inherit title/description; canonical set
- [ ] Required JSON-LD present (WebPage + page-specific)
- [ ] Images: WebP, sized to display, descriptive alt, lazy below the fold
- [ ] Any linked PDF in `public/` has a descriptive doc-title set via
      `scripts/set_pdf_title.py` — not the authoring placeholder (see website-seo-geo)
- [ ] In sitemap; internal links clean (no `.html`)
- [ ] Added to `FOOTER` in `src/config.ts` (a test fails an indexable page that is missing there)
- [ ] EEAT: author/date where relevant; sources cited; each figure has its source, date and what it counts

### How a page joins the navigation

The footer lists every page once (`FOOTER` in `src/config.ts`). A page's own pull request adds its entry there, and a test fails an indexable page that is missing. The header (`NAV`) is a curated subset: an item is a link, or a group of links that opens under its name. A group needs two pages, so while only one page of a set is on `main` it stays a plain link under its own label, and the navigation work's pull request that adds the second page's place turns the link into the group. Header places belong to the navigation work, not to a page's pull request; a page that should have one says so in its pull request. Nothing fails when a header place is missing, so the status table of the navigation work is what keeps track.
