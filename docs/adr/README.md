# Architecture Decision Records

Record significant choices that affect architecture, dependencies, interfaces, runtime, privacy, or deployment. Keep one decision per file, normally under one page. Do not create ADRs for routine bug fixes, styling, or reversible implementation details.

| ADR | Decision | Status |
| --- | --- | --- |
| [0001](0001-fixed-2d-isometric-svg.md) | Fixed 2.5D SVG room visualization | Accepted |
| [0002](0002-native-es-modules.md) | Native JavaScript ES modules without a build step | Accepted |
| [0003](0003-versioned-local-deployment.md) | Versioned local HA deployment | Accepted |

## Workflow

Use the next sequential number for a new decision. Discuss proposals and trade-offs before implementation. The owner approves acceptance. Keep accepted rationale intact; when a decision changes, add a new record and mark the old one superseded with a link. Update this index and relevant architecture documentation. An ADR is a decision, not evidence that implementation or testing is complete.

## Minimal Template

```markdown
# NNNN: Decision Title

- Status: Proposed | Accepted | Superseded
- Date: YYYY-MM-DD
- Supersedes: optional link

## Context

Problem and constraints.

## Decision

Chosen approach and rationale.

## Alternatives

Serious alternatives and trade-offs.

## Consequences

Benefits, costs, risks, and conditions for reconsideration.
```

Reference: [Martin Fowler, Architecture Decision Record](https://martinfowler.com/bliki/ArchitectureDecisionRecord.html).
