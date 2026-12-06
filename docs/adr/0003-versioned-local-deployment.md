# 0003: Versioned Local Deployment in Home Assistant

- Status: Accepted
- Date: 2026-12-06

## Context

Git is the source of truth. HA serves static card assets; replacing files in place can mix stale cached modules or make rollback difficult. The repository is public at initialization, and local HA assets may be accessible without authentication.

## Decision

Install reviewed contents of card/ into versioned HA directories identified by commit SHA, update the registered resource URL, and retain the previous known-good release for rollback. An initial development installation can use an unversioned path. Deployment is explicit, after verification and approval; CI runs checks only.

Keep private room assets and real entity mappings out of the public repository. Never place secrets or sensitive layouts in public static assets. Use sanitized models where authentication is not guaranteed.

## Alternatives

- Overwrite the same resource path: fewer files but potentially mixed cached dependencies and weaker rollback.
- Auto-deploy on every push: faster updates but unneeded operational risk before real browser/HA acceptance is established.
- External asset server: adds availability, security, and maintenance dependencies.

## Consequences

Simple manual or agent-assisted releases and predictable rollback, without restarting HA. Retained releases consume storage and must be cleaned deliberately. Actual installation and browser acceptance remain separate verification steps. Reconsider automation only if repeated deployments justify it.
