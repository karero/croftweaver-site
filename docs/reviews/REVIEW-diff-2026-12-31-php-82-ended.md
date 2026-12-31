# DIFF review: PHP 8.2 has ended, advice for owners who stay on WordPress, a new rival, the Squarespace draft
Base `6beb4382` · depth: Normal · verdict: CLEAN at round 3 (no BUG or RISK open) · made by the Croftweaver manager session `local_b167fc3a-03fc-48fb-89ed-3818dcde3251`, which created the branch and the pull request. Authority to commit, push and merge: the owner's words in that session, "merge the website PR when CI passes".

Task: `/from-wordpress` in the past tense for PHP 8.2, with how to check, the Debian exception and new figures; a section for owners who stay on WordPress; `/compare` gets astro-conversion-kit; `/from-wix` says content was moved from a Squarespace draft.

Depth and seats: Normal, Codex alone (REVIEW-RULES): public page text and data, nothing in the High row. Fresh-eyes (Sonnet) in round 1. Gate `20261231T100309Z-70839`.

| Round | Head | Artifact | Seconds, tokens |
|---|---|---|---|
| 1 | `f76ddfa` | full | Codex gpt-6.1-sol (medium) 100 s / 50,211; fresh-eyes (Sonnet 5.6) 141 s / 176,074 |
| 2 | `674dd5b` | delta since `f76ddfa` | Codex 77 s / 38,562 |
| 3 | `31f4e02` | delta since `674dd5b`: text the owner asked for after round 2 | Codex 91 s / 44,120 |

| id | Sev | Source | Round | Finding | Status | Evidence |
|---|---|---|---|---|---|---|
| C1 | RISK | codex | 1 | the page implied that Debian fixes PHP 8.2 by itself, without support | fixed, externally re-verified | `674dd5b` links Debian's notice DLA-4993-1; its 15 CVE ids are the same as those in PHP 8.2.37's changelog (compared by script) |
| F1 | BUG | fresh-eyes | 1 | the linked php.net page no longer shows 8.2 | fixed; one check before the ship | `674dd5b` links https://www.php.net/eol.php, which did not list 8.2 yet on 31 December: do not ship until it does |
| F2 | RISK | fresh-eyes | 1 | the Debian sentence could read as "my 8.2 is patched" | fixed, externally re-verified | `674dd5b` |
| F3 | RISK | fresh-eyes | 1 | "the most recent release" read as PHP's newest | fixed, externally re-verified | `674dd5b` |
| F4 | RISK | fresh-eyes | 1 | a project count with no source, from a private draft | fixed, externally re-verified | the count is gone; "an architects' site" is the owner's approved wording (`31f4e02`) |
| F5, F6 | NIT | fresh-eyes | 1 | "the live site it replaced"; the condition before "try a newer PHP" was missing | fixed, externally re-verified | `674dd5b` |
| F7 | NIT | fresh-eyes | 1 | `llms.txt` speaks only of "the one trial so far" | left: still true | the draft was not a trial of a move |

Wording passes (Codex): `2838fff` (105 s, 50,385 tokens, no finding), when the sentence on PHP 8.2.37 got its release date; `73e1a00` (78 s, 41,072 tokens), which names PHP in the update advice and says which free plugin includes a firewall (from a note the owner sent, checked on the two plugins' own WordPress.org pages). It found one wrong sentence in this record, about what the push gate tests; the sentence is cut.

Codex marks outside facts UNVERIFIABLE, since it runs offline. The session opened each source on 31 December 2026: php.net, WordPress.org (7.1.5, releases, statistics, hardening guide), Debian, Patchstack, NVD, Pressable, WP Cloud.

Checks at `31f4e02`: `npm run check` 0 errors, `npm run build`, the Playwright suite 599 passed, 1 skipped; the section viewed at 1200 and 390 pixels.

## Later the same day: who copied the Squarespace content
`/from-wix`, one sentence more: "The AI assistant copied them by hand; Croftweaver had no steps for that at the time." The owner's words in the manager session: "Yes, add it". Light (one sentence of prose), Codex on `80052f3`, gate `20261231T104546Z-72457`, 61 s, 38,145 tokens: no findings. The session read the project's private history and session records for it. `npm run check` 0 errors, `npm run build`.
