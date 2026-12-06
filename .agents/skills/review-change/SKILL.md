---
name: review-change
description: Independently review a working-tree diff, staged change, or commit range for concrete defects, security risks, regressions, and unnecessary AI-generated complexity. Use before commit or push or when asked for code review.
---

# Review Change

Prefer a fresh session. Read AGENTS.md, the task's acceptance criteria, relevant docs, and accepted ADRs.

1. For uncommitted work, inspect git diff HEAD and git status (including intended untracked files). For committed work, compare the exact commit range or origin/main..HEAD before push. Inspect the diff and affected callers/tests; do not rely on the author's summary.
2. Look for incorrect behavior, unsafe SVG or DOM handling, stale requests, state and lifecycle errors, broken native HA integration, privacy leaks, and keyboard/mobile/theme regressions.
3. Check scope and maintainability: unnecessary abstractions, duplicate logic, dead code, misleading comments/docs, invented APIs, dependencies, and tests that merely mirror implementation.
4. Run applicable safe checks or reproduce suspected defects where feasible. Distinguish observed evidence from hypotheses; do not fabricate test results or browser evidence.
5. Report actionable findings first, highest severity first, with file/line, trigger, impact, evidence, and minimal fix. Separate blockers from optional suggestions and note untested areas.

Do not edit files or change repository state unless separately requested. If there are no blocking findings, say so without implying untested behavior is correct.
