## Agent skills

### Issue tracker

Локальные Markdown-файлы. См. docs/agents/issue-tracker.md.

### Triage labels

Стандартные статусы. См. docs/agents/triage-labels.md.

### Domain docs

Единый контекст: GLOSSARY.md и docs/adr/.
См. docs/agents/domain.md.

### Implementation modes

For `/implement`, read `docs/agents/implementation.md`. Default (or explicit `standard`): run the original Matt Pocock process, including its native subagents. Explicit `team`: keep that process and its native roles, then add only missing capabilities through the Herdr workflow in `docs/agents/workflow.md`. A delegated worker follows its assigned role, not the top-level mode router.

For standalone `/implement-spec`, `/diagnosing-bugs`, `/code-review` or `/tdd`, read the compatibility section of `docs/agents/implementation.md`. Planning skills are unaffected.

Git commits are performed manually by the user. Leave changes unstaged and suggest a commit message; this project rule overrides any skill's automatic commit instructions.
