# DIFF review: /security says which pages get the security headers
Base `dc21bd2` · depth: Normal · verdict: CLEAN at round 2 (nothing open) · made by the Croftweaver manager session `local_b167fc3a-03fc-48fb-89ed-3818dcde3251`, which created the branch and the pull request. Authority to merge: the owner's standing rule that this session merges cleanly reviewed work.

Task: the page said "Security headers on every page". That is untrue of the optional browser editor's admin pages when an owner puts the editor on the live site: code builds those on request, and Cloudflare's `_headers` file does not reach them. The table row and the claim now say "built in advance", and two sourced claims name the exception.

Depth and seats: Normal, Codex alone: public page text and data, nothing in the High row. Fresh-eyes (Sonnet) in round 1. Gate `20261231T151551Z-28491`.

| Round | Head | Artifact | Seconds, tokens |
|---|---|---|---|
| 1 | `fb9d08c` | full | Codex gpt-6.1-sol 71 s / 53,514; fresh-eyes (Sonnet 5.6) 49 s / 139,741 |
| 2 | `1e4fb26` | delta since `fb9d08c` | Codex 68 s / 39,182 |

| id | Sev | Source | Round | Finding | Status | Evidence |
|---|---|---|---|---|---|---|
| F1 | RISK | fresh-eyes | 1 | "built ahead" is unclear; the page elsewhere says "built in advance" | fixed, externally re-verified | `1e4fb26` |
| F2 | RISK | fresh-eyes | 1 | the reader has to work out that the admin pages lack these headers | fixed, externally re-verified | `1e4fb26` says so |
| F3 | NIT | fresh-eyes | 1 | the fact about the editor had no registered source | fixed, externally re-verified | claim `keystatic-admin-headers`, the toolkit's `keystatic-setup` skill at v0.43, lines 115-116 |

Codex found nothing in either round. It runs offline and marks outside facts UNVERIFIABLE; the session read both sources on 31 December 2026: Cloudflare's page on headers for static assets, and the skill at the tag v0.43.

Checks at `1e4fb26`: `npm run check` 0 errors, `npm run build`, `tests/check_security_page.sh` passed (92 claims, 92 on the page).
