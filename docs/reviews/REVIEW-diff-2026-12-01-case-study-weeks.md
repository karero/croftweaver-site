# DIFF review: case study, the weeks to 1 December (branch claude/case-study-december-8a92a0)

Depth: Normal (shipped page data: the log, the two exported CSV files, the tests card's source; no box,
user data, logins, money, deletion or schema). Seats: Codex alone (REVIEW-RULES: GLM 5.3 joins only for
plans and risky code), plus a fresh-eyes Sonnet subagent in round 1. Each new entry's test count and
review description was read from that pull request's own body, or for #194 its review comment; where a
pull request gives none, the entry says so.

What the diff does: the export (`scripts/export-own-site.py`, inputs written by the weekly job on
30 November) adds the AI check runs of 16, 23 and 30 November (144 rows in all) and Search Console days
8 to 28 November (49 days); earlier rows are unchanged. LOG gains 12 croftweaver-site pull requests
(#188, #190, #192, #194, #197, #199, #200, #202, #204, #205, #207, #209) and two observations (the move to
a Cloudflare Worker on 18 November; the AI checks to 30 November). UPDATED is 1 December. The tests card
now reads #209 (568 tests).

Left out, as at earlier updates: README status rows (#191, #193, #196, #201, #206, #208, #210),
dependency bumps (#189, #195), the previous case-study update (#187), a SETUP.md paragraph (#198) and a
review-trail paragraph (#203). Toolkit and genai-wednesday.de pull requests are not logged, as at the
10 November update.

Checks before round 1 (at 7e89ea0): `npm run check` 0 errors, `npm run build`,
`bash tests/check_case_study_card.sh`, `bash tests/check_case_study_audit.sh`,
`python3 scripts/case-study-audit.py --ref HEAD --no-fetch`: "All clear". Full suite at 7308319:
568 passed, 1 skipped (the language-versions spec, one language here).

## Round 1 (base c3112f3, head 7308319)

Codex: No BUG/RISK/NIT findings (83,616 tokens). Fresh-eyes: 1 RISK, 3 NIT (191,184 tokens).

| # | Seat | Kind | Finding | Disposition |
|---|---|---|---|---|
| 1 | fresh-eyes | RISK | #188 and #197 say the pull request gives no test count or review; only the bodies were read, not the comments | refuted: both have only the Cloudflare preview bot's comment and no reviews (`gh pr view --json comments,reviews`, 2026-12-01) |
| 2 | fresh-eyes | NIT | the 18 November source said the commit "attached" the domain; a commit only configures the route | fixed: "the route commit 4fb48a2 of 18 November in the site's repository, and the site's README" |
| 3 | fresh-eyes | NIT | #204 and #207 did not name the visible pages they changed, unlike #209 | fixed: #204 names /ai-website-seo-checklist and /checks; #207 names /checks and this page's opening |
| 4 | fresh-eyes | NIT | "the current long-term support release" misuses Node's term "Current" | fixed: "the active long-term support release", as PR 194 says |

Codex's UNVERIFIABLE notes (the AI tracker's own counting, Search Console's source records, the original
review logs behind each pull request body, a deployment record for the Worker, Node's release schedule)
ask for records outside the repository; none is a finding.

## Round 2 (delta 7308319..195140b), verification

Codex: No BUG/RISK/NIT findings; all four dispositions verified against the files and the evidence
(41,749 tokens).

## Verdict

DIFF gate clean on 195140b: no open BUG or RISK. 2 rounds, 4 findings (1 RISK refuted with evidence,
3 NITs fixed). Cost: 316,549 reviewer tokens logged (Codex 83,616 and 41,749; fresh-eyes 191,184).
