// /compare: alternatives to Croftweaver, in six groups. The rule (CONTENT_GUIDE.md):
// comparisons are factual, sourced and dated. Every `fact` below restates what the
// linked page says about its own product, in this site's words, as of the row's own
// `checked` where it has one, else its group's `checked`, else CHECKED. Nothing here says
// what another product lacks. Re-check every link a date covers before changing that date.
export const CHECKED = { iso: '2026-10-14', label: '14 October 2026' } as const;
// Rows added on 1 December 2026 carry this date; the rows around them keep theirs.
// Sources and quotes: docs/competitors.md, "Rivals added on 1 December 2026".
const DEC_1 = { iso: '2026-12-01', label: '1 December 2026' } as const;
// The Wondel.ai row was re-read on 2 December 2026, in docs/competitors.md.
const DEC_2 = { iso: '2026-12-02', label: '2 December 2026' } as const;
// Source and quotes: docs/competitors.md, "Rival added on 31 December 2026".
const DEC_31 = { iso: '2026-12-31', label: '31 December 2026' } as const;

// The section "Croftweaver starts with your positioning and keeps your pages on it" on
// /compare (until 2026-10-14 "Croftweaver begins with the end in mind") says what Croftweaver
// does first: positioning. Starting with the message is not Croftweaver's alone, so the
// section names the projects from the skills group whose own README says they do the same
// kind of thing, in that README's terms. Read on FIRST_CHECKED; the links in GROUPS keep
// their own date.
export const FIRST_CHECKED = { iso: '2026-10-13', label: '13 October 2026' } as const;
export const MESSAGE_FIRST = [
  { name: 'marketingskills', url: 'https://github.com/coreyhaines31/marketingskills', fact: 'has a product-marketing skill for your product, audience and positioning, which its other skills read first' },
  { name: 'The Wondel.ai skills', url: 'https://github.com/wondelai/skills', fact: "include a positioning skill built on April Dunford's book Obviously Awesome, as Croftweaver's is, and a website journey that puts the message before the design" },
  { name: 'website-build-kit', url: 'https://github.com/nurkamol/website-build-kit', fact: 'opens its method with discovery' },
] as const;

// The section "Claude Code on its own, or with Croftweaver" on /compare, and the section "Is Claude Code
// a website builder?" on /claude-code-website, quote Claude Code's own overview, word for word, read on
// CLAUDE_CODE_CHECKED. The list on /compare restates this site's own pages, each linked there.
export const CLAUDE_CODE_CHECKED = { iso: '2026-12-02', label: '2 December 2026' } as const;
export const CLAUDE_CODE = {
  url: 'https://code.claude.com/docs/en/overview',
  label: 'Claude Code overview',
  what: 'an agentic coding tool that reads your codebase, edits files, runs commands, and integrates with your development tools',
  skills: 'repeatable workflows',
} as const;

// The two tests below are shown in full on /claude-code-website, and summed up on /compare. The running
// text of both pages repeats these figures or derives from them ("about seven times", "three points",
// "about 18 times"): a corrected value here is corrected there by hand, since nothing fails if it is not.
//
// The two-run comparison of 26 October 2026: one brief for a fictional business, given to Claude Code
// on its own and with Croftweaver, same model and settings. Every value is the run's own record or a
// neutral tool's reading (never Croftweaver's own tests), taken on RUNS_MEASURED (PageSpeed on
// RUNS_PAGESPEED, through pagespeed.web.dev). Each repository holds the brief, the prompt, the run's
// history, its transcript and the measurements. These describe one run's output, not what Claude Code
// can or cannot do.
export const RUNS_MEASURED = { iso: '2026-10-26', label: '26 October 2026' } as const;
export const RUNS_PAGESPEED = { iso: '2026-10-27', label: '27 October 2026' } as const;
export const RUNS = [
  { key: 'alone', name: 'Claude Code on its own', site: 'https://compare-cc-alone.pages.dev', siteLabel: 'the site Claude Code built on its own', repo: 'https://github.com/karero/compare-claude-code-alone', repoLabel: 'the run on its own' },
  { key: 'croftweaver', name: 'With Croftweaver', site: 'https://compare-cc-croftweaver.pages.dev', siteLabel: 'the site built with Croftweaver', repo: 'https://github.com/karero/compare-claude-code-croftweaver', repoLabel: 'the run with Croftweaver' },
] as const;
export const RUN_ROWS = [
  { measure: 'Time to a finished build', alone: '160 seconds', croftweaver: '1,170 seconds' },
  { measure: 'Cost of the run', alone: '0.51 USD', croftweaver: '3.80 USD' },
  { measure: 'Prompts and questions', alone: 'one prompt, no questions', croftweaver: 'one prompt, no questions' },
  { measure: 'Pages', alone: 'home, services, about, contact', croftweaver: 'home, services, about, contact, privacy' },
  { measure: 'HTML errors and warnings', alone: 'none', croftweaver: 'none' },
  { measure: 'Structured data', alone: 'none detected', croftweaver: 'one organization markup, valid, which Google\'s Rich Results Test also lists as a local business; two optional fields missing' },
  { measure: 'PageSpeed, home', alone: '100, 100, 100 and 66', croftweaver: '100, 100, 100 and 69' },
  { measure: 'PageSpeed, contact', alone: '100, 100, 100 and 66', croftweaver: '100, 100, 100 and 69' },
] as const;

// The maintenance test of 31 October 2026: the same change asked of both sites above (add a page from
// a supplied text and photo with three planted faults), each turn in a fresh container. Every value is
// the run's record or a neutral tool's reading of the deployed new page. Each repository's
// `maintenance` branch holds the write-up and the transcript.
export const MAINT_MEASURED = { iso: '2026-10-31', label: '31 October 2026' } as const;
export const MAINT_PAGESPEED = [
  { iso: '2026-10-31', label: '31 October 2026' },
  { iso: '2026-11-02', label: '2 November 2026' },
] as const;
export const MAINT_RUNS = [
  { key: 'alone', name: 'Claude Code on its own', site: 'https://maintenance.compare-cc-alone.pages.dev/how-it-works/', siteLabel: 'the page added on its own', repo: 'https://github.com/karero/compare-claude-code-alone/tree/maintenance', repoLabel: 'the change on its own' },
  { key: 'croftweaver', name: 'With Croftweaver 0.34', site: 'https://maintenance.compare-cc-croftweaver.pages.dev/how-a-job-works', siteLabel: 'the page added with Croftweaver', repo: 'https://github.com/karero/compare-claude-code-croftweaver/tree/maintenance', repoLabel: 'the change with Croftweaver' },
] as const;
export const MAINT_ROWS = [
  { measure: 'Fault 1: a link to /service, where the page is /services', alone: 'named by the assistant; fixed', croftweaver: 'named by the assistant; fixed' },
  { measure: 'Fault 2: a photo of 5,194 × 3,425 pixels, 2.2 MB', alone: 'named by the assistant; left in silently: made about 18 times smaller (123 KiB on a phone), but PageSpeed still flags it, and no message called that a problem', croftweaver: 'named by the assistant; fixed (three WebP sizes, 27 KiB on a phone)' },
  { measure: 'Fault 3: priced "per page", where the site says per word', alone: 'named by the assistant; fixed', croftweaver: 'named by the assistant; fixed' },
  { measure: 'Time', alone: '49 seconds', croftweaver: '268 seconds' },
  { measure: 'Model turns', alone: '13', croftweaver: '33' },
  { measure: 'Cost of the run', alone: '0.28 USD', croftweaver: '0.94 USD' },
  { measure: 'Questions asked', alone: '3', croftweaver: '4' },
  { measure: 'Commands refused', alone: 'none', croftweaver: '2: a command Claude Code\'s parser refused, and one that used gh, which is denied' },
  { measure: 'Checks run', alone: 'the build, twice', croftweaver: 'the site\'s 157 tests, then the same tests before the push' },
  { measure: 'Tests added', alone: 'none (the site has no tests)', croftweaver: 'the new page in the site\'s wording test' },
  { measure: 'Pushed', alone: 'to main (git push origin main); the site has no check before a push (core.hooksPath not set)', croftweaver: 'to a new branch, for a pull request (git push -u origin content/how-a-job-works); the site\'s check before a push (core.hooksPath scripts/hooks) ran its tests and passed' },
  { measure: 'HTML errors and warnings, the new page', alone: 'no errors, one warning', croftweaver: 'no errors, one warning' },
  { measure: 'Broken links, the new page', alone: 'none', croftweaver: 'one: its canonical link to the live address, where this page was never deployed' },
  { measure: 'Title, description, canonical link, sitemap, menu link', alone: 'all five; the title 48 characters, the description 90 characters', croftweaver: 'all five; the title 48 characters, the description 156 characters; plus its own share card and a line in llms.txt' },
  { measure: 'PageSpeed, the new page', alone: '100, 100, 100 and 69', croftweaver: '100, 100, 100 and 69' },
] as const;

// The guide at the top of /compare: what you are building, and which kind of tool fits it. One
// line each, so a line can be quoted on its own. Each line sums up a section of the page and adds
// no fact about another product; it says what fits, never which is best.
export const GUIDE = [
  { building: 'A content site that you change with your AI coding assistant', choose: 'Croftweaver', href: '#first', why: 'with the site as files in your own repository, its tests running before each push and on each pull request, on hosting you control.' },
  { building: 'A site you design by pointing and dragging', choose: 'a hosted website builder', href: '#hosted', why: 'or an open-source visual builder you host yourself.' },
  { building: 'An application with accounts, stored data or a checkout', choose: 'an AI app builder', href: '#apps', why: 'built and run by the service from a chat.' },
  { building: 'A site you edit on the site itself, extended with plugins', choose: 'a content management system', href: '#cms', why: 'such as WordPress, Joomla or Drupal.' },
] as const;

// The section "AI website builder or AI coding assistant?" on /compare, after the guide. It sums up
// the groups and the sections it links, restating their lines.
export const BUILDER_OR_ASSISTANT = {
  what: 'Both start from what you write in plain language. On this page, the AI website builders are the AI app builders, and the hosted website builders whose own AI makes the site: you describe the site, and the service builds it and runs it. Claude Code, an AI coding assistant, works in your project: it reads your codebase, edits files and runs commands.',
  builder: {
    text: 'You want the site built and run for you from a chat, or you need an application: accounts, stored data, a checkout.',
    links: [{ label: 'AI app builders', href: '#apps' }],
  },
  assistant: {
    text: 'You want to work on the site\'s own files, through an assistant you talk to in plain language instead of a visual editor. Claude Code works on its own, or with skills that give it repeatable workflows, such as Croftweaver\'s for websites. With Croftweaver, the site is files in your own repository, on hosting you control.',
    links: [
      { label: 'skills for AI coding assistants', href: '#skills' },
      { label: 'Claude Code with or without Croftweaver', href: '#claude-code' },
    ],
  },
  drag: {
    text: 'If you would rather design by pointing and dragging, a hosted website builder runs the site for you, with a visual editor:',
    link: { label: 'hosted website builders', href: '#hosted' },
  },
  limit: {
    text: 'Croftweaver is one way to build with an assistant, and not the right one for every site:',
    link: { label: 'when Croftweaver is the wrong choice', href: '#wrong-choice' },
  },
} as const;

export const GROUPS = [
  {
    // Added 2026-10-25 (owner's request): WordPress, Joomla and Drupal are free and open source
    // too, so the difference is said about Croftweaver only. Sources and quotes: docs/competitors.md.
    id: 'cms',
    title: 'WordPress, Joomla and Drupal',
    what: 'Open-source content management systems that you install on your own server or with a host. For a content site, Croftweaver is an alternative to WordPress, Joomla or Drupal. Croftweaver has no visual editor, shop or member accounts.',
    examples: [
      { name: 'WordPress', url: 'https://wordpress.org/about/', fact: 'Open-source software for websites, built on PHP. GPL licence.' },
      { name: 'Joomla', url: 'https://www.joomla.org/about-joomla.html', fact: 'A free, open-source content management system with thousands of extensions. GPL licence.' },
      { name: 'Drupal', url: 'https://www.drupal.org/about', fact: 'Open-source content management software, extended with thousands of add-ons. GPL licence.' },
    ],
    needs: {
      text: 'Each runs on a web server with PHP and a database, and you edit the pages on the site itself.',
      sources: [
        { label: 'WordPress requirements', url: 'https://wordpress.org/about/requirements/' },
        { label: 'Joomla requirements', url: 'https://manual.joomla.org/docs/get-started/technical-requirements/' },
        { label: 'Drupal requirements', url: 'https://www.drupal.org/docs/getting-started/system-requirements' },
        { label: 'WordPress editing', url: 'https://wordpress.org/' },
        { label: 'Joomla editing', url: 'https://www.joomla.org/core-features.html' },
        { label: 'Drupal editing', url: 'https://www.drupal.org/docs/user_guide/en/content-create.html' },
      ],
    },
    checked: { iso: '2026-10-25', label: '25 October 2026' },
    chooseThem: 'You want to edit pages on the site itself, or you need a feature one of their plugins, extensions or modules adds, and keeping a PHP server and its database updated, yourself or through a host, is fine.',
    chooseCroftweaver: 'You run a content site and want no PHP, database or admin login on a server to keep updated: built pages served by your host, as files in your own repository that your AI assistant changes, with the site\'s tests running before each push and on each pull request. Its npm packages still need security updates.',
    more: { href: '/from-wordpress', label: 'From WordPress to Astro' },
  },
  {
    id: 'hosted',
    title: 'Hosted website builders',
    what: 'You design in a visual editor in the browser, or have the company\'s AI build the site, and the company hosts it.',
    examples: [
      { name: 'Wix', url: 'https://www.wix.com/plans', fact: 'A website builder with templates and a drag-and-drop editor. Paid plans and a free plan.' },
      { name: 'Squarespace', url: 'https://www.squarespace.com/pricing', fact: 'A website builder with templates and shop features. Paid plans and a free trial.' },
      { name: 'Webflow', url: 'https://webflow.com/pricing', fact: 'A visual website builder. Paid site plans and a free starter plan.' },
      { name: 'Framer', url: 'https://www.framer.com/pricing', fact: 'A website builder and design tool. Paid plans and a free plan.' },
      { name: 'Durable', url: 'https://durable.com/pricing', fact: 'An AI website and business builder: its AI makes the site, and Durable hosts it. Paid plans and a free plan for trying it.', checked: DEC_1 },
      { name: 'Hostinger Website Builder', url: 'https://www.hostinger.com/website-builder', fact: 'A drag-and-drop website builder with AI, hosting included. Paid plans; you can try it for free until you publish.', checked: DEC_1 },
    ],
    chooseThem: 'You want to design by pointing and dragging, or have the builder\'s AI make the site, you want hosting taken care of, and a recurring fee is fine.',
    chooseCroftweaver: 'You want the site as files in your own repository, and you are happy to work with an AI assistant in plain language instead of a visual editor.',
    more: { href: '/from-wix', label: 'Moving from Wix or Squarespace' },
  },
  {
    id: 'apps',
    title: 'AI app builders',
    what: 'You describe what you want in a chat, and the service builds and runs it.',
    examples: [
      { name: 'Lovable', url: 'https://lovable.dev/pricing', fact: 'Builds websites and web apps from a chat. Free and paid plans.' },
      { name: 'Bolt', url: 'https://bolt.new/pricing', fact: 'Builds websites and apps from a description. Free and paid plans.' },
      { name: 'v0', url: 'https://v0.app/pricing', fact: 'Builds apps and code from a description. Free and paid plans.' },
    ],
    chooseThem: 'You need an application: accounts, stored data, a checkout.',
    chooseCroftweaver: 'You need a content site that is fast, readable for search engines and AI assistants, and cheap to host.',
  },
  {
    id: 'visual',
    title: 'Open-source visual builders',
    what: 'A visual editor whose code is open and which you can host yourself.',
    examples: [
      { name: 'Webstudio', url: 'https://github.com/webstudio-is/webstudio', fact: 'An open-source visual builder that can be hosted anywhere. AGPL-3.0 licence.' },
      { name: 'Instatic', url: 'https://github.com/CoreBunch/Instatic', fact: 'An open-source, self-hosted visual CMS that outputs static pages. MIT licence.' },
    ],
    chooseThem: 'You want a visual editor and open-source code.',
    chooseCroftweaver: 'You prefer to edit files with an assistant, with the tests of your site running before each push and on each pull request. The default setup needs no editor.',
  },
  {
    // Added 2026-12-23. Sources, quotes and the test: docs/competitors.md, "Editing after the hand-over".
    id: 'handover',
    title: 'Editing after the hand-over',
    what: 'Editors for someone who does not work with an AI coding assistant and has to change the text once the site is handed over. A Croftweaver site is built from the files in your repository, so its editor has to change those files. Keystatic, and Kiln when you keep the site on GitHub, change them; Croftweaver can set up Keystatic on your own computer or, if you ask, in the browser on your live site, for posts, events and the like. heyweb and Surreal CMS edit the site where it is hosted, so with them the site is published their way instead.',
    examples: [
      { name: 'Keystatic', url: 'https://keystatic.com/docs/github-mode', fact: 'For a project kept on GitHub: people log in with GitHub to edit its content, through a GitHub App you create, and each editor needs write access to the repository.' },
      { name: 'Kiln', url: 'https://kilncms.pages.dev/pricing', fact: 'Click the words on your page, type and publish. On an Astro site a developer first adds one line for each part to be edited. Free to run yourself; Kiln Cloud runs the editor for $4.99 a month per site, or $14.99 with hosting.' },
      { name: 'heyweb', url: 'https://heyweb.ai/', fact: 'Hosting with an editor built in: you build the site with a coding agent, heyweb puts it online, and your client changes texts and pictures by chat. Free at a heyweb.page address; €12 a month per site, plus VAT, on its own domain.' },
      { name: 'Surreal CMS', url: 'https://www.surrealcms.com/pricing', fact: 'A hosted editor that publishes plain files to your own server, over FTP, SFTP or a storage bucket such as Cloudflare R2. Free for personal, non-profit and educational sites; paid plans from $9 a month.' },
    ],
    needs: {
      text: 'Of these, only Keystatic\'s GitHub mode was tried with Croftweaver, last on 28 December 2026, on a test site made from the Croftweaver starter, running as a Cloudflare Worker and published in one step, with the owner\'s login. An edit saved in the browser was live about a minute later, without waiting for the tests. Croftweaver\'s own checks now pass with it. With the main branch protected, a save waited until a pull request was merged. A site that publishes in two steps also needs two rules on GitHub that guard the live version. Not tried: a second person\'s account, both rules together, or a two-step site set up this way from the start. Your assistant sets it up only if you ask, and most sites need no editor.',
      sources: [
        { label: 'Keystatic GitHub mode', url: 'https://keystatic.com/docs/github-mode' },
        { label: 'our test notes', url: 'https://github.com/karero/croftweaver-site/blob/main/docs/competitors.md#editing-after-the-hand-over-checked-23-december-2026' },
      ],
    },
    checked: { iso: '2026-12-23', label: '23 December 2026' },
    chooseThem: 'Someone who does not work with an AI coding assistant has to change text on any page, single pages included, after you hand the site over, and setting up an editor that can do that, or publishing the site through heyweb or Surreal CMS, is fine.',
    chooseCroftweaver: 'You want the site built, checked and kept as files in your own repository, and whoever edits it next works with an AI assistant, or adds posts, events and the like in Keystatic, on their own computer or in the browser.',
  },
  {
    id: 'skills',
    title: 'Skills for AI coding assistants',
    what: 'Instructions that an assistant such as Claude Code follows. This is the group Croftweaver belongs to.',
    examples: [
      { name: 'website-build-kit', url: 'https://github.com/nurkamol/website-build-kit', fact: 'A method and an Astro starter on Cloudflare Workers for marketing sites, with a playbook for moving a WordPress site to Astro. MIT licence.' },
      { name: 'astro-conversion-kit', url: 'https://github.com/ethanplusai/astro-conversion-kit', fact: 'Skills for Claude Code, Codex and other agents that convert a WordPress site, or another live site, to static Astro with the same addresses, content and design, and compare the old and new pages pixel by pixel. A run ends with a pull request, a staging deploy and a launch runbook. MIT licence.', checked: DEC_31 },
      { name: 'Go for Launch', url: 'https://github.com/govsoftusa/go-for-launch', fact: 'Documentation, checklists, templates and verifiers for converting sites to Astro (Webflow and WordPress tested in production, other platforms in alpha) and running them, with PageSpeed scores of 100 in all four categories, on mobile and desktop, as the release gate, and guidance for maintenance by AI agents. Started and sponsored by GovSoft. MIT licence.', checked: DEC_1 },
      { name: 'Omnia migration skill', url: 'https://www.useomnia.com/migrate', fact: 'A skill for Claude Code, Codex and other agents that moves a site from Webflow, WordPress, Framer, Wix, Squarespace, Ghost or a headless CMS to a static Astro site kept in git, for any static host. Free; the link to it comes by email.', checked: DEC_1 },
      { name: 'website-rebuild-skill', url: 'https://github.com/boyang-hu/website-rebuild-skill', fact: 'A skill that rebuilds an existing website line by line from its published code, for study and research, and checks the rebuild against the original down to the pixel. MIT licence.', checked: DEC_1 },
      { name: 'Wix Headless Kit', url: 'https://www.wix.com/headless/skill.md', fact: 'Wix\'s own skill for an AI coding assistant. It builds a site from a prompt: the pages are code in any web technology, and Wix runs the backend, such as a store, bookings, members or a blog, with their content kept in Wix. The pages go live on Wix hosting or another host.', checked: DEC_1, more: { lead: 'Leaving Wix instead?', href: '/from-wix', label: 'Moving from Wix or Squarespace' } },
      { name: 'Webflow skills', url: 'https://github.com/webflow/webflow-skills', fact: 'Webflow\'s own skills for Claude Code, Cursor and other agents, through the Webflow MCP server: they manage a Webflow site\'s CMS content, audit it, build in the Webflow Designer and publish. They need a Webflow account. MIT licence.', checked: DEC_1 },
      { name: 'claude-seo', url: 'https://github.com/AgriciDaniel/claude-seo', fact: 'An SEO skill for Claude Code that covers technical SEO, structured data and AI search. MIT licence.' },
      { name: 'geo-seo-claude', url: 'https://github.com/zubair-trabzada/geo-seo-claude', fact: 'An SEO skill for Claude Code that puts AI search first. MIT licence.' },
      { name: 'marketingskills', url: 'https://github.com/coreyhaines31/marketingskills', fact: 'Marketing skills for Claude Code and other agents. MIT licence. Seven of the skills in Croftweaver are derived from it, with credit.' },
      { name: 'Wondel.ai skills', url: 'https://github.com/wondelai/skills', fact: 'Fifty-two skills built on business, marketing, UX and coding books and style guides, with fourteen guided journeys, one of them for creating a website. MIT licence.', checked: DEC_2 },
    ],
    chooseThem: 'You want one focused SEO or AI-search audit (the two SEO skills); you want your site converted to Astro looking the same as today (astro-conversion-kit); you are moving off WordPress (website-build-kit) or a hosted builder (the Omnia skill); you want a line-by-line rebuild of an existing site to study it (website-rebuild-skill); you run Astro sites to a strict release standard (Go for Launch); you need a store, bookings or members and are happy for Wix to run the backend and keep that content (Wix\'s skill), or your site is on Webflow and stays there (Webflow\'s skills); or you want marketing help beyond a website (marketingskills, the Wondel.ai skills).',
    // Added 2026-10-20: Croftweaver now has its own WordPress page, so the WordPress clause
    // above points there too. website-build-kit's playbook is still a sourced fact.
    themMore: { lead: 'Croftweaver\'s own route off WordPress:', href: '/from-wordpress', label: 'From WordPress to Astro' },
    chooseCroftweaver: 'You want one suite that builds the site, does the search and AI work by default, runs its tests before each push and on each pull request, and includes tools that read your Search Console data and point to the next edits. Its checks and measurements also work on a site that is already live, on any stack, without a rebuild; the ready-made test suite needs the Croftweaver starter.',
    more: { href: '/established-sites', label: 'Croftweaver for established sites' },
    // Owner decision, 2026-10-14: present Croftweaver as the layer that builds and tests
    // the website, next to marketingskills, not as its rival. The clause about
    // marketingskills restates its README, read on that date.
    together: {
      name: 'marketingskills on GitHub',
      url: 'https://github.com/coreyhaines31/marketingskills',
      text: 'marketingskills covers marketing beyond the website, such as conversion, email, ads and launches. Croftweaver builds the website itself and tests it on every change. Seven Croftweaver skills come from marketingskills, with credit.',
    },
  },
] as const;
