# AI-Assisted Development

## Operating Loop

```mermaid
flowchart LR
    A[Requirement] --> B[Plan + Criteria]
    B --> C[Small Diff]
    C --> D[Tests + Preview]
    D --> E{Human Review}
    E -->|Revise| C
    E -->|Accept| F[Merge]
    F --> G[Explicit HA Install]
```

Start a new agent session from the repository root. Ask it to read AGENTS.md and the relevant docs. Keep context in code, issues and accepted docs rather than chat history. Ask for evidence, not confidence.

## Example Prompts

**Plan / grill**

> Read AGENTS.md and docs/design.md. Inspect current code. I want a compact isometric room with readable live states. Challenge my assumptions, identify missing dimensions and entity mappings, and propose a minimal implementation with acceptance criteria. Do not edit yet.

**Implementation**

> Implement the approved change on a feature branch. Use existing primitives, keep SVG IDs stable, and preserve the native More Info interaction. Add focused regression tests, run npm test, and preview the changed states. Do not add dependencies or deploy. Show diff summary, test evidence and limitations.

**Review (new session)**

> Review the branch against main and AGENTS.md. Find concrete defects, unsafe SVG handling, false state assumptions, mobile/accessibility issues, unnecessary abstractions and missing tests. Cite file/line and severity. Do not rewrite unrelated code or claim unrun checks passed.

**Figma handoff**

> Follow docs/design.md. Produce editable isometric vectors, separate semantic groups and responsive UI. Use real room references; identify unknowns. Export sanitized SVG and provide a mapping of group IDs, entities, states and expected behavior.

## Anti-Slop Rules

- Specify observable behavior and what must not change. Make one coherent change at a time; use issues for durable requirements and long tasks.
- Test behavior and failure cases, not implementation details. Never mark a task done from screenshots or tests alone when live integration has not been checked.
- Review generated changes independently; maintain a clean branch and keep only necessary code and documentation. Record actual failures and remaining debt in the issue/PR, not a redundant progress diary.
- Add enforcement for recurring failures before adding more instructions. Do not introduce agent frameworks, elaborate planning folders, or multi-agent loops without evidence they solve a real problem.
- Treat PR/CI as gates, not proof of correctness. Manual device/browser verification is still required.

## Research

- [AGENTS.md](https://agents.md/): predictable repository instructions and test commands.
- [OpenAI: Harness engineering](https://openai.com/index/harness-engineering/): concise agent map, structured repository knowledge, mechanical constraints and continuous cleanup.
- [Anthropic: Effective harnesses for long-running agents](https://www.anthropic.com/research/effective-harnesses-for-long-running-agents): incremental tasks, persistent progress and verified features.
- [Anthropic: Harness design for long-running apps](https://www.anthropic.com/research/harness-design-long-running-apps): separate implementation and evaluation where beneficial.

Adapt these principles to a small personal project; do not copy enterprise scaffolding wholesale.
