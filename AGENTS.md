## Agent skills

### Issue tracker

Локальные Markdown-файлы. См. docs/agents/issue-tracker.md.

### Triage labels

Стандартные статусы. См. docs/agents/triage-labels.md.

### Domain docs

Единый контекст: GLOSSARY.md и docs/adr/.
См. docs/agents/domain.md.

### Agent workflow (Herdr)

For `/implement`, the current lead agent must orchestrate named Codex CLI workers through Herdr, following `docs/agents/workflow.md`. A worker receiving a delegated role follows its role instead; it does not orchestrate other agents.

For standalone `/implement-spec`, `/diagnosing-bugs`, `/code-review` or `/tdd`, read the compatibility section of that workflow and warn the user before proceeding with a conflicting workflow. Planning skills are unaffected. Internal `/tdd` during delegated implementation is part of the supported workflow.

Git commits are performed manually by the user. Leave changes unstaged and suggest a commit message; this project rule overrides any skill's automatic commit instructions.
