# Code0 product study · What did the test actually check?

**Govind Shamsher Mishra** · Product Management Intern challenge · Frigga Cloud

**[Read the 20-page study](https://govindmishra2083.github.io/Code0-PM-Submission/Code0-Product-Study.pdf)** · **[Try Review Checks](https://govindmishra2083.github.io/Code0-PM-Submission/)** · [Public repository explored](https://github.com/Automattic/mongoose/tree/9.13.6)

A developer double-clicks **Check out**. One request goes through. Can two people in different browsers still borrow the same camera?

The focused UI test passed, and six other cases were skipped. That result explains what happened in one form. The two-browser question needed a separate check against MongoDB. A reviewer returning to a long AI conversation has to reconstruct that distinction.

**Recommendation** — Pilot Review Checks in Code0 Chat. Let a developer attach one sentence to a named test, inspect the assertion and record what the result establishes. If a tracked file changes, keep the earlier decision visible and ask for a fresh check.

## Try it in two minutes

1. [Open the prototype](https://govindmishra2083.github.io/Code0-PM-Submission/). Compare the two test tabs, then choose **Find a test for this claim**.
2. Select **Approve and run once**. Decide whether the result supports the double-click claim. Add a note about what the mock API leaves open.
3. Save the decision and select **Simulate file change**. Review and rerun with **Selected test skipped**. Can you still see the earlier decision? Does it count as current evidence?

[![Review Checks showing the selected assertion, one pass, six skipped tests and a reviewer’s scope note](preview/review-checks.png)](https://govindmishra2083.github.io/Code0-PM-Submission/)

The prototype simulates all runs. It executes no project code and keeps notes in the current tab until reset or reload. For offline use, open [the HTML file](Review-Checks-Prototype.html) after downloading the repository.

## Submission guide

The [complete PDF](Code0-Product-Study.pdf) has clickable contents and sources. Each standalone document below includes the evidence notes and session record.

| Document | Decision or question | Study pages |
| --- | --- | --- |
| [Product experience report](Documents/01-Experience-report.pdf) | How did Code0 help trace a Mongoose write when the index was empty? | 2–3 |
| [12 ranked opportunities](Documents/02-Opportunities.pdf) | Which problems justify the integration effort? | 4 |
| [Five Code0 examples](Documents/03-Usage-reflection.pdf) | What did the tool suggest, what was checked and what changed? | 5–6 |
| [Proposal 1 · Review Checks](Documents/04-Review-Checks.pdf) | Preserve the link between a claim and its evidence. | 7 |
| [Proposal 2 · Destination preview](Documents/05-Destination-preview.pdf) | Detect an unsuitable output folder before drafting a review. | 8 |
| [Proposal 3 · Version-aware examples](Documents/06-Version-aware-examples.pdf) | Flag a dependency option that a suggested snippet needs. | 9 |
| [Review Checks PRD](Documents/07-Review-Checks-PRD.pdf) | Personas, flow diagrams, four wireframes, requirements, acceptance tests, metrics and six-week roadmap. | 10–17 |
| [Reproduction guide](checks/README.md) | Which findings can a reviewer reproduce independently? | 18–20 |

## Why this feature first?

Review Checks scores 23/25 under the study's impact and feasibility model. Destination preview scores 22 and version-aware examples score 21. If matching a single Vitest case proves harder than expected, Review Checks drops to 21. In that case, ship Destination preview first and keep the evidence workflow in discovery.

The proposed [pilot scorecard](Pilot.md) asks whether developers make more accurate decisions about test scope. Faster reviews only help if unsupported conclusions stay at or below the baseline. These are proposed decision criteria. No participant outcomes have been measured.

## Evidence and limits

The public codebase was [Automattic/mongoose at commit afe43c4](https://github.com/Automattic/mongoose/tree/afe43c422f9fd707ebeb02faf25b989c9d7ef02f). Kitroom supplied a concrete lending scenario. Its application source is outside this submission.

The [Code0 extension](https://marketplace.visualstudio.com/items?itemName=frigga.code0) supported an early design review and a separate Mongoose investigation. The latter used a tagged checkout and file reads after the index reported zero repositories. The study makes no claims about the quality of graph navigation in that state. Codex assisted with research, drafting, implementation of the prototype and verification.

The [two runnable probes](checks/) isolate a version-specific update option. The [focused Vitest record](checks/vitest-summary.json) shows why the scope of a test matters. A single case study can motivate a pilot. It cannot tell us how common this problem is across Code0 users.
