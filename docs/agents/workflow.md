# Jefrry Team supplements (Herdr)

## Scope and delegation priority

Use this document only for explicit Team mode, as a supplement to `implementation.md` and the original installed Matt Pocock skills. The lead retains the original skill's process; existing implementation, TDD, review phases and native Codex subagents take priority. Preserve each original role, responsibility, order and completion gate. Herdr adds a missing capability, not a parallel copy or replacement of a role already supplied by the skill. Do not change upstream skill files. A delegated worker follows its assigned role and does not invoke the top-level router or dispatch duplicate workers.

All agents communicate with the user and report in Russian. Keep source code, domain vocabulary and proposed commit messages consistent with the repository conventions.

The user owns every commit. No agent stages, commits, pushes, switches branches, creates worktrees or modifies Git history. Preserve existing user changes. Build outputs and temporary evidence may be created by required checks; keep them out of source changes.

Before dispatching a Herdr worker, identify the uncovered capability, its scope and completion criterion. If the original skill already provides a role or check meeting that need, use it and do not spawn a duplicate. The lead announces which native stages and Herdr supplements will run. Default Team additions:

| Capability | Team behavior |
| --- | --- |
| Risky integration smoke check | Add an early public-boundary check to the original implementation stage when a risky SDK/API or browser assumption is not already covered. |
| Independent browser QA | Add Herdr `qa-tester` after the original review for user-facing behavior when the native workflow lacks independent acceptance testing covering the required criteria. |
| Separate Developer | Optional only when the original workflow has no dedicated implementer and context isolation or a distinct implementation assignment demonstrably helps. The lead may keep implementation in its own session; if it delegates, Developer executes the original implementation/TDD phase once. Never implement the same scope twice. |
| Standards and Spec review | Run the original `/code-review` and its native Codex subagents by default, in both modes. Existing Herdr Reviewer templates are available for an explicitly authorized alternate review transport only; never run them on top of the original reviewers or silently substitute them for a missing native capability. |

In this document, "Developer" means the single implementation owner (lead or delegated Developer) and "reviewers" means the original skill's independent review roles unless the user specifically authorizes an alternate transport. Other standalone skills follow `implementation.md` and their own instructions, not this Team workflow.

## Herdr runtime

For supplemental Herdr roles only, use the Herdr App's `hc` (herdr-core), not the separate Herdr TUI `herdr` CLI. Native Matt Pocock subagents remain native and need no Herdr preflight. Install or synchronize the project templates and Codex profiles with `herdr/setup-prompt.md`. Launch interactive Codex with `--no-daemon`. Read `hc --skill` during setup, after a version change, or when diagnosing an unfamiliar runtime problem; consult targeted `--help` only as needed. On Windows, resolve `hc` on PATH first; if absent, check `%LOCALAPPDATA%\Programs\herdr-core\hc.exe`.

Preflight only when a supplemental Herdr role is needed: verify `hc` connectivity, repo root, the required template/profile and current lead terminal using `hc ls`/`hc get`. Do not trust an inherited `HC_TERMINAL_ID` without checking it: it can refer to an old session or a different project. Use the verified lead ID explicitly with `--parent` and include it in the assignment. If the required role cannot run, report that blocker; do not silently switch modes or simulate it. Never restart the user's core, force a permission prompt, or disable sandboxing.

Use these live terminal names and template identifiers:

| Terminal name | Template | GPT-6.2 Sol effort | When used |
| --- | --- | --- | --- |
| `developer` | `jefrry-developer` | Medium | Optional, when a separate implementer fills a demonstrated gap. |
| `review-standards` | `jefrry-review-standards` | Low | Explicitly authorized alternate transport only. |
| `review-spec` | `jefrry-review-spec` | Medium | Explicitly authorized alternate transport only. |
| `qa-tester` | `jefrry-qa-tester` | Low | Missing independent browser QA. |

Each Herdr worker's template selects its own profile in `herdr/profiles/`; the lead and native skill subagents retain their Codex settings. The lead's model and effort are chosen by the user (Medium is a useful default if the lead implements; Low if it only orchestrates). Do not change global Codex settings or silently override worker profiles.

If the name is already in use, use a unique ticket-scoped suffix and preserve the role in the name. Example PowerShell invocation (resolve variables from the current run):

```powershell
& $hc run --bg --json --name qa-tester --parent $leadId --cwd $repo jefrry-qa-tester $task
```

Record the actual worker ID, check `first_message.sent` and, when exposed, `started`. A sent draft is not a running turn. If delivery is unconfirmed or `started=false`, inspect the worker's terminal. Only when the exact assignment is visibly an unsubmitted draft in your own worker's input, submit it once with `hc keys <id> enter`, then verify activity. Never resend blindly or press Enter on a trust/permission dialog. For follow-ups reuse the same idle worker with `hc send --wait <id> <task>` and apply the same delivery checks.

Collect reports with `hc wait`, `hc read`, and parent messages. In particular, reading the final report via `hc read --lines N <id>` is the normal alternative for read-only reviewers; do not ask the user to escalate a reviewer just to run `hc send`. Read the full report (increase the captured lines if needed), confirm ticket/revision and status, and never treat idle/done alone as PASS. One wait per tool call; a timeout is a check-in, not proof of failure. Surface genuine permissions or task blockers to the user. Avoid polling loops.

Tell the user when each real worker starts and finishes, including name, result and blocker. Reuse its session for corrections within the same ticket; do not reuse prior-ticket implementation or review context. Use `hc kill` and `hc rm` only on your own accepted worker terminals; leave unrelated agents and dev servers alone.

### Assignment and evidence

Send compact pointers, not copied specifications, full skill text, CLI manuals or repeated role instructions. Include only ticket/spec paths, revision/baseline pointer, changed files, applicable acceptance criteria or criterion IDs, relevant standards pointers, parent ID, and the concrete requested work. On rechecks send the new delta, affected criteria and previous finding/result references. Each role reads its own reference sections on demand. The lead checks reports and scope instead of reimplementing or repeating the workers' checks.

Maintain a small evidence ledger for the ticket: revision identifier (e.g. hash of the ticket delta, including new files), gate/axis or command, covered criteria and input files/config, result, evidence pointer, and worker start/end times. Record test URL/build and test configuration for browser results. Record token usage only if available; do not estimate it from time. Results can be reused only when the inputs and behavior they cover are unchanged. In doubt invalidate the result.

## 1. Prepare the ticket

Follow the original preparation in `implementation.md`, including dependency and baseline checks. Identify high-risk external integration, SDK, asynchronous lifecycle and browser-seam assumptions not covered by the original workflow; give the implementation owner their early smoke checks. For localized UI changes, point the implementation owner at `docs/local-development.md` and the established translation dictionaries.

Reuse the baseline from the original preparation. Do not capture the same diff again solely for Team. Record only the task-only delta and revision needed by each supplement.

Completion criterion: exact ticket/spec paths, confirmed blockers and acceptance criteria, allowed change scope, baseline and applicable validation checks are known.

## 2. Implement

Run the original implementation and `/tdd` phase through the existing implementation owner. If a separate Developer is justified, dispatch it with a compact assignment to execute that phase once, preserving the original engineering method; the lead retains review and completion. Do not automatically create a Developer just because Team is selected. Use agreed seams and existing tests/check scripts, preserve original skill checks and record exact revisions/results for reuse. Do not have the lead or reviewers duplicate them. If no test suite exists, report that rather than claiming success. Distinguish pre-existing failures from regressions and ask before fixing unrelated failures.

Before the first review, verify risky integrations at their public boundary with the real SDK/API or a safe equivalent contract test, not only a stub that assumes its behavior. Developer may use a narrow automated Playwright smoke check for these integration risks (not broad UX/acceptance QA). Follow `browser-checks.md` for network isolation and the analytics recipe. Reuse the same scenario for independent QA; a passing Developer smoke test does not replace QA. For an unavailable required integration, report BLOCKED rather than deferring the risk to final QA as an assumed pass.

Completion criterion: the original implementation gate passes, modified files and check outcomes are attributable to this ticket, and any required integration smoke checks have evidence. Do not proceed on a blocked or incomplete implementation.

## 3. Independent review

Run the original `/code-review` skill as described in `implementation.md`, with its original native independent review roles and required prompt contents. On the initial uncommitted ticket delta give them the recorded baseline, exact ticket-only diff (including new/deleted files), standards and spec references the skill requires. Do not create additional Herdr reviewers for these same axes. If the user expressly selects Herdr as the review transport, use its existing read-only templates for the original axes instead of native instances, never both. This is an opt-in execution transport, not an automatic Team supplement. `git diff HEAD` alone is not sufficient if pre-existing changes or untracked files exist.

Both reviewers report independently and do not edit. Mandatory fixes: correctness/regression defects, missing or incorrect requirements, unapproved scope expansion, and violations of documented coding standards/code style (including lint failures confirmed separately). Heuristic improvements are non-blocking suggestions. Keep findings separated by axis.

Completion criterion: both axes independently account for the current delta, including any still-valid earlier findings; all mandatory findings are resolved. QA starts only after this gate passes.

## 4. QA

After the original review, identify any missing independent browser acceptance coverage for UI or user-observable behavior. If the native workflow already supplies independent QA with equivalent coverage, retain that role and do not duplicate it. Otherwise dispatch `qa-tester` for the uncovered checklist and regression scenarios. It may inspect the code, use the browser and run the project's commands but must not edit source, configuration or tickets. First verify that `http://127.0.0.1:3000/` responds with this project and reflects current changes. Reuse it if correct. Otherwise start `pnpm dev` in the same repository and wait for readiness; if port 3000 belongs to another application, report the conflict, do not stop it. Leave the dev server running after QA (a Herdr dev-server terminal started by QA must be explicitly outliving its QA parent). Local dev-generated artifacts are allowed; do not send real analytics events or mutate production data during testing.

Prefer the configured Playwright MCP and short deterministic scenarios in fresh isolated browser contexts. Follow `browser-checks.md` when relevant. Independently execute applicable acceptance criteria, regression scenarios, browser console, RU/EN when affected, and mobile/desktop when layout is affected. Reuse Developer's scenario and safe test artifact, not its verdict. Batch related assertions in one scenario rather than repeatedly reopening the same page. Report concrete actions, revision, URL/build, test configuration and observed outcomes. If browser access, network, server or a required environment is unavailable, report `BLOCKED` and mark affected criteria unverified. For a genuinely non-user-facing task, skip QA with a specific reason and record the skip.

Completion criterion: every applicable acceptance criterion has actual passing evidence, or its blocker is explicitly reported. A skipped QA gate requires a documented reason.

## 5. Correction loop and completion

Return corrections to the existing implementation owner with exact mandatory findings and reproduction evidence. After the fix, capture the delta since the last reviewed revision and invalidate ledger entries affected by it. Run targeted checks for the fix; rerun expensive build/full checks when required by the original skill or needed for valid final evidence. Retain the original independent reviewer axes and follow their recheck requirements; use prior unaffected evidence and scoped deltas where sufficient. Reopen full review if the delta is broad, shared behavior changed, attribution is uncertain, or an earlier verdict cannot be reused. QA reruns impacted scenarios and related regressions after review; rerun broader QA if impact is uncertain. Use at most three correction cycles for Team's supplemental feedback before reporting the remaining blocker. Do not reuse stale browser results or treat an unverified criterion as passed.

Final gate: the final revision must have passing `pnpm lint`, `pnpm typecheck`, applicable existing tests and `pnpm generate` when build/prerender behavior is affected or the ticket requires it. Reuse results only when their inputs match; run each missing/invalidated full check once on the final candidate (including any full-build check before final QA if QA needs its artifact). Confirm both review axes and QA coverage for the final revision. If a check fails, route the failure through the remaining correction budget. If any required problem or verification remains incomplete, report the blocker and leave unverified boxes unchecked.

Complete the original task using `implementation.md` only after all applicable original and supplemental gates pass. Return a concise Russian summary including both review axes, QA or its reasoned skip, final checks, reused evidence, correction count, observed stage durations where available, limitations and proposed commit message. Identify which Herdr supplements actually ran; the user commits manually.

## Worker report contract

Return a terminal report in Russian with ticket ID, revision, role/axis, `PASS`/`FAIL`/`BLOCKED`, covered criteria, commands and actual outcomes, evidence, mandatory findings vs optional suggestions, remaining blockers, and reused results with reason. Keep it concise. Writable workers may notify the verified parent via `hc send`; read-only reviewers normally return their report for `hc read` without permission escalation. Leave the final report visible and remain available for follow-up. The lead reads the actual report before accepting it.
