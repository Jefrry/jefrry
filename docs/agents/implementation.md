# Implementation modes

## Select the mode before implementation

The original installed Matt Pocock `implement` skill is the source of truth for the implementation process. These are project-level arguments to that same skill, not separate skills or modifications to the upstream files.

| Request | Mode |
| --- | --- |
| `/implement standard` | Standard: original skill workflow. |
| `/implement team` | Team: original skill workflow plus the distinct capabilities in `workflow.md`. |
| `/implement` without a mode | Standard. |

Recognize the same arguments in a `$implement` invocation or an explicit natural-language request for the corresponding mode. Announce the selected mode in one line before starting. Never switch modes or add a Herdr team silently. If the task would benefit from Team, explain why and offer it; Standard is still valid when the user chooses it. For a decomposed feature, implement one ready ticket at a time.

## Standard (also the foundation of Team)

1. Read the actual installed `implement` skill and follow it, including referenced skills (`tdd`, `code-review`) and their original roles, order, gates and native Codex subagents. Do not copy upstream instructions into the project or invent parallel role definitions. Use the original review axes and findings format. In Standard, do not preflight Herdr, dispatch Herdr workers or load its workflow.
2. Read the applicable ticket/spec, dependency tickets, tracker conventions and domain docs. Confirm blockers and unresolved decisions before implementation. If no separate ticket exists for a small well-scoped request, use the requirements already agreed with the user. Respect existing test seams; do not install a new framework without approval.
3. Before editing, record the current branch, HEAD, status and pre-existing changes, including untracked files. Preserve enough private baseline evidence to identify the task-only delta. Ask before overlapping earlier user edits. No staging, committing, pushing, branch switching or history changes by agents (see `AGENTS.md`).
4. Perform the original implementation, test-first where possible, required automated checks and original independent code review. Adapt the review input to the actual task-only, uncommitted delta (including new/deleted files), rather than blindly using the committed-range `git diff <ref>...HEAD`. Give the original native Standards and Spec reviewers the baseline, relevant source and specification required by the skill. Preserve both axes; do not run a second, equivalent set of Herdr reviewers. If a necessary native review capability is unavailable, state the blocker and ask before adopting another review mechanism.
5. Address mandatory findings and verify applicable requirements. Run the tests and browser checks required by the spec or user; mark unverified requirements accurately. In Team, complete the supplemental gates in `workflow.md` before finalizing.
6. Only mark verified ticket criteria and add the completion comment according to the existing tracker convention after all required checks pass. Preserve user changes, leave intended changes unstaged and report checks, limitations and proposed commit message in Russian. The user performs the commit manually.

## Compatibility with standalone skills

Use the installed skill's own workflow unless there is a concrete conflict with the project's Git policy or an explicitly chosen mode. Warn before a conflicting action; do not silently override the skill or assume approval permits Git changes.

| Skill | Specific consideration |
| --- | --- |
| `/implement-spec` | Its integration branch, worktrees, parallel implementers and merges conflict with the manual-commit, one-ticket workflow. Explain the conflict and offer ticket-by-ticket `/implement`; no automatic Git operations. |
| `/diagnosing-bugs` | Its native diagnostic and repair workflow remains intact, but it does not automatically add the Team QA gate. Warn if independent QA was expected. |
| `/code-review` | Default committed-range diff can omit uncommitted work. Explain and adapt the reviewed scope to the actual baseline when requested; preserve native review axes. |
| `/tdd` | Runs its original test-first workflow; it does not automatically add Team QA. Internal TDD during `/implement` is normal and needs no warning. |

Other planning, documentation, research and diagnostic skills continue to use their original instructions and delegation. Team is never implicitly applied to them.
