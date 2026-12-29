// The skills in the toolkit, by the stage of a site's life they serve (the same four
// stages as the diagram on the home page). One line each, in plain words, taken from
// the skill's own description in the toolkit (skills/<name>/SKILL.md).
// This list describes ONE toolkit release, plus any skills added since. When the toolkit
// ships a new release, update RELEASE (with the number of skills it had), the list, RECENT
// and AS_OF together, empty ADDED_SINCE, and change the release line in public/llms.txt
// (tests/llms-coverage.spec.ts fails until it matches), and open the footer's release-notes link once:
// the tests build it from RELEASE and SITE.repo, so they cannot see a wrong tag name. The site cannot check the toolkit at
// build time, but the build stops when the list, the release's skill count and ADDED_SINCE do not add up.
export const RELEASE = { version: '0.43', iso: '2026-12-29', label: '29 December 2026', skills: 40 } as const;
// The skills on the toolkit's main branch that the release above does not have, and the day
// the list was last checked against the toolkit. The page says both (tests/a11y.spec.ts).
export const ADDED_SINCE: readonly string[] = [];
export const AS_OF = { iso: '2026-12-29', label: '29 December 2026' } as const;

export const STAGES = [
  { id: 'build', title: 'Build', intro: 'From a brief to a finished site.' },
  { id: 'verify', title: 'Verify', intro: 'Tests first, then reviews that read what a test cannot.' },
  { id: 'launch', title: 'Launch', intro: 'Getting the site in front of search engines, and ready for a team.' },
  { id: 'grow', title: 'Grow', intro: 'Reading real data and acting on it.' },
] as const;

type StageId = (typeof STAGES)[number]['id'];

// `more` links a skill to the page that explains it.
export const SKILLS: { name: string; stage: StageId; does: string; optional?: true; more?: string }[] = [
  { name: 'new-website', stage: 'build', does: 'Runs the whole build: an interview of six questions, the project with its tests, then the other skills in order.' },
  { name: 'website-positioning', stage: 'build', does: 'Works out what you offer, for whom and in which market category, before any copy is written.', more: '/positioning' },
  { name: 'customer-research', stage: 'build', does: 'Collects and analyses what customers say, so the positioning rests on their words.' },
  { name: 'website-content-guide', stage: 'build', does: 'Sets the tone of voice and the trust signals that every page follows.' },
  { name: 'website-tagline', stage: 'build', optional: true, does: 'Finds the short line under your logo with you, starting from what your business does for its customers.' },
  { name: 'website-story', stage: 'build', optional: true, does: 'Tells the home page as the story of your visitor, in seven sections.' },
  { name: 'website-new-page', stage: 'build', does: 'Writes a new page, an article or a rewrite as one document first, lists your pages that aim at the same search and decides for each whether to write a new page or extend the old one, has a fresh reviewer read it for your visitor and for search and AI answers, builds it from the sentences you approved, checks the build kept them, then checks that an AI answer can quote the page and that other pages link to it.' },
  { name: 'copywriting', stage: 'build', does: 'Writes and rewrites page copy: headlines, calls to action, whole pages.' },
  { name: 'site-architecture', stage: 'build', does: 'Plans pages, navigation, addresses and internal links.' },
  { name: 'website-design-system', stage: 'build', does: 'Sets the visual standards: responsive images, dark mode, contrast in both themes.' },
  { name: 'website-brand-kit', stage: 'build', optional: true, does: 'For an owner without colours or a logo: writes the requests for the design tool you like, checks what comes back for contrast in light and dark, then puts it into the site.' },
  { name: 'image', stage: 'build', does: 'Creates and optimizes images. Reads the photo style off the main pictures you made, keeps it in your brand file and fills a ready prompt for the next one, so the main pictures of your pages look like a set.' },
  { name: 'website-seo-geo', stage: 'build', does: 'The contract for every page head: title and description limits, share tags, canonical address, structured data, llms.txt.' },
  { name: 'schema-markup', stage: 'build', does: 'Adds and fixes structured data (schema.org JSON-LD).' },
  { name: 'og-images', stage: 'build', does: 'Generates a share card for every page.' },
  { name: 'website-testimonials', stage: 'build', optional: true, does: 'For a site with testimonials: shows them on the page and encodes them as review data, from one source.' },
  { name: 'website-contact-form', stage: 'build', optional: true, does: 'Adds a contact form that needs no server: the visitor\'s own email program opens with the message ready to send, and the site stores nothing.' },
  { name: 'website-motion', stage: 'build', optional: true, does: 'Adds two restrained motion effects, and respects visitors who turn motion off.' },
  { name: 'website-hero-carousel', stage: 'build', optional: true, does: 'Shows a few photos at the top of a page that take turns, one dot per photo, with a Pause button by default.' },
  { name: 'astro-i18n-setup', stage: 'build', optional: true, does: 'Makes the site multilingual: routing, language tags, a language switcher, tests per language.' },
  { name: 'keystatic-setup', stage: 'build', optional: true, does: 'Adds an editor (Keystatic) for people who do not edit files: on your own computer or, if you ask, in the browser on your live site.' },
  { name: 'website-permissions', stage: 'build', does: 'Cuts permission prompts in the routine build loop and keeps destructive actions gated.' },

  { name: 'website-qa', stage: 'verify', does: 'The gate before launch: run the tests, fix until green, then run the speed test itself.' },
  { name: 'website-launch-check', stage: 'verify', does: 'Says whether the site is ready to launch: runs its tests, then checks what they cannot, such as the legal pages, what only the live site shows and the Cloudflare settings you read in its dashboard, and writes a dated report with a verdict. For a site that replaces an older one, it also lists where every old address should point.' },
  { name: 'website-review', stage: 'verify', does: 'A review in two passes: bugs first, then consistency across files.' },
  { name: 'double-knuth', stage: 'verify', does: 'The same two-pass review for any repository or set of files.' },
  { name: 'independent-review', stage: 'verify', does: 'Sends a plan or a change to independent AI models for a second opinion.' },
  { name: 'website-positioning-check', stage: 'verify', optional: true, does: 'A quick look from outside: can a visitor tell what is on offer, for whom, and why to believe it?' },
  { name: 'seo-audit', stage: 'verify', does: 'Audits a site for technical and on-page SEO problems.' },
  { name: 'internal-link-audit', stage: 'verify', does: 'Finds pages that are orphaned, thinly linked or buried, and suggests where to link. For one new page it checks that two pages link to it, one of them inside the text of a page, that it links back to its section, and that it is at most three clicks from the home page.' },
  { name: 'outgoing-link-audit', stage: 'verify', does: 'Checks every link to another site: alive, redirected, rebranded or dead.' },
  { name: 'facts-check', stage: 'verify', does: 'Compares the figures on every page of a live site with the facts you approved, and lists the pages that have lost the term their audience gives them.' },
  { name: 'website-scorecard', stage: 'verify', optional: true, does: 'Publishes what the site\'s own tests checked as a dated section on one page. A run with a failing test writes nothing.' },

  { name: 'search-console-setup', stage: 'launch', does: 'Registers the live site with Google Search Console and Bing, submits the sitemap, turns on IndexNow.' },
  { name: 'business-listings-setup', stage: 'launch', optional: true, does: 'For a business with listings: claims Google Business Profile, Bing Places and directory entries, and checks that the profile links resolve.' },
  { name: 'wordpress-inspector', stage: 'launch', optional: true, does: 'For a move from WordPress: counts the old site\'s posts, pages and addresses before the move, writes the redirect lines from your decisions, then names each old address that is missing on the new site, sent to its home page or not where you decided. It only reads the old site and changes nothing there.' },
  { name: 'website-team-setup', stage: 'launch', optional: true, does: 'Readies the repository for several people and assistants: collaborators, a rule that changes arrive as pull requests, automatic checks, previews.' },

  { name: 'search-console-insights', stage: 'grow', does: 'Reads your Search Console data: where you rank, what sits just below the first page, which pages are seen but not clicked. Also runs the optional weekly AI check.' },
  { name: 'ai-seo', stage: 'grow', does: 'Improves pages so that AI assistants can read and cite them.' },
  { name: 'seo-reposition', stage: 'grow', does: 'Repositions a live site whose category wording is not ranking.' },
];

const names = SKILLS.map((s) => s.name);
if (new Set(names).size !== names.length) throw new Error('src/data/skills.ts lists a skill twice.');
for (const n of ADDED_SINCE) if (!names.includes(n)) throw new Error(`src/data/skills.ts: ADDED_SINCE names ${n}, which is not in SKILLS.`);
if (new Set(ADDED_SINCE).size !== ADDED_SINCE.length) throw new Error('src/data/skills.ts: ADDED_SINCE lists a skill twice.');
if (SKILLS.length !== RELEASE.skills + ADDED_SINCE.length) {
  throw new Error(`src/data/skills.ts: SKILLS has ${SKILLS.length} skills, but release ${RELEASE.version} had ${RELEASE.skills} and ADDED_SINCE names ${ADDED_SINCE.length}. Update RELEASE, the list and ADDED_SINCE together.`);
}

export const SKILL_COUNT = SKILLS.length;

// What the three most recent releases added (from the toolkit's release notes).
export const RECENT = [
  { version: '0.43', label: '29 December 2026', text: 'Someone who does not use an assistant can now add posts, events or team members in the browser, on your live site, with the Keystatic editor. Most sites do not need this: you tell your assistant what to change. It is off until you ask. It covers content that repeats, not single pages such as the home page. It runs on Cloudflare Workers, and each editor needs a GitHub account that may change your whole site. If your site publishes in one step, a saved change is live about a minute later, without waiting for the tests. If it has a preview, an edit goes to the preview and you publish it, once your assistant has set two rules on GitHub that guard the live version. With your main version protected, a save waits until someone accepts it on GitHub. Croftweaver\'s own checks now pass with it. We tried it on one test site with the owner\'s login, not yet with a colleague\'s. The listing for Claude\'s plugin directory now says in plainer words what Croftweaver is.' },
  { version: '0.42', label: '23 December 2026', text: 'Six security flaws, two high and four moderate, in a tool that new sites install are fixed, so a new site installs with zero security warnings again. The tool only runs if a site turns on SVG optimizing, which new sites do not. A new site starts on Astro 7.5.3 and newer versions of Playwright, which runs its tests, and of Cloudflare\'s upload tool. The skill that adds the Keystatic editor gave steps for editing in the browser that worked in one test. They were for sites published in one step on Cloudflare Workers, and in 0.42 they broke Croftweaver\'s own checks. Release 0.43 fixes that. The update check now names your share-picture script when Croftweaver has changed it, publishing says so when GitHub drops the connection after your checks have passed, and the listing for Claude\'s plugin directory now only explains Croftweaver and links to the install steps.' },
  { version: '0.41', label: '17 December 2026', text: 'A new site starts on Astro 7.5 and the latest Cloudflare upload tool, and publishing stays quiet: the tool now suggests installing a second tool on every upload, and Croftweaver keeps that out of your assistant\'s way. Four medium-severity flaws in tools your site uses while it is built are fixed, so a new site installs with zero security warnings, and the starter asks for Node\'s December security releases, so your computer warns you when its Node is older. Headings that fade in no longer hide the heading a link lands on. A long title on a share picture shrinks until its lines stay clear of the web address at the bottom. Behind the scenes: a link checker that reads lists and paragraphs the way browsers do, a page check that finds an FAQ under German headings, and an icon test that checks the sizes your PNG icons claim.' },
] as const;
