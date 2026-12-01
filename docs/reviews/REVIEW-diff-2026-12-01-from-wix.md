# DIFF review: the new page /from-wix
Base `c3112f3` · depth: Normal · verdict: clean at `99972d1` (3 rounds, 22 finding rows: 3 BUG, 7 RISK, 8 NIT, 4 UNVERIFIABLE, one of them a repeat; every BUG and RISK fixed, or refuted as the owner's wording) · made by session `local_886c3dd4-8502-4dbd-8404-02ee33331e4f`, started by the Croftweaver manager `local_b167fc3a-03fc-48fb-89ed-3818dcde3251`

Task: a new page, https://croftweaver.com/from-wix, on leaving Wix or Squarespace without losing email or Google rankings. It links from /start and the footer, and is added to `PAGES`, the positioning map, the FAQ markup check, the share cards, `llms.txt` and `POSITIONING.md`.

Depth and seats: Normal, because the diff adds shipped page text to a live site and touches no High-row topic (REVIEW-RULES). Codex alone (REVIEW-RULES), `--seat codex`, plus the round-1 fresh-eyes pass on Sonnet (Agent tool, effort high).

Evidence sent (`--evidence`):
- READs 1-8: the text of the six Squarespace and two Wix help pages the page cites, fetched with `curl` and stripped by a script that is quoted in the file.
- READ 9: the three quotes, read from `gh issue view` and the Trustpilot page in a browser.
- READ 10: the toolkit at `v0.39` (`6bd794e`), with both address scripts whole, the deploy guide's "Going live" section, and the `new-website` step table.
- READ 11: the dry run's commands and output, verbatim.

Round 2 added three READs:
- READ 12: Cloudflare's own DNS setup page and its page on Workers `_redirects`.
- READ 13: the trial's sitemap and address counts.
- READ 14: the Squarespace nameserver page's disconnect and reset lines, and that the page has no line with "lock".

Round 3 added READ 15: Cloudflare's page on proxy status, whole.

The claims sweep (`sweep_claims.sh --base origin/main` over the page, the FAQ data, /start and `llms.txt`) listed 59 sentences. Each was checked against the READs before round 1. Four were narrowed:
- the export guide's image warning, which is about a WordPress import;
- Squarespace's contact-change lock, which depends on the registrar;
- "the two things people fear", which became "two things";
- "a volunteer", which the research calls a developer, inferred.

| Round | Head | Seconds, tokens |
|---|---|---|
| 1 | `787ef5b` | Codex 124 s / 69,865; fresh-eyes Sonnet 253 s / 197,636 (whole subagent) |
| 2 | `b959b24` | Codex 110 s / 64,560 (verify) |
| 3 | `99972d1` | Codex 68 s / 94,468 (verify): no BUG, RISK or NIT |

| Sev | Round | Seat | Finding | Status | Evidence |
|---|---|---|---|---|---|
| BUG | 1 | Codex | Step 5 said the check names "each address that lands somewhere other than decided". A page marked let go that still answers stays "kept", with no finding. | fixed: "each kept or moved address that does not end where the sheet says" | `check_move.py` v0.39, lines 430-438: `want` is empty for let go |
| BUG | 1 | Codex | "One row per old address" is wrong: the sheet merges `/a`, `/a/` and escape-case variants into one page. | fixed: "one row per old page" in step 2, the rankings section and the FAQ; step 2 adds that an address with and without a closing slash counts as one page | `make_redirects.py:12, 99-104`; `check_move.py:154-159` (`page_form`) |
| RISK | 1 | Codex | "Without losing … Google rankings" in the title, H1 and `llms.txt` promises an outcome the trial did not measure. | refuted: it is the owner's own wording in the brief ("How to leave Wix or Squarespace without losing email or Google rankings") and names the page's goal. The FAQ's first answer says nobody can promise rankings, and the proof section says what was and was not tested. Changing the headline is the owner's call. | the brief, quoted in the PR |
| RISK | 1 | Codex | Cloudflare's scan, proxy, DNSSEC and `_redirects` behaviour rested on the toolkit's guide, not on Cloudflare. | fixed: the scan and DNSSEC sentences now cite Cloudflare's own setup page ("the quick scan is not guaranteed to find all existing DNS records"; changing nameservers with DNSSEC active "can cause your domain to become unreachable"). Cloudflare's Workers docs back `_redirects`; the evidence now carries both pages. The proxy rule stays the toolkit's, and the page attributes it to the deploy guide. | READ 12 (round 2) |
| NIT | 1 | Codex | `POSITIONING.md`'s spine table had no `/from-wix` row. | fixed: row added, state "built, not yet shipped" | `POSITIONING.md:244` |
| RISK | 1 | fresh-eyes | "Keep the old setup running" suggested the old site stays on the domain, but both builders say it leaves at the nameserver switch. An owner who switched DNS days before launch would have a domain serving no site. | fixed: step 6 says to switch on launch day; "Then switch, launch, and test" says the old site leaves the domain at that moment, quoting Wix (unassign first) and Squarespace ("Your domain will disconnect from your site"); the way back is resetting the nameservers, which both offer | READs 5, 8, 14 |
| RISK | 1 | fresh-eyes | "An export from Squarespace": no cited Squarespace page offers a DNS export | fixed: "Copy every one of the domain's records"; Wix asks you to export them, and Squarespace's transfer help suggests a screenshot | READs 4, 8 |
| RISK | 1 | fresh-eyes | "An index of five sitemaps, 68 page addresses" was not shown in the evidence, whose index was cut at 800 bytes | fixed in the evidence: 5 `<sitemap>` entries, 68 lines, 68 unique; the page was right | READ 13 |
| NIT | 1 | fresh-eyes | "One row per old address" | fixed with Codex's BUG above | — |
| NIT | 1 | fresh-eyes | The check's outcome list left out "unreadable", a finding, and "off the site" | fixed: adds "or unreadable, among others"; "Missing, sent home and unreadable are findings" | `check_move.py:68-69` |
| NIT | 1 | fresh-eyes | The compare list left out the mail service's CNAME and SRV records, which the guide says the scan misses | fixed: added | READ 10, guide lines 409-417 |
| NIT | 1 | fresh-eyes | "Most domain endings" hides that common country endings have no lock | fixed: "except some country endings, such as .de, .uk and .eu" | READ 3 |
| NIT | 1 | fresh-eyes | The Trustpilot quote stopped mid-sentence | fixed: the full sentence | READ 9 |
| NIT | 1 | fresh-eyes | The page's header comment named a private local folder in a public repo | fixed: "the owner's market research" | — |
| NIT | 1 | fresh-eyes | "What does not come along" named only Wix and said "stay on Wix", while the fit card names a Squarespace shop and says "stay where you are" | fixed: "Nor does a Squarespace shop", and "stay where you are" | — |
| UNVERIFIABLE | 1 | fresh-eyes | That Squarespace allows custom nameservers while a domain is locked | narrowed: the page and FAQ now add only that Squarespace's nameserver help "names no lock that stops it"; not tried on a locked domain, and the PR says so | READ 14 |
| BUG | 2 | Codex | `llms.txt` still said "one row per old address" | fixed: "one row per old page" | as round 1's BUG |
| RISK | 2 | Codex | The proxy rule still rested on the toolkit's guide alone | fixed: the bullet now cites Cloudflare's proxy page: MX and TXT "are always DNS-only", and CNAME records "used for other purposes … should not be proxied" | READ 15 (round 3) |
| RISK | 2 | Codex | Step 6's prompt still asked for "the export from the old provider" | fixed: "the records saved from the old provider" | READs 4, 8 |
| — | 2 | Codex | Outside scope: the rankings wording has no measured evidence | not a new finding: round 1's RISK, refuted there; the headline is the owner's call | — |
| UNVERIFIABLE | 3 | Codex | That all 68 addresses came from the five child sitemaps | settled after round 3: the five child sitemaps, fetched again at 2026-12-01T10:38Z (each HTTP 200), hold 32 + 6 + 14 + 7 + 9 = 68 `<loc>` entries, 68 unique, the same set as the dry run's `old-addresses.txt` | `curl` of each `<loc>` in the saved index, then a set comparison |
| UNVERIFIABLE | 3 | Codex | That the stand-in server behaves like Cloudflare on matching, query strings and slashes | left open: the page says the trial ran on no real host, and the PR says the check ran against a stand-in | — |
| UNVERIFIABLE | 3 | Codex | Custom nameservers on a locked Squarespace domain | as round 1: not tried; the PR says so | READ 14 |
| — | 3 | Codex | Outside scope: the rankings wording | as rounds 1 and 2: the owner's call | — |

Checks on `99972d1`, after the last page edit: `npm run check` 0 errors, 0 warnings, 1 hint; `npm run build` complete; `npx playwright test` 583 passed, 1 skipped (`tests/language-versions.spec.ts:27`, a test that skips on a site without language versions, as on main).
