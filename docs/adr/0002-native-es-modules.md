# 0002: Native JavaScript ES Modules Without a Build Step

- Status: Accepted
- Date: 2026-12-06

## Context

Home Assistant supports custom Lovelace cards as browser-loaded JavaScript modules. This small personal project should not need a separate service, compilation toolchain, or runtime package dependency.

## Decision

Implement a native custom element with JavaScript ES modules, CSS, and JSON. Consume the existing HA hass object and native More Info event. Serve static files from HA. Use Node.js for development tests and Python for local preview only.

## Alternatives

- TypeScript and a bundler: stronger compile-time checks and packaging options, with additional build configuration and artifact management.
- External web application or iframe: separate hosting and state/control integration, unnecessary for a native card.

## Consequences

Source files can run directly in a browser, reducing operational complexity and dependency maintenance. Browser behavior and module cache invalidation must be tested directly. Type validation relies on explicit boundary checks and tests. Reconsider if measurable codebase complexity or distribution needs justify a build step.
