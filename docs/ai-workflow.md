# AI-Assisted Development

## Operating Loop

```mermaid
flowchart LR
    A[Requirement] --> B[Plan + Criteria]
    B --> C[Small Diff]
    C --> D[Tests + Preview]
    D --> E{Review Passed?}
    E -->|Revise| C
    E -->|Yes| F[Commit + Push main]
    F --> G{CI Passed?}
    G -->|No| C
    G -->|Yes| H[Explicit HA Install]
```

Start a new agent session from the repository root. Ask it to read AGENTS.md and the relevant docs. Keep context in code, issues and accepted docs rather than chat history. Ask for evidence, not confidence.

## Project Skills

The reusable procedures live in `.agents/skills/<name>/SKILL.md`, following the [Agent Skills specification](https://agentskills.io/specification). OpenCode discovers project skills there; start it from the repository root. Ask by skill name (or use `@skill-id` in OpenCode versions that support that syntax). If discovery is unavailable, explicitly ask the agent to read the corresponding SKILL.md.

| Skill | Example request |
| --- | --- |
| [grill](../.agents/skills/grill/SKILL.md) | Use grill. I want a more compact room card. |
| [implement-change](../.agents/skills/implement-change/SKILL.md) | Use implement-change for the approved compact layout. |
| [review-change](../.agents/skills/review-change/SKILL.md) | Use review-change on the current uncommitted diff. |
| [commit-push](../.agents/skills/commit-push/SKILL.md) | Use commit-push. Commit and push the reviewed change to main. |

The skills are independent and load on demand. A small, clear task does not require a full grilling session. Use [ADRs](adr/README.md) for significant architectural choices, not as a log of routine work.

For Figma handoff, follow the [SVG design contract](design.md). Provide actual room references, editable vector groups, and verified entity bindings; mark unknowns as placeholders.

## Anti-Slop Rules

- Specify observable behavior and what must not change. Make one coherent change at a time; use issues for durable requirements and long tasks.
- Test behavior and failure cases, not implementation details. Never mark a task done from screenshots or tests alone when live integration has not been checked.
- Review generated changes independently; keep changes focused and keep only necessary code and documentation. Record actual failures and remaining debt in the issue or commit message, not a redundant progress diary.
- Add enforcement for recurring failures before adding more instructions. Do not introduce agent frameworks, elaborate planning folders, or multi-agent loops without evidence they solve a real problem.
- Treat pre-push checks and CI as gates, not proof of correctness. Manual device/browser verification is still required.

## Research

- [AGENTS.md](https://agents.md/): predictable repository instructions and test commands.
- [OpenAI: Harness engineering](https://openai.com/index/harness-engineering/): concise agent map, structured repository knowledge, mechanical constraints and continuous cleanup.
- [Anthropic: Effective harnesses for long-running agents](https://www.anthropic.com/research/effective-harnesses-for-long-running-agents): incremental tasks, persistent progress and verified features.
- [Anthropic: Harness design for long-running apps](https://www.anthropic.com/research/harness-design-long-running-apps): separate implementation and evaluation where beneficial.

Adapt these principles to a small personal project; do not copy enterprise scaffolding wholesale.
