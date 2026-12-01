# Build A/B

Two presentations of the same work. The assignment’s two-project scope still needs confirmation. One record for live layouts, source, checks and the decision.

**Draft build: final submission on hold at Jovan’s request; independent peer review pending.** December 1, 2026.

## Both live versions

- [Layout A — project grid](/portfolio/a): compact cards and a profile rail.
- [Layout B — case-study sequence](/portfolio/b): warmer typography and sequential stories.

Both use the same content, links and résumé draft. Classmates can open these public GitHub Pages links on their own machine without installing software or signing into GitHub.

## Projects, profiles and source

| Item | Current version | Source |
| --- | --- | --- |
| T-shirt | [Case study](/portfolio/tshirt) | [T-shirt repository](https://github.com/Jovandon9/is117-brand-studio) |
| Group | [Group draft](/portfolio/group): likely T-shirt website; identity pending | [Known T-shirt repo](https://github.com/Jovandon9/is117-brand-studio); group repo confirmation pending |
| Portfolio | [A](/portfolio/a), [B](/portfolio/b) | [Portfolio repository](https://github.com/Jovandon9/IS117007-portfolio) |
| Résumé | [Résumé draft](/portfolio/resume) | Based on the supplied 2026 résumé; final review pending |
| Profiles | [Real GitHub profile](https://github.com/Jovandon9) | [Real LinkedIn profile](https://www.linkedin.com/in/jovan-fernandez-67246a300/) |

## Authorship and status

Codex drafted the case studies, résumé outline and both layouts, and implemented their shared Vue component and styling. Existing project records support the attributed decisions. Jovan confirmed that he guided AI by choosing archetypes and themes and narrowing requirements. This credits design direction and requirements refinement, not independent coding. His supplied résumé informs the public draft.

Finished here: two layouts, shared case studies, source links, résumé outline and comparison record. Pending: final résumé review, further group contribution details, peer observations and Jovan’s choice. Final submission is on hold. Jovan identifies the T-shirt website as the likely group project; whether it is Iced-T or a separate site remains unresolved. The earlier AI Career Launch Lab record is separate prior research. Career reflection stays private in Canvas and is not included here.

## Repository and setup

Use Node 24 and the [repository README](https://github.com/Jovandon9/IS117007-portfolio#readme):

```sh
npm ci
npm run docs:build
npm test
npm run docs:preview
```

The existing GitHub Actions workflow builds and tests before deploying Pages. VitePress uses base `/IS117007-portfolio/`. A shared component keeps both versions’ content aligned.

## Same checks in both layouts

Assistant checks on December 1, 2026: production build and all six existing tests passed, including rendered local links, anchors and assets. Both live layouts rendered in the browser. In each layout, the T-shirt case study, group draft and résumé links were clicked and opened the expected page. Both exposed the supplied GitHub and LinkedIn links and repository destinations. GitHub profile and repository HTTP checks returned 200. LinkedIn opened a sign-in wall, so profile contents could not be inspected. The screenshot review covered the browser’s current approximately 700px-wide view; full mobile/desktop and keyboard testing remain pending. These are assistant checks, not classmate observations or peer acceptance.

| Task, without coaching | A peer result | B peer result |
| --- | --- | --- |
| Find T-shirt project and its code | Pending | Pending |
| Find group project and finished/planned work | Pending | Pending |
| Explain Jovan’s part and AI assistance | Pending peer test | Pending attribution confirmation and test |
| Find résumé | Pending peer test | Pending; incomplete draft |
| Open GitHub and LinkedIn | Pending peer test | Pending; LinkedIn missing |
| Open T-shirt, group and portfolio code | Pending | Pending |

Give the reviewer only a layout link and these tasks. Record clicks, failures, confusing labels, browser/device and elapsed time. Repeat in the other layout; alternate starting order across reviewers. Do not coach or invent observations.

## Choice of version

**Assistant recommendation: A, provisionally.** Seeing both projects together on a wide screen supports comparison and discovery. B gives stories more space but requires more scrolling. This is a hypothesis, not a measured result. Jovan’s final choice and reason await the peer check.

## Feedback decisions and retry

[Earlier decisions](/guide/issue-changes) and [PR #10](https://github.com/Jovandon9/IS117007-portfolio/pull/10) preserve existing work. [Research review #11](https://github.com/Jovandon9/IS117007-portfolio/issues/11) had no comments at the December 1 check. [Group review #12](https://github.com/Jovandon9/IS117007-portfolio/issues/12) awaits teammate review. No peer acceptance is claimed.

Jovan decides **fix, investigate, save for later or decline**, with a reason. Record issue, decision, linked commit/PR, actual check and reviewer retry. Request retry before closing. When waiting, record the request and contact Professor Williams. No new reviewer or instructor message has been sent for this build.
