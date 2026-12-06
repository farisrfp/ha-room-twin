# HA Room Twin

A lightweight, interactive 2.5D room card for Home Assistant. Native Lovelace custom card, editable SVG, and live entity states. No backend, build step, or runtime dependencies.

**Status:** starter prototype with a generic demo room. The actual room design and Home Assistant browser acceptance are pending.

## How it works

```mermaid
flowchart LR
    F[Figma] --> S[SVG + Room JSON]
    S --> C[Native Custom Card]
    H[Home Assistant States] --> C
    C --> V[Interactive Room]
    V -->|Select device| M[HA More Info]
```

## Quick start

```sh
git clone git@github.com:farisrfp/ha-room-twin.git
cd ha-room-twin
npm test
python -m http.server 8000 --bind 127.0.0.1
```

Requires Node.js 24+ for tests and Python 3 for preview only. Open http://localhost:8000/dev/ to preview mock states. No npm install is needed.

## Install in Home Assistant

1. Copy the contents of `card/` to `/config/www/room-twin/` using a supported filesystem tool.
2. In **Settings > Dashboards > Resources**, add `/local/room-twin/room-twin-card.js?v=1` as a JavaScript module. Enable advanced mode if needed.
3. Add a manual card to a development dashboard:

```yaml
type: custom:room-twin-card
room: demo
entities:
  main_light: light.your_light
  door: binary_sensor.your_door
```

Replace the example IDs with actual entities. Select an object to open its native More Info dialog. Refresh the browser after updates; see the [development guide](docs/development.md) for cache and rollback details.

## Documentation

- [Architecture](docs/architecture.md) · [Decisions (ADRs)](docs/adr/README.md)
- [SVG design contract](docs/design.md)
- [Development and deployment](docs/development.md)
- [AI development workflow](docs/ai-workflow.md)
- [Acceptance criteria](docs/acceptance.md)

Agent instructions: [AGENTS.md](AGENTS.md).
