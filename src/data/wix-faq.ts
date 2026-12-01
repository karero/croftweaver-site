// The questions and answers at the bottom of /from-wix. Written 1 December 2026 from the toolkit at
// tag v0.39 (skills/wordpress-inspector/scripts, skills/new-website/references/CLOUDFLARE_FIRST_DEPLOY.md)
// and Wix's and Squarespace's own help pages, read that day. Answers are HTML written here, so the same
// text feeds the page and the FAQPage structured data (tests/seo.spec.ts compares them word for word).
import { plain, type FaqItem } from './established-faq';

export const WIX_LOCK = 'https://support.wix.com/en/article/icanns-60-day-lock-policy';
export const WIX_NAMESERVERS = 'https://support.wix.com/en/article/changing-nameserver-ns-records-for-a-wix-domain';
export const SQUARESPACE_LOCKS = 'https://support.squarespace.com/hc/en-us/articles/360034059332-Domain-locks';
export const SQUARESPACE_NAMESERVERS = 'https://support.squarespace.com/hc/en-us/articles/4404183898125-Review-change-or-reset-your-domain-s-nameservers';

export const WIX_FAQ: FaqItem[] = [
  {
    q: 'Will I lose my Google rankings?',
    a: '<p>Nobody can promise that you keep them. What a move can do is keep every old address that matters working: the same address on the new site, or a permanent redirect (301) to the page that replaced it. The moves sheet holds one row per old page, and before the switch the check asks the new site for each address on the list, so one that leads nowhere is found before your visitors find it. Watch Search Console for a few weeks after the switch.</p>',
  },
  {
    q: 'Will my email stop working?',
    a: `<p>It stops if the domain moves to Cloudflare’s nameservers without its mail records. <a href="${WIX_NAMESERVERS}">Wix</a> and <a href="${SQUARESPACE_NAMESERVERS}">Squarespace</a> both say so in their help. Copy every record first, compare the two lists twice, and send a test email in both directions after the switch. Where your mailboxes live does not change.</p>`,
  },
  {
    q: 'Do I have to wait 60 days?',
    a: `<p>Only to move the domain’s registration to another company. <a href="${WIX_NAMESERVERS}">Wix</a> lets you keep the domain registered there and use another provider’s nameservers, and names Cloudflare as an example. Squarespace calls a lock a hold on transfers, and says <a href="${SQUARESPACE_LOCKS}">a locked domain can still point to a site elsewhere</a>; its help on changing nameservers names no lock that stops it. So the site can move first, and the registration later.</p>`,
  },
  {
    q: 'Can Croftweaver import my Wix or Squarespace site?',
    a: '<p>No. There is no import. Your assistant rebuilds the pages from the live site, with you, under the site’s tests, and the text and images are copied across as part of that.</p>',
  },
];

// Google shows FAQ rich results only for well-known government and health websites (see wordpress-faq.ts),
// so this describes the questions to machines and adds no snippet in Google.
export const wixFaqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: WIX_FAQ.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: { '@type': 'Answer', text: plain(item.a) },
  })),
};
