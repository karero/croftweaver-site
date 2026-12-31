// /security: where every dated fact on the page comes from. The page (src/pages/security.astro)
// renders each claim below as an item with data-claim="<id>", its source and the date it was read, and
// tests/check_security_page.sh holds the two to each other: each id, and each claim's kind, source and date.
// Rules, as for /compare (CONTENT_GUIDE.md):
// - a claim is a fact about croftweaver.com, about the Croftweaver site template, or about someone else's
//   product, and the page says which. Advice and reasoning are not claims and sit outside the claim's element;
// - `source` is one of three kinds: an https address (kind 'url', with a link text in `label`), a command a reader
//   can run (kind 'command'), or a file in this repository (kind 'file', path from the repository root, and `lines`
//   such as 'L216-L222' for the part that was read);
// - `read` is the day the source was read or the command was run, as ISO 8601; it may be at most one day ahead of
//   the check's UTC date. Each batch of sources has its own date below, so that re-reading one batch re-dates only it;
// - the check loads this file with the TypeScript compiler and compares each claim with the built page. The
//   file is transpiled on its own, so it may use constants and functions but must not import anything.
// A reading says what a source says, not that it still says it: Cloudflare, W3Techs and the news pages change.
// Re-read a source before changing its date.

interface ClaimBase {
  id: string;
  source: string;
  /** More pages that say the same, each with its link text. */
  also?: { label: string; url: string }[];
  /** ISO date the source was read or the command was run. */
  read: string;
  /** For the results table (#own on the page): what was seen, and how it counts. Change these two lines when a check changes. */
  result?: string;
  status?: 'pass' | 'not yet' | 'optional';
}
export type Claim = ClaimBase &
  (
    | { kind: 'url'; label: string; lines?: undefined }
    | { kind: 'command'; label?: undefined; lines?: undefined }
    | { kind: 'file'; label?: undefined; lines?: string }
  );
export type ClaimKind = Claim['kind'];

// Files of this repository are linked at the commit they were read at, so the link shows what was read.
export const REPO_FILE_BASE = 'https://github.com/karero/croftweaver-site/blob/7b18dd7/';
/** 'L216-L222' as 'lines 216 to 222', 'L201' as 'line 201'. */
export function linesLabel(lines: string): string {
  const m = /^L(\d+)(?:-L(\d+))?$/.exec(lines);
  if (!m) throw new Error(`src/data/security.ts: "${lines}" is not a line range such as L12 or L12-L20.`);
  return m[2] ? `lines ${m[1]} to ${m[2]}` : `line ${m[1]}`;
}
/** The link to a file claim: the file at that commit, and the lines that were read. */
export function fileHref(source: string, lines?: string): string {
  return REPO_FILE_BASE + source + (lines ? `#${lines}` : '');
}

// One date per batch of sources.
const READ_NEWS = '2026-10-22'; // W3Techs and the news pages behind php-share and php-systems-news, and CISA's 2025 npm alert (npm-attacks)
const READ_CLOUDFLARE = '2026-10-22'; // Cloudflare's documentation
const READ_WORDPRESS = '2026-10-22'; // WordPress.org's pages
const READ_REPO = '2026-10-22'; // files and commands in croftweaver-site, the template and the toolkit
const READ_GITHUB_API = '2026-10-22'; // the GitHub API, for the main language of the 17 PHP systems' repositories
const READ_LIVE = '2026-10-22'; // commands run against the live site, and the results in #own
const READ_LIVE_WORKERS = '2026-11-19'; // four of them run again after the move to Workers, with the same results
const READ_RFC = '2026-10-22'; // RFC 9116
const READ_RISKS = '2026-10-23'; // the section #risks: Google, Spamhaus, CISA, GitHub, Cloudflare, Astro, Patchstack, Sansec, the news report on SubdoMailing, the GitHub Advisory Database
const READ_AI = '2026-10-23'; // the evergreen judgment in #safer: the PHP Foundation, Wiz, The Record, php.net's news of 23 October
const READ_TEMPLATE_035 = '2026-11-14'; // the template at release 0.35, for template-worker-none
const READ_WORKERS = '2026-11-19'; // after the move to Workers: Cloudflare's Workers pages, and the site's wrangler.jsonc
const READ_HEADERS_FILE = '2026-12-31'; // what the _headers file does not reach: Cloudflare's page on it, and the toolkit's editor skill at 0.43
const READ_CF_LIMITS = '2026-10-23'; // Cloudflare's Pages pricing and routing pages, for the daily allowance in #limits

const PHPF = 'https://thephp.foundation/blog/2026/10/21/todays-php-security-release-and-how-were-strengthening-php-security/';
const KREBS = 'https://krebsonsecurity.com/2026/10/widespread-php-flaw-may-cause-many-site-outages-today/';
const RECORD = 'https://therecord.media/php-script-vulnerabilities-warnings';
const MALWAREBYTES = 'https://www.malwarebytes.com/blog/bugs/2026/10/php2shell-why-websites-are-going-offline-for-emergency-security-updates';
const WP_HARDENING = 'https://developer.wordpress.org/advanced-administration/security/hardening/';
// The table in #short on /security sums up who provides each setting. When a re-read changes who provides one, change that row too.
const TOOLKIT_AT = 'https://github.com/karero/croftweaver/blob/3b8a6c5f';
const TEMPLATE_AT = 'https://github.com/karero/croftweaver/tree/3b8a6c5f/skills/new-website/templates/astro';

// The 17 PHP systems the page names: the name as shown, and the GitHub repository whose main language was read. The page
// lists the names (section #safer) and the command that proves them reads the repositories, both from this one list.
const PHP_SYSTEM_REPOS = [
  { name: 'WordPress', repo: 'WordPress/wordpress-develop' },
  { name: 'Drupal', repo: 'drupal/drupal' },
  { name: 'Joomla', repo: 'joomla/joomla-cms' },
  { name: 'Magento', repo: 'magento/magento2' },
  { name: 'TYPO3', repo: 'TYPO3/typo3' },
  { name: 'PrestaShop', repo: 'PrestaShop/PrestaShop' },
  { name: 'Shopware', repo: 'shopware/shopware' },
  { name: 'MediaWiki', repo: 'wikimedia/mediawiki' },
  { name: 'Moodle', repo: 'moodle/moodle' },
  { name: 'phpBB', repo: 'phpbb/phpbb' },
  { name: 'Nextcloud', repo: 'nextcloud/server' },
  { name: 'Craft CMS', repo: 'craftcms/cms' },
  { name: 'OpenCart', repo: 'opencart/opencart' },
  { name: 'Roundcube', repo: 'roundcube/roundcubemail' },
  { name: 'phpMyAdmin', repo: 'phpmyadmin/phpmyadmin' },
  { name: 'Laravel', repo: 'laravel/framework' },
  { name: 'Symfony', repo: 'symfony/symfony' },
];
export const PHP_SYSTEMS: string[] = PHP_SYSTEM_REPOS.map((s) => s.name);
const SYSTEMS = PHP_SYSTEM_REPOS.map((s) => s.repo).join(' ');

export const CLAIMS: Claim[] = [
  // ---- PHP as a fact about systems, not news (section #safer) ----
  { id: 'php-share', kind: 'url', source: 'https://w3techs.com/technologies/details/pl-php', label: 'W3Techs', read: READ_NEWS },
  { id: 'php-systems-news', kind: 'url', source: KREBS, label: 'Krebs on Security', also: [{ label: 'Malwarebytes', url: MALWAREBYTES }], read: READ_NEWS },
  { id: 'php-systems-repos', kind: 'command', source: `for r in ${SYSTEMS}; do echo "$r $(curl -s https://api.github.com/repos/$r | grep '"language"')"; done`, read: READ_GITHUB_API },
  // ---- AI-assisted finding of flaws, exploitation attempts and the latest PHP advisory: what the labelled judgment in the evergreen section #safer rests on ----
  { id: 'ai-php-scan', kind: 'url', source: PHPF, label: 'PHP Foundation, 21 October 2026', read: READ_AI },
  { id: 'ai-php-reports', kind: 'url', source: PHPF, label: 'PHP Foundation, 21 October 2026', read: READ_AI },
  { id: 'ai-wiz-found', kind: 'url', source: 'https://www.wiz.io/blog/php2shell-php-rce', label: 'Wiz Research', read: READ_AI },
  { id: 'ai-exploit-tools', kind: 'url', source: RECORD, label: 'The Record', read: READ_AI },
  { id: 'ai-exploit-none-yet', kind: 'url', source: RECORD, label: 'The Record', read: READ_AI },
  { id: 'php-new-advisory', kind: 'url', source: 'https://www.php.net/archive/2026.php#2026-10-23-1', label: 'php.net news, 23 October 2026', read: READ_AI },

  // ---- What runs: the Croftweaver template, croftweaver.com, and WordPress as its own documentation describes it ----
  { id: 'template-no-php', kind: 'command', source: "git clone https://github.com/karero/croftweaver && cd croftweaver && git checkout 3b8a6c5f && find skills/new-website/templates/astro -name '*.php' | wc -l", read: READ_REPO },
  { id: 'site-no-php', kind: 'command', source: "git clone https://github.com/karero/croftweaver-site && cd croftweaver-site && git ls-files | grep -c '\\.php$'", read: READ_REPO },
  { id: 'site-moved-to-workers', kind: 'command', source: "git clone https://github.com/karero/croftweaver-site && cd croftweaver-site && grep -n -B1 'Worker with no code of its own' README.md", read: READ_WORKERS },
  { id: 'site-worker-no-code', kind: 'command', source: "git clone https://github.com/karero/croftweaver-site && cd croftweaver-site && grep -E '\"main\"|custom_domain' wrangler.jsonc", read: READ_WORKERS },
  { id: 'site-one-function', kind: 'file', source: 'functions/_middleware.ts', lines: 'L60-L74', read: READ_REPO },
  { id: 'template-worker-none', kind: 'url', source: 'https://github.com/karero/croftweaver/blob/v0.35/skills/new-website/templates/astro/wrangler.jsonc', label: 'the template at release 0.35', read: READ_TEMPLATE_035 },
  { id: 'template-two-functions', kind: 'url', source: `${TEMPLATE_AT}/functions`, label: 'the template at 3b8a6c5f', read: READ_REPO },
  { id: 'functions-all-requests', kind: 'url', source: 'https://developers.cloudflare.com/pages/functions/routing/', label: 'Cloudflare docs, Pages Functions routing', read: READ_CLOUDFLARE },
  { id: 'function-runs-on-static', kind: 'command', source: 'curl -sI https://main.croftweaver-site.pages.dev/favicon.svg | grep -i x-robots-tag', read: READ_LIVE },
  { id: 'wp-needs-php-db', kind: 'url', source: 'https://wordpress.org/about/requirements/', label: 'WordPress.org, requirements', read: READ_WORDPRESS },
  { id: 'wp-admin-login', kind: 'url', source: WP_HARDENING, label: 'WordPress.org, hardening WordPress', read: READ_WORDPRESS },
  { id: 'wp-updates', kind: 'url', source: WP_HARDENING, label: 'WordPress.org, hardening WordPress', read: READ_WORDPRESS },
  { id: 'wp-page-cache', kind: 'url', source: 'https://developer.wordpress.org/advanced-administration/performance/cache/', label: 'WordPress.org, caching', read: READ_WORDPRESS },
  { id: 'site-content-files', kind: 'command', source: 'git ls-files src/pages', read: READ_REPO },
  { id: 'site-no-login', kind: 'command', source: "git ls-files src/pages functions | grep -ciE 'admin|login'", read: READ_REPO },

  // ---- What Cloudflare handles (each claim is one page of Cloudflare's documentation) ----
  { id: 'cf-certs', kind: 'url', source: 'https://developers.cloudflare.com/ssl/edge-certificates/universal-ssl/', label: 'Cloudflare docs, Universal SSL (updated 14 August 2026)', read: READ_CLOUDFLARE },
  { id: 'cf-ddos', kind: 'url', source: 'https://developers.cloudflare.com/ddos-protection/', label: 'Cloudflare docs, DDoS protection (updated 14 August 2026)', read: READ_CLOUDFLARE },
  { id: 'cf-network', kind: 'url', source: 'https://developers.cloudflare.com/workers/static-assets/', label: 'Cloudflare docs, Workers static assets (updated 12 November 2026)', read: READ_WORKERS },
  { id: 'cf-pages-workers', kind: 'url', source: 'https://developers.cloudflare.com/pages/', label: 'Cloudflare docs, Pages (updated 25 August 2026)', read: READ_CLOUDFLARE },
  { id: 'cf-functions', kind: 'url', source: 'https://developers.cloudflare.com/workers/reference/security-model/', label: 'Cloudflare docs, Workers security model (updated 18 October 2026)', also: [{ label: 'How Workers works (updated 18 September 2026)', url: 'https://developers.cloudflare.com/workers/reference/how-workers-works/' }, { label: 'Pages Functions (updated 21 April 2026)', url: 'https://developers.cloudflare.com/pages/functions/' }], read: READ_CLOUDFLARE },
  { id: 'cf-preview', kind: 'url', source: 'https://developers.cloudflare.com/pages/configuration/preview-deployments/', label: 'Cloudflare docs, preview deployments (updated 12 October 2026)', read: READ_CLOUDFLARE },
  { id: 'cf-rollback', kind: 'url', source: 'https://developers.cloudflare.com/workers/versions-and-deployments/rollbacks/', label: 'Cloudflare docs, Workers rollbacks (updated 18 November 2026)', read: READ_WORKERS },
  { id: 'cf-2fa', kind: 'url', source: 'https://developers.cloudflare.com/fundamentals/user-profiles/2fa/', label: 'Cloudflare docs, two-factor authentication (updated 20 April 2026)', read: READ_CLOUDFLARE },
  { id: 'cf-dnssec', kind: 'url', source: 'https://developers.cloudflare.com/dns/dnssec/', label: 'Cloudflare docs, DNSSEC (updated 24 June 2026)', read: READ_CLOUDFLARE },
  { id: 'cf-caa', kind: 'url', source: 'https://developers.cloudflare.com/ssl/edge-certificates/caa-records/', label: 'Cloudflare docs, CAA records (updated 21 April 2026)', also: [{ label: 'Pages custom domains, known issues (updated 21 April 2026)', url: 'https://developers.cloudflare.com/pages/configuration/custom-domains/' }], read: READ_CLOUDFLARE },
  // ---- Cloudflare's daily allowance for Pages Functions, and what a Worker's static assets cost (an item in #limits) ----
  { id: 'cf-static-free', kind: 'url', source: 'https://developers.cloudflare.com/pages/functions/pricing/', label: 'Cloudflare docs, Pages Functions pricing (updated 8 September 2026)', read: READ_CF_LIMITS },
  { id: 'cf-functions-quota', kind: 'url', source: 'https://developers.cloudflare.com/pages/functions/pricing/', label: 'Cloudflare docs, Pages Functions pricing (updated 8 September 2026)', read: READ_CF_LIMITS },
  { id: 'cf-worker-assets-free', kind: 'url', source: 'https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/', label: 'Cloudflare docs, static assets billing (updated 12 November 2026)', read: READ_WORKERS },
  { id: 'cf-fail-open', kind: 'url', source: 'https://developers.cloudflare.com/pages/functions/routing/', label: 'Cloudflare docs, Pages Functions routing', read: READ_CF_LIMITS },

  // ---- What the template and the toolkit set up, and what the owner switches on ----
  { id: 'template-headers', kind: 'url', source: `${TEMPLATE_AT}/public/_headers`, label: 'the template at 3b8a6c5f', read: READ_REPO },
  { id: 'cf-headers-files-only', kind: 'url', source: 'https://developers.cloudflare.com/workers/static-assets/headers/', label: 'Cloudflare docs, headers for static assets (updated 22 December 2026)', read: READ_HEADERS_FILE },
  { id: 'keystatic-admin-headers', kind: 'url', source: 'https://github.com/karero/croftweaver/blob/v0.43/skills/keystatic-setup/SKILL.md#L115-L116', label: 'the toolkit skill keystatic-setup at release 0.43', read: READ_HEADERS_FILE },
  { id: 'site-headers', kind: 'file', source: 'public/_headers', lines: 'L7-L12', read: READ_REPO },
  { id: 'site-analytics', kind: 'command', source: "curl -s https://croftweaver.com/ | grep -o -E '<script[^>]*src=\"[^\"]*\"'; curl -s https://croftweaver.com/ | grep -c -i -E 'cloudflareinsights|beacon.min.js'; curl -s \"$(curl -s https://croftweaver.com/ | grep -o -E 'https://analytics[^\"]*[.]js')\" | grep -o 'window.plausible.init' | sort -u", read: READ_LIVE },
  { id: 'toolkit-cloudflare-setup', kind: 'url', source: `${TOOLKIT_AT}/skills/new-website/scripts/cloudflare-setup.mjs#L45-L76`, label: 'the toolkit script cloudflare-setup.mjs at 3b8a6c5f', read: READ_REPO },
  { id: 'launch-dependabot', kind: 'url', source: `${TOOLKIT_AT}/skills/new-website/SKILL.md#L758`, label: 'the toolkit launch checklist at 3b8a6c5f', read: READ_REPO },
  { id: 'site-publish', kind: 'file', source: 'AGENTS.md', lines: 'L139-L145', read: READ_REPO },
  { id: 'site-publish-owner', kind: 'file', source: 'AGENTS.md', lines: 'L201', read: READ_REPO },
  { id: 'site-hsts', kind: 'file', source: 'README.md', lines: 'L216-L223', read: READ_REPO },
  { id: 'site-dashboard-switches', kind: 'file', source: 'README.md', lines: 'L216-L223', read: READ_REPO },
  { id: 'site-canonical-url', kind: 'file', source: 'README.md', lines: 'L11-L14', read: READ_REPO },
  { id: 'no-dnssec-caa-securitytxt-in-template', kind: 'url', source: TEMPLATE_AT, label: 'the template at 3b8a6c5f', read: READ_REPO },

  // ---- Facts for the checklist ----
  { id: 'site-audit', kind: 'command', source: 'npm audit', read: READ_REPO },
  { id: 'site-outdated', kind: 'command', source: 'npm outdated', read: READ_REPO },
  { id: 'toolkit-dependabot-ignores', kind: 'url', source: `${TOOLKIT_AT}/.github/dependabot.yml#L3-L17`, label: 'the toolkit Dependabot file at 3b8a6c5f', read: READ_REPO },
  { id: 'site-lockfile', kind: 'command', source: "git log -1 --format='%cI %s' -- package-lock.json", read: READ_REPO },
  { id: 'site-dependabot', kind: 'command', source: 'gh api repos/karero/croftweaver-site --jq .security_and_analysis.dependabot_security_updates.status; gh api -i repos/karero/croftweaver-site/vulnerability-alerts | head -1', read: READ_REPO },
  { id: 'site-dependabot-file', kind: 'url', source: 'https://github.com/karero/croftweaver-site/blob/9b38eda/.github/dependabot.yml#L7-L29', label: 'the Dependabot file of croftweaver-site at 9b38eda', read: READ_REPO },
  { id: 'site-renewal', kind: 'command', source: "whois croftweaver.com | grep -i 'registry expiry'", read: READ_LIVE },
  { id: 'npm-attacks', kind: 'url', source: 'https://www.cisa.gov/news-events/alerts/2025/09/23/widespread-supply-chain-compromise-impacting-npm-ecosystem', label: 'CISA alert, 23 September 2025', read: READ_NEWS },
  { id: 'site-csp-inline', kind: 'command', source: 'curl -sI https://croftweaver.com/ | grep -i content-security-policy', read: READ_LIVE_WORKERS },
  { id: 'rfc-9116', kind: 'url', source: 'https://www.rfc-editor.org/rfc/rfc9116', label: 'RFC 9116', read: READ_RFC },

  // ---- What can still go wrong (section #risks): cut with the section, see the note at the top of src/pages/security.astro ----
  // Four ways in
  { id: 'cisa-dns', kind: 'url', source: 'https://www.cisa.gov/news-events/directives/ed-19-01-mitigate-dns-infrastructure-tampering', label: 'CISA, Emergency Directive 19-01 (22 January 2019)', read: READ_RISKS },
  { id: 'gh-takeover', kind: 'url', source: 'https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages', label: 'GitHub Docs, verifying a custom domain for Pages', read: READ_RISKS },
  { id: 'gh-wildcard', kind: 'url', source: 'https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages', label: 'GitHub Docs, verifying a custom domain for Pages', read: READ_RISKS },
  { id: 'cf-detach', kind: 'url', source: 'https://developers.cloudflare.com/pages/configuration/custom-domains/', label: 'Cloudflare docs, Pages custom domains', read: READ_RISKS },
  { id: 'subdomailing', kind: 'url', source: 'https://thehackernews.com/2024/02/8000-subdomains-of-trusted-brands.html', label: 'The Hacker News, on Guardio Labs research', read: READ_RISKS },
  { id: 'subdomailing-example', kind: 'url', source: 'https://thehackernews.com/2024/02/8000-subdomains-of-trusted-brands.html', label: 'The Hacker News, on Guardio Labs research', read: READ_RISKS },
  { id: 'tj-actions', kind: 'url', source: 'https://www.cisa.gov/news-events/alerts/2025/03/18/supply-chain-compromise-third-party-github-action-cve-2025-30066', label: 'CISA alert, 18 March 2025', read: READ_RISKS },
  { id: 'polyfill', kind: 'url', source: 'https://sansec.io/research/polyfill-supply-chain-attack', label: 'Sansec, 25 June 2024', read: READ_RISKS },
  // What the attacker does with it, and what it costs afterwards
  { id: 'g-hacked-content', kind: 'url', source: 'https://developers.google.com/search/docs/essentials/spam-policies', label: 'Google Search Central, spam policies', read: READ_RISKS },
  { id: 'g-code-injection', kind: 'url', source: 'https://developers.google.com/search/docs/essentials/spam-policies', label: 'Google Search Central, spam policies', read: READ_RISKS },
  { id: 'g-page-injection', kind: 'url', source: 'https://developers.google.com/search/docs/essentials/spam-policies', label: 'Google Search Central, spam policies', read: READ_RISKS },
  { id: 'g-content-injection', kind: 'url', source: 'https://developers.google.com/search/docs/essentials/spam-policies', label: 'Google Search Central, spam policies', read: READ_RISKS },
  { id: 'g-redirects', kind: 'url', source: 'https://developers.google.com/search/docs/essentials/spam-policies', label: 'Google Search Central, spam policies', read: READ_RISKS },
  { id: 'g-before-review', kind: 'url', source: 'https://web.dev/articles/request-a-review', label: 'Google, request a review (web.dev)', read: READ_RISKS },
  { id: 'g-review-weeks', kind: 'url', source: 'https://web.dev/articles/request-a-review', label: 'Google, request a review (web.dev)', read: READ_RISKS },
  { id: 'g-warnings-72h', kind: 'url', source: 'https://web.dev/articles/request-a-review', label: 'Google, request a review (web.dev)', read: READ_RISKS },
  { id: 'g-reinfected', kind: 'url', source: 'https://support.google.com/websearch/answer/190597', label: 'Google Search Help, the hacked-site warning', read: READ_RISKS },
  { id: 'sh-hijacked', kind: 'url', source: 'https://www.spamhaus.org/blocklists/domain-blocklist/', label: 'Spamhaus, Domain Blocklist', read: READ_RISKS },
  { id: 'sh-expire-relist', kind: 'url', source: 'https://www.spamhaus.org/blocklists/domain-blocklist/', label: 'Spamhaus, Domain Blocklist', read: READ_RISKS },
  // How the risk compares with WordPress, and the shared roof
  { id: 'wp-vulns-2025', kind: 'url', source: 'https://patchstack.com/whitepaper/state-of-wordpress-security-in-2026/', label: 'Patchstack, State of WordPress Security in 2026 (a vendor of WordPress protection)', read: READ_RISKS },
  { id: 'wp-high-2025', kind: 'url', source: 'https://patchstack.com/whitepaper/state-of-wordpress-security-in-2026/', label: 'Patchstack, State of WordPress Security in 2026 (a vendor of WordPress protection)', read: READ_RISKS },
  { id: 'astro-advisories', kind: 'command', source: "gh api '/advisories?ecosystem=npm&affects=astro&per_page=100' --paginate --jq '.[] | .published_at[0:4] + \" \" + .severity' | sort | uniq -c", read: READ_RISKS },
  { id: 'astro-critical-range', kind: 'url', source: 'https://github.com/advisories/GHSA-26w7-cxv4-gfx2', label: 'GitHub Advisory Database, GHSA-26w7-cxv4-gfx2', read: READ_RISKS },
  { id: 'astro-cloudflare', kind: 'url', source: 'https://blog.cloudflare.com/astro-joins-cloudflare/', label: 'Cloudflare blog, 16 January 2026', read: READ_RISKS },
  { id: 'astro-staff', kind: 'url', source: 'https://blog.cloudflare.com/astro-joins-cloudflare/', label: 'Cloudflare blog, 16 January 2026', read: READ_RISKS },
  { id: 'astro-portable', kind: 'url', source: 'https://astro.build/blog/joining-cloudflare/', label: 'Astro blog, the Astro Technology Company joins Cloudflare', read: READ_RISKS },
  { id: 'site-one-roof', kind: 'command', source: "whois croftweaver.com | grep -i -E 'registrar:|name server'", read: READ_RISKS },

  // ---- croftweaver.com's own results (#own on the page): update `result`, `status` and `read` from LIVE reads when a check changes ----
  // tests/check_security_page.sh fails while own-security-txt says "not yet" and public/.well-known/security.txt exists.
  // own-dnssec and own-security-txt were filled from live reads on 2026-10-22, after the DS record appeared and the file shipped.
  { id: 'own-headers', kind: 'command', source: 'curl -sI https://croftweaver.com/', read: READ_LIVE_WORKERS, status: 'pass', result: 'Pass. All five headers from the template are sent, and so is HSTS, which is a Cloudflare setting.' },
  { id: 'own-dnssec', kind: 'command', source: 'dig +short DS croftweaver.com', read: READ_LIVE_WORKERS, status: 'pass', result: 'Pass. The answer holds a key tag and algorithm 13, so DNSSEC is on for croftweaver.com.' },
  { id: 'own-caa', kind: 'command', source: 'dig +short CAA croftweaver.com', read: READ_LIVE, status: 'optional', result: 'Not set. CAA is optional, and a wrong record can stop a certificate from being issued.' },
  { id: 'own-security-txt', kind: 'command', source: 'curl -s https://croftweaver.com/.well-known/security.txt', read: READ_LIVE_WORKERS, status: 'pass', result: 'Pass. The file is served, and it holds a Contact and an Expires date.' },
];

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

/** "2026-10-22" as "22 October 2026". Plain arithmetic on the text, so no time zone or locale can change it. */
export function longDate(iso: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!m) throw new Error(`src/data/security.ts: "${iso}" is not an ISO date (YYYY-MM-DD).`);
  return `${Number(m[3])} ${MONTHS[Number(m[2]) - 1]} ${m[1]}`;
}

export function claim(id: string): Claim {
  const c = CLAIMS.find((x) => x.id === id);
  if (!c) throw new Error(`src/data/security.ts has no claim "${id}"; the page asked for it.`);
  return c;
}

// The oldest and the newest day any claim was read. The page says "Read on D" when they are the same day and
// "Read from D1 to D2" when they differ, so a partial re-reading cannot make the page claim the newer date for everything.
const reads = CLAIMS.map((c) => c.read).sort();
export const READ_FIRST = reads[0] as string;
export const READ_LAST = reads[reads.length - 1] as string;
export function readPhrase(): string {
  return READ_FIRST === READ_LAST ? `Read on ${longDate(READ_FIRST)}` : `Read from ${longDate(READ_FIRST)} to ${longDate(READ_LAST)}`;
}

// The day the page's content last changed, set by hand (as on /privacy and /terms). Move it with every change to the
// text or the claims; the check refuses a day before READ_LAST or more than one day ahead of today (UTC).
export const UPDATED = { iso: '2026-12-31', label: '31 December 2026' } as const;
