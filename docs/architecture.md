# Architecture

## Scope

A fixed-view, interactive 2.5D SVG card for Home Assistant. The generic starter is not a measured room model. No 3D, camera rotation, direct device actions, custom backend, remote runtime assets, or build pipeline in v0.1.

```mermaid
flowchart TD
    J[Room JSON] --> M[Room Model Validation]
    S[Local SVG] --> V[SVG Validation]
    M --> C[Custom Card]
    V --> C
    H[hass.states] --> C
    C --> D[SVG DOM + Labels]
    D -->|Click or keyboard| I[hass-more-info event]
```

- `card/room-model.js`: validate configuration and room bindings; derive display state without DOM or HA dependencies.
- `card/room-twin-card.js`: native custom element, asset lifecycle, SVG safety checks, state rendering and native interaction.
- `card/room-twin-card.css`: theme-aware card and state styles.
- `card/rooms/`: declarative geometry and binding definitions. Use generic data in Git.
- `dev/`: local mock frontend; imports production code rather than duplicating it.
- `tests/`: deterministic tests of configuration and state boundaries.

## Runtime

Home Assistant provides `setConfig(config)` and the `hass` property. The card loads reviewed local SVG and JSON once per configuration, aborts stale requests, updates only bound objects when relevant state changes, and dispatches the native More Info event on selection. No independent connection or polling. The card never calls device services.

The browser handles layout and rendering. HA only serves static files. Missing data is unavailable, not zero or off. The demo supports light, door, sensor and generic device states; actual entities must be verified for each installation.

## Decision Record

- **2026-12-06:** fixed isometric SVG over Three.js: monitoring/control does not require movable geometry. Vanilla ES modules over a bundler: no runtime dependencies or compile step. Revisit only after measured requirements.
- **2026-12-06:** source repository and deployment files are separate; releases are copied into HA static storage. Keep private assets out of Git and do not edit production files without reconciling the source.

## References

- [Home Assistant custom card API](https://developers.home-assistant.io/docs/frontend/custom-ui/custom-card/)
- [MDN SVG](https://developer.mozilla.org/en-US/docs/Web/SVG)
