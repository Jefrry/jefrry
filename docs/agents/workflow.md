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

Use the Herdr App's `hc` (herdr-core), not the separate Herdr TUI `herdr` CLI and not Codex's built-in subagents. The role templates in `herdr/templates/` are the source of truth; install them with the instructions in `herdr/setup-prompt.md` before the first run. Launch interactive Codex with `--no-daemon`, never `codex exec` for these roles. Read `hc --skill` and command help for the installed version. On Windows, resolve `hc` on PATH first; if absent, check the installed `%LOCALAPPDATA%\Programs\herdr-core\hc.exe`. Do not guess terminal IDs or use an unrelated user's terminal.

Preflight: verify the current `HC_TERMINAL_ID`, `hc` connectivity, repository root, and the three templates via `hc templates`. If the core, templates or required permissions are unavailable, report the blocker instead of silently substituting in-process agents. Never restart the user's core, force a blocked permission prompt, or disable sandboxing. Use the user's approved Codex CLI configuration and model; do not alter global config.

Use these live terminal names and template identifiers:

| Terminal name | Template |
| --- | --- |
| `developer` | `jefrry-developer` |
| `review-standards` | `jefrry-code-reviewer` |
| `review-spec` | `jefrry-code-reviewer` |
| `qa-tester` | `jefrry-qa-tester` |

If the name is already in use, use a unique ticket-scoped suffix and preserve the role in the name. Start the roles with the repository root as `--cwd`, an exact assignment and the parent address. Example PowerShell invocation (replace variables with the current values):

```powershell
& $hc run --bg --json --name developer --cwd $repo jefrry-developer $task
```

Verify the actual terminal ID and `first_message.sent` before considering the task dispatched. If delivery fails, inspect the terminal and report any permission or trust prompt; never blindly resend. Record the IDs. Use `hc get`, `hc wait`, `hc wait --children all`, `hc read` and parent messages to collect results. One wait per tool call; a wait timeout is a check-in, not proof of failure. Do useful work or wait again after checking reports, without polling loops. For a follow-up to an idle worker, use `hc send --wait <id> <task>` and verify the new result. If the worker blocks on permission, surface it to the user rather than bypassing it.

Tell the user when each real worker starts and finishes, including its name, result and relevant blocker. A terminal reporting idle/done is not enough: collect the worker's actual structured result. Use `hc kill` and `hc rm` only on your own finished/accepted worker terminals; leave unrelated agents and dev servers alone. Keep workers available for correction cycles until the result is accepted.

## 1. Prepare the ticket

Read `issue-tracker.md`, the selected ticket, its `spec.md`, its dependency tickets, `GLOSSARY.md` and relevant ADRs (per `domain.md`). Check that each dependency is complete: every acceptance checkbox is checked and completion is documented. Otherwise stop and report the unmet dependencies. Resolve ambiguous scope, missing information and unapproved test seams with the user before implementation.

Capture a private working-tree baseline before dispatch: HEAD SHA, current branch, `git status --porcelain=v1 -uall`, and tracked staged/unstaged changes. Record paths and hashes of existing untracked changes; capture pre-existing dirty file content only where necessary for ticket attribution, in a private temporary location. Never include secrets in reports. Store enough information to distinguish the ticket's exact delta from the user's existing changes without staging, reverting or committing anything. If implementation would overlap prior user edits, ask before proceeding.

Completion criterion: exact ticket/spec paths, confirmed blockers and acceptance criteria, allowed change scope, baseline and applicable validation checks are known.

## 2. Implement

Dispatch `developer` with pointers to the ticket/spec, allowed scope, agreed seams, baseline and parent terminal ID. Read the original `/implement` and `/tdd` instructions for the engineering method; this workflow replaces their automatic review, dispatch and commit steps. Developer uses test-first slices where the existing infrastructure and agreed seams allow. A new test framework requires user approval. The Developer checks `package.json` for actual scripts, runs `pnpm lint` and `pnpm typecheck`, and `pnpm generate` when build/prerender behavior is affected. Run applicable existing tests; if no test suite exists, state that rather than claiming success. Separate pre-existing failures from ticket regressions using baseline evidence; ask before fixing unrelated failures.

Completion criterion: actual ticket changes are present; Developer has reported modified files, acceptance-criterion evidence and check outcomes. Review that the delta is attributable to this ticket. Do not proceed on a blocked or incomplete implementation.

## 3. Independent review

On the current uncommitted ticket delta, start both reviewer instances concurrently, one with `axis: Standards`, one with `axis: Spec`. Use the original `/code-review` skill as the review reference, including its complete smell baseline and distinction between hard requirements and judgment calls. Give each reviewer the recorded baseline and exact ticket-only delta (including new/deleted files). `git diff HEAD` alone is not sufficient if pre-existing changes or untracked files exist. Provide repo standards sources, if any, to Standards and the ticket/spec paths to Spec. Reviewers must have no write permission for source files and must not invoke `/code-review` as a dispatcher; the lead is the dispatcher.

Both reviewers report independently and do not edit. Mandatory fixes: correctness/regression defects, missing or incorrect requirements, unapproved scope expansion, and violations of documented coding standards/code style (including lint failures confirmed separately). Heuristic improvements are non-blocking suggestions. Keep findings separated by axis.

Completion criterion: both axes report on the current delta; all mandatory findings are resolved. QA starts only after this gate passes.

## 4. QA

For UI or user-observable behavior changes, dispatch `qa-tester` with the exact acceptance checklist and the relevant regression scenarios. It may inspect the code, use the browser and run the project's commands but must not edit source, configuration or tickets. First verify that `http://127.0.0.1:3000/` responds with this project and reflects current changes. Reuse it if correct. Otherwise start `pnpm dev` in the same repository and wait for readiness; if port 3000 belongs to another application, report the conflict, do not stop it. Leave the dev server running after QA (a Herdr dev-server terminal started by QA must be explicitly outliving its QA parent). Local dev-generated artifacts are allowed; do not send real analytics events or mutate production data during testing.

Use a real available browser tool. Check applicable acceptance criteria, related regression scenarios, browser console, RU/EN when affected, and mobile/desktop when layout is affected. Report concrete actions and observed outcomes; do not infer success from code inspection. If Firefox/Chrome, browser access, network, server or a required environment is unavailable, report `BLOCKED` and mark affected criteria unverified. For a genuinely non-user-facing task, skip QA with a specific reason and record the skip.

Completion criterion: every applicable acceptance criterion has actual passing evidence, or its blocker is explicitly reported. A skipped QA gate requires a documented reason.

## 5. Correction loop and completion

The orchestrator owns the result and dispatches corrections to Developer, rather than editing the implementation itself. Pass exact mandatory findings and reproduction evidence. Re-run applicable automated checks and both independent review axes on the changed delta, then QA when behavior is affected. Use at most three correction cycles after the initial implementation. If any mandatory problem or required verification remains incomplete, stop, summarize the blocker and leave unverified acceptance boxes unchecked. Never represent a blocked or skipped required check as passed.

Only after all applicable gates pass, mark verified acceptance criteria in the ticket and add a dated completion comment under `## Comments` summarizing review/QA and checks. Retain the existing tracker status vocabulary; completion is the checked criteria plus completion comment. Do not mark unrelated tickets or change the spec. Verify the final working tree preserves unrelated user changes. Return a Russian summary including Developer, both review axes, QA, checks, any limitations and the proposed commit message. Leave Git unchanged beyond the intended unstaged working-tree edits. The user commits manually.

## Worker report contract

Send the lead a report via `hc send <parent-id>` once the task is done or blocked. Always include role/axis, ticket ID, `PASS`, `FAIL`, or `BLOCKED`, evidence, changes/commands and actual outcomes (as applicable), mandatory findings versus optional suggestions, and open issues. If a detailed report is too long, write it to an approved private temporary path and send the path; read-only reviewers can report directly in the terminal if writing is not permitted. The lead reads the actual report and validates the completion criterion before accepting it.
