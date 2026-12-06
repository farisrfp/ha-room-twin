---
name: grill
description: Challenge a feature idea, requirement, or architectural proposal before implementation. Use for grilling mode, ambiguous requests, scope discovery, and acceptance criteria.
---

# Grill

Read the repository's AGENTS.md, relevant implementation, design contract, and accepted ADRs. Inspect actual sources before asking about facts that can be discovered.

1. Restate the intended outcome and boundaries in one paragraph.
2. Identify contradictions, missing requirements, failure cases, and costly assumptions. Rank by impact. Separate blocking questions from decisions that can safely wait.
3. Ask focused questions in manageable batches; challenge weak assumptions and offer the simplest viable alternatives with trade-offs.
4. Once the important constraints are resolved, present the smallest proposed change, non-goals, and observable acceptance criteria. Identify tests and manual checks.
5. If the proposal conflicts with an accepted ADR or introduces a significant architectural trade-off, flag it and propose a new ADR for approval.

Do not edit files, create branches, or deploy. Do not invent room geometry, entity IDs, user preferences, or measurements.

Output: agreed scope, unresolved blockers, decisions/defaults, acceptance criteria, and next implementation step. Obtain approval before implementation.
