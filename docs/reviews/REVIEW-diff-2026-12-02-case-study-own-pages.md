# DIFF review: the case study counts croftweaver.com's own pages
Base `7641a04` · depth: Normal · verdict: no finding open at `c7b1173` (3 rounds, 11 finding rows: 1 BUG, 6 RISK, 1 NIT, 3 UNVERIFIABLE; every BUG fixed, every RISK fixed or refuted) · made by the Croftweaver manager `local_b167fc3a-03fc-48fb-89ed-3818dcde3251`

Task: https://croftweaver.com/case-study gave croftweaver.com the Search Console figures of the whole domain property, which also holds guide.croftweaver.com. The figures now come from the site's own pages, the 9 and 30 November log entries are corrected in the open, and the index figures are read again on 2 December.

Depth and seats: Normal, because the diff changes shipped figures and the script that makes them, and touches no High-row topic (REVIEW-RULES). Codex alone (REVIEW-RULES), `--seat codex`, plus the round-1 fresh-eyes pass on Sonnet.

Evidence sent (`--evidence`): the Search Console and Bing readings behind each figure, the request code of the search-console-insights skill, and the mutation runs of the export's guards. Round 2 added Google's API reference (`dataState`, `aggregationType`), the live fetch with the third query and the new guard's mutation. Round 3 added the three queries sent live for 14 to 17 October with their `responseAggregationType`, and the rest of the sign-in helper.

| Round | Head | Seconds, tokens |
|---|---|---|
| 1 | `f1c51ef` | Codex 184 s / 61,645; fresh-eyes Sonnet 92 s / 120,246 (whole subagent) |
| 2 | `ecf791b` | Codex 156 s / 52,677 (verify) |
| 3 | `c7b1173` | Codex 116 s / 38,433 (verify) |

| Sev | Round | Seat | Finding | Status | Evidence |
|---|---|---|---|---|---|
| BUG | 1 | fresh-eyes | The 9 November entry said 83 (a results page counts once), the 30 November entry 269 (each page counts): read together, growth that did not happen | fixed: 154, counted page by page, and the entry says it first said 83 and why | the CSV, 11 October to 7 November |
| RISK | 1 | Codex | The property total cannot show a missing page row: without `/about` on 11 November the export went from 10 to 9 without a word | fixed: a third query asks Google for the site's own daily sum, and the export stops when the page rows differ; the test removes exactly that row | equal on all 51 days; with the comparison off, the test fails |
| RISK | 1 | Codex | Google's counting rules and final data rested on defaults | fixed: `dataState: final` sent by name | Google's API reference |
| RISK | 1 | fresh-eyes | Days without appearances could drop out of the file | refuted in round 1 (Google sends them as zeros), then guarded in round 2 | 11, 15 and 16 October and 2 November are rows of zeros |
| RISK | 1 | fresh-eyes | The Google search card did not say that each page counts | fixed: "each counted" in its source line | — |
| NIT | 1 | fresh-eyes | The 30 November entry cites "the file above", which ends later than its window | no change: the entry names its own window | — |
| UNVERIFIABLE | 1 | Codex | That Bing's `InIndex` counts only this site's pages | left open: it is Bing Webmaster Tools' figure for the site https://croftweaver.com/, and the page names it as Bing's | — |
| RISK | 2 | Codex | The default aggregation and the rows of empty days lacked support; a missing day would vanish unseen | fixed: `aggregationType: auto` sent by name; the export stops on a missing day | live: `byProperty` for the day query, `byPage` for the other two; test "a day missing between two others" |
| UNVERIFIABLE | 2 | Codex | That the sign-in helper never opens a browser | settled in round 3 from its code | `gsc_query.py`, `load_credentials` |
| RISK | 3 | Codex | Four days are no contract: Google could leave out empty days, or aggregate `auto` differently | refuted: both would stop the export with a message, never publish a wrong figure, and neither happened in the 51 days read. A stop is the intended answer to either | the gap guard and the comparison with Google's own sum |
| UNVERIFIABLE | 3 | Codex | That the test capture is a real answer | the capture is cut from the file the fetch script wrote on 2 December; entries cut, none edited | the fixture's name carries the API version and day |

Left for the weekly update, not in this change: the pull requests merged on 1 and 2 December are not in the case study's log yet.
