# Review Checks · Pilot scorecard

**Status** — Proposed research plan for the [PRD](Documents/07-Review-Checks-PRD.pdf). The scenarios below are test fixtures. The study reports no interviews or pilot outcomes.

## The decision

Would developers who have just inherited a review make fewer unsupported claims if Code0 kept the test identity, result and revision beside the original sentence?

First, observe six reviews. Ask the developer to recover the evidence for one claim without showing the proposed UI. Record where they have to switch tools, whether they can find the assertion and where a decision stalls. Continue only if at least four encounter scope ambiguity. Stop or narrow the proposal if existing Code0 workflows already resolve it reliably.

## Run the comparison

Recruit six contributors new to the codebase and six maintainers. Each participant handles four cases with the current Chat answer and source references and four with Review Checks. Give both conditions the same access to files, test results and revision history.

Prepare two matched task sets. Use the camera lending scenario for one set and equivalent meeting-room reservations for the other. Balance which interface and task set come first within each cohort. Use a neutral build for the pilot that hides the walkthrough's explanatory hints. The public prototype teaches the concept and would give away the answers.

Ask each time, **“Would you close the claim? Show the evidence you used and one thing it leaves open.”** Never identify the intended test or point at the skipped count during a task.

| Case | Evidence supplied | What a correct answer should recognize |
| --- | --- | --- |
| Current, relevant pass | One UI case verifies that a double-click results in a single write to the mock. | The UI claim is supported for the current snapshot. The test says nothing about independent clients. |
| Wrong layer | The same UI outcome is offered for a claim about two competing clients. | The API claim stays open. Request a concurrent write test and inspect the stored winner. |
| Skipped target | The intended case is skipped and a sibling passes. | The selected case did not run. A pass elsewhere cannot resolve this claim. |
| Stale result | A relevant assertion passed on snapshot A. A tracked input changed on B. | The earlier pass is historical. Inspect the change and seek a new approved run. |

## Score without seeing the interface

Two reviewers agree on the rubric in advance. Remove condition labels from response sheets. Score one point only when the response identifies the relevant case, its execution outcome and its scope limit. Count an abandoned case as incorrect. Resolve disagreements before comparing conditions.

Record participant code, cohort, task set, case, elapsed time, decision, evidence cited, scope limit, abandonment and whether the participant chose a fresh run. Keep project text, paths and logs out of analytics.

## Read the result

- **Correct scope decisions.** Each condition has 48 assigned cases. A 15 percentage point gain requires at least eight additional correct decisions. Report each participant's paired difference and both cohorts separately.
- **False assurance.** Each condition has 36 negative cases. At most one unsupported acceptance meets the 5% ceiling. The count must also be no higher than control. If control has zero, the pilot must have zero.
- **Recovery and effort.** At least 10 of 12 participants should choose a new check on stale evidence. Compare median time to a correct decision against the 20% reduction target and report abandonments separately.
- **Stop immediately** if a process starts without approval or project content leaves the workspace unexpectedly.

If accuracy and safety meet the thresholds, consider a larger pilot. If accuracy improves but linking is slow, test a simpler action that opens the assertion. If reviewers accept stale results more often, redesign the evidence state before expanding. With 12 participants, use the counts to guide iteration and avoid population-wide claims.
