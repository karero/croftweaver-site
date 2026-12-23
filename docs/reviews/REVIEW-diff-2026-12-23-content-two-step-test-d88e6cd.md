# DIFF review — content/two-step-test — what the two-step test of Keystatic's GitHub mode showed

Base `a04de87` · depth: Normal (public site copy whose claims rest on a test) · verdict: CLEAN after 2 rounds ·
authority used: WORKTREE-WRITE and BRANCH-COMMIT, this session's own stamped worktree and branch.
Test record: `handover-editing/TEST.md` section (d) in the private hub `karero/croftweaver-features`, merged
there in karero/croftweaver-features#193.

| Round | Head | Artifact | Reviewers | seconds, tokens per seat | BUG/RISK/NIT |
|---|---|---|---|---|---|
| 1 | d88e6cd | full, without `docs/reviews/`; evidence: the test record's section (d) and two lines of `ship.sh` | Codex (gpt-6.1-sol, read-only), alone (REVIEW-RULES); fresh-eyes Sonnet (sub-agent, read-only) | Codex 46 s, 34,287 · fresh-eyes 78 s, 129,500 | 0 / 1 / 5 |
| 2 | 6263ccf | delta since d88e6cd, `--verify`; same evidence | Codex (gpt-6.1-sol, medium, read-only) | Codex 41 s, 23,125 | 0 / 0 / 0 |

| id | Sev | Source | Round | Finding | Status | Evidence |
|---|---|---|---|---|---|---|
| R1 | RISK | fresh-eyes | 1 | Neither page said a save to the live branch also went live without waiting for the tests. | fixed, externally_reverified (r2) | both pages; test record (d) 6 |
| N1 | NIT | fresh-eyes | 1 | The /compare note could read as if a main-branch edit never goes live. | fixed, externally_reverified (r2) | |
| N2 | NIT | fresh-eyes | 1 | "That site" could read as already publishing in two steps. | fixed, externally_reverified (r2) | |
| N3 | NIT | fresh-eyes | 1 | Notes: "After the push" pointed at the refused push. | fixed, externally_reverified (r2) | test record (d) 5 |
| N4 | NIT | fresh-eyes | 1 | Notes: "so the edit looks saved" (it was saved, not live). | fixed, externally_reverified (r2) | |
| N5 | NIT | fresh-eyes | 1 | Notes: CI failure had no reason; "Neither deploy" unclear. | fixed, externally_reverified (r2) | test record (d) 6 |

Waivers and deferrals: none.
Notes: Claims sweep on the notes: 12 sentences, each in the test record; "until someone merges" was not run and
follows from the ancestry check at `scripts/ship.sh:751`. The new sentences on the two pages checked by hand.
Closing checks at 6263ccf: `npm run check`, `npm run build`, `npx playwright test` (599 passed, 1 skipped:
`tests/language-versions.spec.ts`, no language sets on this site).
