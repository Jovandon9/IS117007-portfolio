# Build A/B and Improve

Same portfolio, two layouts, one evolving record. **Updated December 4, 2026.**

## Live portfolio

- [Working layout A — project grid](/portfolio/a): both projects together, direct profile/repository links.
- [Alternate layout B — case-study sequence](/portfolio/b): the same shared content in a sequential layout.
- [T-shirt case study](/portfolio/tshirt) · [Group case study](/portfolio/group) · [Résumé draft](/portfolio/resume).

The public career focus is software development, based on the existing résumé. Jovan's exact target role is awaiting confirmation; no AI/ML professional qualification is claimed.

## Required destinations

| Item | Destination | Accuracy boundary |
| --- | --- | --- |
| T-shirt | [Iced-T case study](/portfolio/tshirt) · [Store A](https://jovandon9.github.io/is117-brand-studio/shop-a.html) · [Store B](https://jovandon9.github.io/is117-brand-studio/shop-b.html) | Demo orders only; no real payment or delivery |
| Group | [Campus Marketplace case study](/portfolio/group) · [Shared record](https://vvm3-it.github.io/campus-marketplace/) | Research published; product still in progress |
| My group contribution | [Pickup research](https://github.com/vvm3-IT/campus-marketplace/blob/main/docs/jovan.md) · [My commit](https://github.com/vvm3-IT/campus-marketplace/commit/7c4d24ed60a38119360456564078a29a9b5ff6ce) | AI-assisted research/D3/P1; later implementation not claimed |
| Résumé | [Public résumé draft](/portfolio/resume) | Self-reported source dates, education and credentials await owner confirmation |
| Profiles | [GitHub](https://github.com/Jovandon9) · [LinkedIn](https://www.linkedin.com/in/jovan-fernandez-67246a300/) | LinkedIn may require sign-in; that is not a missing link |
| T-shirt code | [Jovandon9/is117-brand-studio](https://github.com/Jovandon9/is117-brand-studio) | Separate project repository |
| Group code | [vvm3-IT/campus-marketplace](https://github.com/vvm3-IT/campus-marketplace) | Shared team repository |
| Portfolio code | [Jovandon9/IS117007-portfolio](https://github.com/Jovandon9/IS117007-portfolio) | This portfolio and retained Atlas research |

## Improve

**Review 4 status:** technical accuracy/discovery improvements prepared; actual classmate walkthrough, feedback-driven revision/retry and reciprocal review still pending. [Issue #13](https://github.com/Jovandon9/IS117007-portfolio/issues/13) records the audit, decisions and review request.

### Layout decision

Use **A as the working published layout for this improvement**. Codex selected it because both projects appear together on wide screens and share direct contribution/source links. B remains available at the same URL for comparison. This is a reversible implementation decision, not Jovan's recorded preference or a measured classmate result. Jovan can confirm or revise the choice with his reason after the walkthrough.

### Audit → decision → change

These findings came from the assistant's December 4 audit, not a classmate interview.

| Finding | Decision and resulting change | Why it matters |
| --- | --- | --- |
| Group card/case study showed the earlier Atlas proposal and reused the portfolio repository as group code | Fix: feature the actual shared Campus Marketplace record and distinct group repository; preserve the old proposal as an archive | A reader can distinguish the individual career guide from the documented team project |
| The group contribution lacked direct source evidence | Fix: name my D3/P1 pickup work and tracker integration; link my account's commits and task discussion | Repository ownership does not establish who did which work |
| T-shirt case study said checkout was outside scope | Fix: distinguish the original temporary bag from the published BUILD-002 browser-local demo orders and link current CI/live checks | Claims match the implemented scope and date |
| Build table said LinkedIn was missing although the component linked it | Fix: link both actual profiles and label a sign-in barrier accurately | Avoid reporting an access restriction as a missing profile |
| Required code destinations took separate discovery steps | Fix: expose all three repository links together in both layout variants | Enables the assignment's findability task without coaching |
| Desktop navigation clipped at 1280px during assistant inspection | Fix: group retained Atlas links under Career research while keeping Portfolio and Build / Improve record visible | Required portfolio destinations remain easier to reach |
| No confirmed exact target role or completed peer retry was found | Investigate: ask Jovan for the role; request uncoached review and repeat task in #13 | Do not invent learner goals or peer outcomes |

The same case-study URLs remain in use. Update the group case study at this link when implementation and team verification actually finish.

### Classmate walkthrough and retry — not yet performed

Give a classmate only the portfolio link. Ask them to name the target role and find both case studies, Jovan's contribution, résumé, both profiles and all three repositories. Do not point to controls. Record what they clicked, what they could not find, where they hesitated and what they thought the claims meant. Then swap roles and record Jovan's actual review of their portfolio.

| Evidence needed | Initial task | Repeat after feedback-driven change |
| --- | --- | --- |
| Reviewer, date and device/browser | Pending | Pending |
| Named target role | Pending | Pending |
| Both case studies and Jovan's contribution found | Pending | Pending |
| Résumé, GitHub and LinkedIn found | Pending | Pending |
| All three distinct repositories found | Pending | Pending |
| Hesitation / misunderstanding / result | Pending | Pending |
| Linked feedback and resulting change | Awaiting actual feedback in #13 | Pending |
| Reciprocal review of classmate portfolio | Pending | Pending |

A valid next step is feedback → Jovan's fix/investigate/defer/decline decision with reason → issue-linked commit → observed check → classmate retry. Do not close #13 just because the assistant checked links. No instructor message or class participation is claimed.

## Verification and claims

Historical December 1 record: the production build and six automated checks passed; the assistant inspected both layouts and opened case-study/résumé links. This did not establish peer acceptance. The earlier group-project selection is superseded by the current documented Campus Marketplace attribution.

December 4: clean dependency installation, production build and all six tests passed locally, including rendered local links/anchors/assets. The link checker recognizes only the three explicit T-shirt Pages destinations as sibling-site pages; other local path/anchor checks remain enabled. Browser preview on localhost timed out, so no local visual pass is claimed. [Production build, six tests and deployment passed](https://github.com/Jovandon9/IS117007-portfolio/actions/runs/47387425452). Live browser inspection opened both case studies and the résumé from A; A and B rendered at 390px and 1280px without horizontal page overflow. B's shortcut Tab advanced to the résumé link with a visible outline. LinkedIn displayed a sign-in wall; contents remain unverified. Required repository and contribution-commit URLs resolved through GitHub. These are assistant checks, not a classmate walkthrough. The observed clipped desktop navigation was subsequently corrected; the follow-up verification is linked in #13. An inaccessible external profile is reported as unverified rather than passed. Résumé dates and credentials remain source-attributed; no employer verification is implied.

## Repository and setup

[Portfolio repository and README](https://github.com/Jovandon9/IS117007-portfolio). Use Node 24:

```sh
npm ci
npm run docs:build
npm test
npm run docs:preview
```

VitePress uses base `/IS117007-portfolio/`; both layouts share one Vue component. GitHub Actions builds/tests before publication.

## Authorship and status

Codex drafted and implemented these accuracy and discoverability changes using existing repository evidence. Jovan's documented design-direction/requirements statement is retained; independent coding or new personal explanations are not invented. **The full career reflection remains private in Canvas and is not copied here.** Final Canvas submission has not been performed.

[Earlier website decisions](/guide/issue-changes) · [Research review #11](https://github.com/Jovandon9/IS117007-portfolio/issues/11) · [Archived proposal review #12](https://github.com/Jovandon9/IS117007-portfolio/issues/12).
