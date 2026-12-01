# Issue decisions and verification

November 11, 2026 · Codex assisted with issue review, implementation and checks. The project owner remains responsible for choices and claims.

**Decision: implement all nine suggestions.** They address concrete student tasks while preserving the career-research scope and existing research record. Personal reflections and eligibility circumstances remain private.

Issues #1–#9 are closed on GitHub. Their implementation is recorded in PR #10, but independent reviewer acceptance is not documented. Open review #11 tracks the outstanding retry. The results below are assistant checks, not peer acceptance.

| Feedback | Decision and change | Observed verification | Reviewer retry |
| --- | --- | --- | --- |
| [#1: location eligibility](https://github.com/Jovandon9/IS117007-portfolio/issues/1) | Implement a labeled work-state selector, prominent restrictions, count and reset in [job browsing](/guide/remote-jobs). Unknown rules do not establish eligibility. | NJ removed EQT; with experienced examples enabled, Smartsheet's unknown location rules appeared last. Reset restored four student examples. | Try a work state, explicit exclusions, unknown labels and keyboard reset. |
| [#2: experience separation](https://github.com/Jovandon9/IS117007-portfolio/issues/2) | Default to internships/new grads; expose experienced examples only through an optional control; align navigation labels. | Four student records appeared by default. The optional control exposed experienced examples; reset restored defaults. | Check whether a first-time reader can distinguish student examples from future-career research. |
| [#3: profile search](https://github.com/Jovandon9/IS117007-portfolio/issues/3) | Index actual profile text and curated aliases through shared role data. Distinguish filtering role cards from global search. | SQL returned AI Engineer and ML Engineer. A category combined with the query. An unknown query showed recovery; reset restored eight cards. | Try a profile skill, alias, category and empty result. |
| [#4: adaptable roadmap](https://github.com/Jovandon9/IS117007-portfolio/issues/4) | Add experience, demonstrated-prerequisite questions and target-role recommendations to the [roadmap](/guide/skills-roadmap). Keep every stage visible. | Experienced selection alone kept stage 1. Checking three software prerequisites recommended stage 2. Selecting evaluation changed recommendations and linked the profile/project. | Confirm the start depends on demonstrable evidence rather than year of study. |
| [#5: effort/progress](https://github.com/Jovandon9/IS117007-portfolio/issues/5) | Add estimated effort, prerequisites, minimum deliverables, observable checks and browser-local progress/reset. | A checked stage survived reload as 1/6. Keyboard reset followed by reload returned 0/6. Invalid stored-data tests passed. | Repeat persistence/reset in your browser and inspect storage and completion explanations. |
| [#6: NJIT resources](https://github.com/Jovandon9/IS117007-portfolio/issues/6) | Add [official NJIT next steps](/guide/getting-started#njit-next-steps), plus links from roadmap and relevant engineering profiles. | Opened the 2026–2027 catalog, YWCC research/clubs and CDS sources. CS 375 topics/prerequisites confirmed directly. Dates and access limits stated. | Open a source, trace its skill connection and identify the next action; verify personal course fit with advising. |
| [#7: bounded projects](https://github.com/Jovandon9/IS117007-portfolio/issues/7) | Add prerequisites, effort, first milestones, local/free options, extensions, a [README outline and rubric](/guide/portfolio-projects). | Reviewed all three briefs for those fields; rendered local links/anchors passed. Effort/cost assumptions are labeled estimates rather than measured outcomes or provider quotes. | Explain one project's minimum, cost assumptions and evidence of completion. |
| [#8: focused comparisons](https://github.com/Jovandon9/IS117007-portfolio/issues/8) | Add two/three-role comparison in the [directory](/roles/), with four qualitative dimensions, profile links and clear/remove controls. | Two roles rendered coding, math, customer interaction and entry routes; a third was accepted and a fourth disabled. Keyboard clear and Tab navigation worked with visible focus. | Try a keyboard and a real narrow screen. The browser ignored the assistant's viewport override, so mobile verification remains pending; CSS stacks comparisons below 640px. |
| [#9: listing policy](https://github.com/Jovandon9/IS117007-portfolio/issues/9) | Align [source policy](/guide/sources#job-example-maintenance-policy) and jobs page; show per-record dates/status and report links. | Every record has a date, status and source/report route. Only Cohere and Quora ML retain observed November 11 checks; the other six are labeled not reverified. | Compare policies, inspect a record and report any source change with its observation date. |

## Checks and limits

The production build and automated checks cover rendered content, local links/anchors/assets, profile filtering, state restrictions, prerequisite routes and stored-data validation. Browser interactions cover recovery, comparison limits, keyboard controls, state/experience filters and progress after reload.

No fresh availability check is implied for the six November 5 records. The proposed moderation baseline in the earlier research record remains future work, separate from these website changes. A narrow-screen check and independent reviewer retry remain pending.

Before resolving each issue, record new feedback, the owner's decision, the relevant commit/PR, actual verification and reviewer retry. If a criterion fails, keep it open with a concrete next step.


## December 1 issue audit

Jovan requested an issue review and fixes. The repository is `IS117007-portfolio`; `IS117001-portfolio` was not found. Only [#11](https://github.com/Jovandon9/IS117007-portfolio/issues/11) and [#12](https://github.com/Jovandon9/IS117007-portfolio/issues/12) were open at inspection.

- **Fix:** corrected the stale statement that #1–#9 remain open. Preserve the distinction between GitHub closure and a documented reviewer retry.
- **Fix:** record AI Career Atlas as the confirmed featured group project, with the Career Launch Lab service kept as a separate proposal.
- **Verify:** a clean install, production build and all six existing tests passed. The Quora source still displays evaluation and failure-investigation responsibilities and an application route. The small baseline remains a proposed exercise; no results are invented.
- **Await reviewer:** #11 needs Chase’s source-to-decision and narrow-screen retry. #12 needs Chase’s contribution/direction response. These are independent observations the assistant cannot supply. Keep both open and request retry with this change.

Final course submission remains on hold. If the reviewer is unavailable, Jovan should contact Professor Williams with these issue links; no instructor contact is claimed.

**Outgoing peer review:** [December 1 review of Chase’s Atlas](https://github.com/chaseac-cpu/ai-career-atlas/issues/1#issuecomment-7314118078). Browser checks covered directory filtering, empty results and reset; source counts matched 22 examples and 18 employers; the production build passed. The review flags the unresolved citation redirect and stale retry ledger. This is Codex-assisted review, not an unaided student test.
