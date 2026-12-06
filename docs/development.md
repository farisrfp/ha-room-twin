# Development and Deployment

## Local Development

Use Node.js 24+ and Python 3. No dependency installation, compiler or Docker.

```sh
git clone git@github.com:farisrfp/ha-room-twin.git
cd ha-room-twin
git switch -c feat/room-scene
npm test
python -m http.server 8000 --bind 127.0.0.1
```

Open http://localhost:8000/dev/. Use mock controls to change states and click objects. Open browser devtools and disable cache during development. Stop the preview with Ctrl+C.

## Git Workflow

```sh
git status
git diff
npm test
git add card/ docs/ tests/
git diff --cached
git commit -m "feat: update room scene"
git push -u origin feat/room-scene
```

Stage only intended paths; the example paths are illustrative. Open a PR on GitHub, review the diff and checks, and merge after human approval. Fetch main before a new task. Do not force-push or commit private assets. If CI is unavailable, record local evidence and do not claim CI passed.

## Install or Update HA

Copy the **contents of card/** (including rooms/) to a new versioned directory such as `/config/www/room-twin/releases/<commit-sha>/` using HA-MCP, File Editor or another supported access method. No source tooling, git metadata, tests or dev files belong on HA.

Register the resource in Settings > Dashboards > Resources (JavaScript module):

```text
/local/room-twin/releases/<commit-sha>/room-twin-card.js
```

Use the README card YAML in a development dashboard first. Replace demo entity IDs with verified IDs, or override the binding map. In development, initial installation may use `/config/www/room-twin/` directly. Use a new directory for subsequent releases: changing the entry module's query string alone may not invalidate imported JS and CSS assets.

Refresh the dashboard/browser. Do not restart HA or modify configuration.yaml for this. Confirm no console errors and validate against [acceptance criteria](acceptance.md). Do not trigger real controls during testing without approval.

## Rollback

Keep the previous known-good release and resource URL. Restore the previous resource path and prior card YAML if necessary; refresh and verify. A failed update should not change automations or actual device state. Remove old releases only after successful verification and explicit cleanup.

## Private Rooms

The repository is public at initialization. Put local private files in `card/rooms/private-*` (ignored by git); use e.g. `room: private-room`. Keep personal entity IDs in dashboard YAML or ignored files. Never place sensitive images, credentials or detailed private layouts in HA's `www/` directory: /local assets may be accessible without authentication. If privacy is required, use only a sanitized abstract room layout until an authenticated hosting design is approved.
