---
name: submit-pr
description: Prepare and submit a reviewed change through Git: run checks, inspect the final diff, create a focused commit, push a feature branch, and open or update a pull request. Use when the user requests commit, push, or PR submission.
---

# Submit Pull Request

Read AGENTS.md, docs/development.md, docs/acceptance.md, and the pull request template. Respect the requested scope: a commit-only request does not authorize push or PR creation.

1. Inspect git status, branch, upstream, remote, base, and full intended diff. Check for private data, unrelated edits, and unresolved review blockers. Never force-push or stage unrelated changes.
2. Run npm test and relevant acceptance checks. Record actual results and missing browser/HA evidence; stop on failed required checks rather than bypassing them.
3. Stage only intended paths, inspect the staged diff, and make a focused Conventional Commit (e.g. feat: improve door state). If no changes are needed, do not create an empty commit.
4. When authorized, push the feature branch. Open or update its PR using the existing template, without duplicating an existing PR. Include scope, rationale, acceptance criteria, test evidence, known limitations, and screenshots if available.
5. Verify the remote branch/commit and PR URL. Report CI status accurately; queued or in-progress checks are not passing checks.

Never merge, publish a release, deploy to Home Assistant, or alter branch protection without explicit authorization. Do not imply live behavior was tested when only local checks ran.
