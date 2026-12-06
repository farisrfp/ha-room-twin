# Agent Instructions

## Start Here

- Read [README](README.md), [architecture](docs/architecture.md), and the document relevant to the task.
- Read git status, recent commits, and existing code before editing. Preserve unrelated work.
- This is a native Home Assistant custom card: fixed 2.5D SVG, JavaScript ES modules, CSS and JSON. No 3D engine, framework, runtime dependency, build step, backend, polling or iframe.
- Read the [ADR index](docs/adr/README.md) for relevant accepted decisions; propose and obtain approval for a superseding ADR before changing architecture.
- Use [design contract](docs/design.md) for Figma and SVG changes, [development guide](docs/development.md) for installation, and [acceptance criteria](docs/acceptance.md) for verification.

## Working Rules

- One coherent change at a time. For ambiguous or multi-step work, agree on scope and acceptance criteria first; use an issue or short plan for substantial work.
- Prefer the simplest implementation and existing patterns. No speculative abstractions, needless wrappers, dead code, duplicated logic, or unrelated refactors.
- Use English identifiers and documentation, snake_case functions and variables, PascalCase classes, and native API method names unchanged. Use early-return validation and short Title Case comments only for non-obvious intent.
- Validate inputs at boundaries. Never guess entity IDs, HA attributes, SVG IDs, or third-party API behavior; inspect sources or HA-MCP read-only.
- Keep static SVG geometry separate from entity bindings and UI. Use only local reviewed assets; never insert untrusted HTML or execute remote scripts.
- Keep responsive behavior based on actual card dimensions. Preserve theme compatibility, keyboard access, and meaningful unavailable states.
- Native More Info is the default interaction. Never call real device actions during development or tests.
- Do not add dependencies, expand architecture, touch configuration.yaml, deploy, or change Git history unless explicitly requested. Do not publish personal floorplans, photos, credentials, actual entity IDs or private URLs.

## Verify and Finish

- Run `npm test` (Node.js 24+, no dependency install). Add focused regression tests for changed behavior; never weaken tests to make them pass.
- For visual changes run the local preview and check the relevant cases in [acceptance criteria](docs/acceptance.md); record any untested case.
- Review the diff for scope, edge cases, duplicated logic, private data and maintainability.
- Update only affected docs. Do not claim features are implemented or tests passed without evidence.
- Work directly on `main`. Review the intended diff and run checks before each focused commit. Push only when requested; no feature branches or pull requests by default. Never force-push, overwrite unrelated work, or automatically deploy. Obtain approval for live deployment.
- Report changed files, verification commands/results and remaining blockers. Never fabricate progress.

Use the project skills in `.agents/skills/` when applicable: `grill`, `implement-change`, `review-change`, and `commit-push`. See [AI workflow](docs/ai-workflow.md) for invocation examples.
