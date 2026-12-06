---
name: implement-change
description: Implement an agreed feature or bug fix with a focused diff and regression evidence. Use after requirements are clear and implementation is requested.
---

# Implement Change

Read AGENTS.md and the relevant docs and ADRs. Treat the approved requirements and acceptance criteria as the contract.

1. Inspect git status, branch, existing code, and tests. Preserve unrelated changes. Work directly on main. Fetch origin/main; fast-forward only when the working tree is clean. If main diverges or unrelated work would be overwritten, stop and report the conflict.
2. Identify the minimal files and checks needed. Resolve material ambiguity through the grill skill rather than silently expanding scope.
3. Make a small, coherent implementation using existing patterns. Keep SVG bindings stable, validate external inputs, and handle unavailable states. Avoid speculative abstractions, dependencies, and unrelated refactors.
4. Add or update focused behavioral regression tests. For a bug, reproduce it first where practical. Never remove or weaken a test just to make it pass.
5. Run npm test. For visual changes, preview affected states, compact/expanded sizes, themes, and keyboard interactions per docs/acceptance.md.
6. Inspect the final diff, update affected documentation, and flag any architecture change requiring a new ADR. Do not silently override an accepted ADR.

Report changed files, behavior, actual command results, visual evidence when available, and unverified checks. Do not commit, push, or deploy unless requested separately.
