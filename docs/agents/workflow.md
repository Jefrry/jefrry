# Jefrry implementation workflow (Herdr)

## Scope and compatibility

This procedure applies to an explicit `/implement` request for one Jefrry ticket. Use the original Matt Pocock skills as references; adapt the execution and review steps here without editing their installed files. The current lead session is the orchestrator. Delegated workers execute only their assigned role, even when they read `AGENTS.md` or use `/tdd` internally.

All agents communicate with the user and report in Russian. Keep source code, domain vocabulary and proposed commit messages consistent with the repository conventions.

The user owns every commit. No agent stages, commits, pushes, switches branches, creates worktrees or modifies Git history. Preserve existing user changes. Build outputs and temporary evidence may be created by required checks; keep them out of source changes.

Only `/implement` automatically uses this team. Before a standalone incompatible skill runs, describe its specific conflict and obtain confirmation:

| Skill | Conflict |
| --- | --- |
| `/implement-spec` | Its integration branch, worktrees, parallel implementers and merges conflict with the one-ticket, manual-commit workflow. Do not execute those Git operations; offer `/implement` ticket by ticket. |
| `/diagnosing-bugs` | It can modify code directly without the independent review and QA gates. Offer to diagnose first and implement a ticket through the team. |
| `/code-review` | Its default committed-range diff omits uncommitted changes, and its own subagent dispatch is separate from Herdr. Offer the two Herdr review roles with the ticket baseline instead. |
| `/tdd` | Standalone implementation does not have the team gates. The Developer's internal `/tdd` is supported and needs no warning. |

For other standalone skills, warn only if their actual instructions conflict with this workflow or the Git policy. Planning, documentation and research skills are not automatically routed through the implementation team. Confirmation to use another skill does not authorize Git actions or bypass permissions.

## Herdr runtime

Use the Herdr App's `hc` (herdr-core), not the separate Herdr TUI `herdr` CLI and not Codex's built-in subagents. Install or synchronize the project templates and Codex profiles with `herdr/setup-prompt.md`. Launch interactive Codex with `--no-daemon`. Read `hc --skill` during setup, after a version change, or when diagnosing an unfamiliar runtime problem; consult targeted `--help` only as needed. On Windows, resolve `hc` on PATH first; if absent, check `%LOCALAPPDATA%\Programs\herdr-core\hc.exe`.

Preflight: verify `hc` connectivity, the repo root, four templates via `hc templates`, and the current lead terminal using `hc ls`/`hc get`. Do not trust an inherited `HC_TERMINAL_ID` without checking it: it can refer to an old session or a different project. Use the verified lead ID explicitly with `--parent` and include it in the assignment. If the correct terminal, templates, profiles or required permissions are unavailable, report the blocker rather than silently substituting in-process agents. Never restart the user's core, force a permission prompt, or disable sandboxing.

Use these live terminal names and template identifiers:

| Terminal name | Template | GPT-6.2 Sol effort |
| --- | --- | --- |
| `developer` | `jefrry-developer` | Medium |
| `review-standards` | `jefrry-review-standards` | Low |
| `review-spec` | `jefrry-review-spec` | Medium |
| `qa-tester` | `jefrry-qa-tester` | Low |

Each worker's template selects its own profile in `herdr/profiles/`; the lead's model and effort are chosen by the user (Low is recommended for routine orchestration). Do not change global Codex settings or silently override worker profiles. If a complex task needs a different model or effort, propose a role-specific change to the user.

If the name is already in use, use a unique ticket-scoped suffix and preserve the role in the name. Example PowerShell invocation (resolve variables from the current run):

```powershell
& $hc run --bg --json --name developer --parent $leadId --cwd $repo jefrry-developer $task
```

Record the actual worker ID, check `first_message.sent` and, when exposed, `started`. A sent draft is not a running turn. If delivery is unconfirmed or `started=false`, inspect the worker's terminal. Only when the exact assignment is visibly an unsubmitted draft in your own worker's input, submit it once with `hc keys <id> enter`, then verify activity. Never resend blindly or press Enter on a trust/permission dialog. For follow-ups reuse the same idle worker with `hc send --wait <id> <task>` and apply the same delivery checks.

Collect reports with `hc wait`, `hc read`, and parent messages. In particular, reading the final report via `hc read --lines N <id>` is the normal alternative for read-only reviewers; do not ask the user to escalate a reviewer just to run `hc send`. Read the full report (increase the captured lines if needed), confirm ticket/revision and status, and never treat idle/done alone as PASS. One wait per tool call; a timeout is a check-in, not proof of failure. Surface genuine permissions or task blockers to the user. Avoid polling loops.

Tell the user when each real worker starts and finishes, including name, result and blocker. Reuse its session for corrections within the same ticket; do not reuse prior-ticket implementation or review context. Use `hc kill` and `hc rm` only on your own accepted worker terminals; leave unrelated agents and dev servers alone.

### Assignment and evidence

Send compact pointers, not copied specifications, full skill text, CLI manuals or repeated role instructions. Include only ticket/spec paths, revision/baseline pointer, changed files, applicable acceptance criteria or criterion IDs, relevant standards pointers, parent ID, and the concrete requested work. On rechecks send the new delta, affected criteria and previous finding/result references. Each role reads its own reference sections on demand. The lead checks reports and scope instead of reimplementing or repeating the workers' checks.

Maintain a small evidence ledger for the ticket: revision identifier (e.g. hash of the ticket delta, including new files), gate/axis or command, covered criteria and input files/config, result, evidence pointer, and worker start/end times. Record test URL/build and test configuration for browser results. Record token usage only if available; do not estimate it from time. Results can be reused only when the inputs and behavior they cover are unchanged. In doubt invalidate the result.

## 1. Prepare the ticket

Read `issue-tracker.md`, the selected ticket, its relevant `spec.md` sections, dependency tickets, `GLOSSARY.md` and relevant ADRs (per `domain.md`). Check that each dependency is complete: every acceptance checkbox is checked and completion is documented. Otherwise stop and report the unmet dependencies. Resolve ambiguous scope, missing information and unapproved test seams with the user before implementation. Identify high-risk external integration, SDK, asynchronous lifecycle and browser-seam assumptions; give Developer their early smoke checks. For localized UI changes, point Developer at `docs/local-development.md` and the established translation dictionaries.

Capture a private working-tree baseline before dispatch: HEAD SHA, current branch, `git status --porcelain=v1 -uall`, and tracked staged/unstaged changes. Record paths and hashes of existing untracked changes; capture pre-existing dirty file content only where necessary for ticket attribution, in a private temporary location. Never include secrets in reports. Store enough information to distinguish the ticket's exact delta from the user's existing changes without staging, reverting or committing anything. If implementation would overlap prior user edits, ask before proceeding.

Completion criterion: exact ticket/spec paths, confirmed blockers and acceptance criteria, allowed change scope, baseline and applicable validation checks are known.

## 2. Implement

Dispatch `developer` with the compact assignment. Developer uses the original `/tdd` and `/implement` engineering method at agreed seams, excluding those skills' review/commit dispatch steps. A new test framework requires user approval. Check `package.json` for actual scripts; run applicable existing tests and targeted checks during development (changed-file ESLint, typecheck when relevant). After the initial implementation run the required lint/typecheck and applicable build check before review; record the exact revision and results. Do not have the lead or reviewers duplicate them. If no test suite exists, report that rather than claiming success. Distinguish pre-existing failures from regressions and ask before fixing unrelated failures.

Before the first review, verify risky integrations at their public boundary with the real SDK/API or a safe equivalent contract test, not only a stub that assumes its behavior. Developer may use a narrow automated Playwright smoke check for these integration risks (not broad UX/acceptance QA). Follow `browser-checks.md` for network isolation and the analytics recipe. Reuse the same scenario for independent QA; a passing Developer smoke test does not replace QA. For an unavailable required integration, report BLOCKED rather than deferring the risk to final QA as an assumed pass.

Completion criterion: actual ticket changes are present; Developer has reported modified files, acceptance-criterion evidence and check outcomes. Review that the delta is attributable to this ticket. Do not proceed on a blocked or incomplete implementation.

## 3. Independent review

On the initial uncommitted ticket delta, start both reviewer instances concurrently. Give them pointers to the recorded baseline and exact ticket-only delta (including new/deleted files), standards sources and relevant ticket/spec sections, not a pasted smell list. Each reviewer reads the original `/code-review` skill for its assigned axis; reviewers must be read-only and must not dispatch other agents. `git diff HEAD` alone is not sufficient if pre-existing changes or untracked files exist.

Both reviewers report independently and do not edit. Mandatory fixes: correctness/regression defects, missing or incorrect requirements, unapproved scope expansion, and violations of documented coding standards/code style (including lint failures confirmed separately). Heuristic improvements are non-blocking suggestions. Keep findings separated by axis.

Completion criterion: both axes independently account for the current delta, including any still-valid earlier findings; all mandatory findings are resolved. QA starts only after this gate passes.

## 4. QA

For UI or user-observable behavior changes, dispatch `qa-tester` with the exact acceptance checklist and the relevant regression scenarios. It may inspect the code, use the browser and run the project's commands but must not edit source, configuration or tickets. First verify that `http://127.0.0.1:3000/` responds with this project and reflects current changes. Reuse it if correct. Otherwise start `pnpm dev` in the same repository and wait for readiness; if port 3000 belongs to another application, report the conflict, do not stop it. Leave the dev server running after QA (a Herdr dev-server terminal started by QA must be explicitly outliving its QA parent). Local dev-generated artifacts are allowed; do not send real analytics events or mutate production data during testing.

Prefer the configured Playwright MCP and short deterministic scenarios in fresh isolated browser contexts. Follow `browser-checks.md` when relevant. Independently execute applicable acceptance criteria, regression scenarios, browser console, RU/EN when affected, and mobile/desktop when layout is affected. Reuse Developer's scenario and safe test artifact, not its verdict. Batch related assertions in one scenario rather than repeatedly reopening the same page. Report concrete actions, revision, URL/build, test configuration and observed outcomes. If browser access, network, server or a required environment is unavailable, report `BLOCKED` and mark affected criteria unverified. For a genuinely non-user-facing task, skip QA with a specific reason and record the skip.

Completion criterion: every applicable acceptance criterion has actual passing evidence, or its blocker is explicitly reported. A skipped QA gate requires a documented reason.

## 5. Correction loop and completion

The lead dispatches corrections to the existing Developer with exact mandatory findings and reproduction evidence. After the fix, capture the delta since the last reviewed revision and invalidate ledger entries affected by it. Developer runs targeted checks for the fix; rerun expensive build/full checks only when needed to establish valid final evidence. Both reviewers independently recheck the changed delta and affected criteria (not the whole original diff); an unaffected axis may confirm the scope and carry forward its prior verdict with a reason. Reopen full review if the delta is broad, shared behavior changed, attribution is uncertain, or an earlier verdict cannot be reused. QA reruns impacted scenarios and related regressions after review; rerun broader QA if the impact is uncertain. Use at most three correction cycles after initial implementation. Do not reuse stale browser results or treat an unverified criterion as passed.

Final gate: the final revision must have passing `pnpm lint`, `pnpm typecheck`, applicable existing tests and `pnpm generate` when build/prerender behavior is affected or the ticket requires it. Reuse results only when their inputs match; run each missing/invalidated full check once on the final candidate (including any full-build check before final QA if QA needs its artifact). Confirm both review axes and QA coverage for the final revision. If a check fails, route the failure through the remaining correction budget. If any required problem or verification remains incomplete, report the blocker and leave unverified boxes unchecked.

Only after all applicable gates pass, mark verified acceptance criteria in the ticket and add a dated completion comment under `## Comments` summarizing review/QA and checks. Retain the existing tracker status vocabulary; completion is the checked criteria plus completion comment. Do not mark unrelated tickets or change the spec. Verify the final working tree preserves unrelated user changes. Return a concise Russian summary including both review axes, QA, final checks, reused evidence or skipped checks and reasons, correction count, observed stage durations where available, any limitations and proposed commit message. Leave intended working-tree edits unstaged. The user commits manually.

## Worker report contract

Return a terminal report in Russian with ticket ID, revision, role/axis, `PASS`/`FAIL`/`BLOCKED`, covered criteria, commands and actual outcomes, evidence, mandatory findings vs optional suggestions, remaining blockers, and reused results with reason. Keep it concise. Writable workers may notify the verified parent via `hc send`; read-only reviewers normally return their report for `hc read` without permission escalation. Leave the final report visible and remain available for follow-up. The lead reads the actual report before accepting it.
