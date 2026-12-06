---
name: commit-push
description: Validate, review, commit, and optionally push a focused change directly to main. Use when asked to commit, push, or finalize development.
---

# Commit and Push

Read AGENTS.md, docs/development.md, and docs/acceptance.md. This project uses one branch: main. A commit-only request does not authorize pushing.

1. Inspect git status, current branch, remote, and upstream. Fetch origin/main and inspect divergence. If the branch is not main, remote changes conflict, or unrelated work is at risk, stop and report; never force-push or discard work.
2. Review the intended diff and untracked files, resolve accepted blocking findings, and check for private data. Use review-change when a separate review is useful.
3. Run npm test and applicable acceptance checks. Stop on failed required checks; distinguish browser or HA checks not performed from passing tests.
4. Stage only intended paths, review the staged diff, and commit with a focused Conventional Commit. Include meaningful verification details and limitations in the commit body when useful. Do not create an empty commit.
5. If explicitly authorized, push main normally. Verify the remote commit and report CI status accurately. If CI fails, investigate and make a corrective commit or revert; do not rewrite published history.

Never create a feature branch, open a pull request, merge, publish a release, or deploy to HA by default. Live deployment requires explicit approval and verification of the target commit.
