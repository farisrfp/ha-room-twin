# Acceptance Criteria

These are release gates, not a claim that the starter has passed browser testing.

| Gate | Method |
| --- | --- |
| Valid configuration and state handling | npm test |
| SVG and bindings load | Local preview; confirm no errors |
| On/off and open/closed | Toggle mock controls and inspect scene and labels |
| Missing/unknown/unavailable | Mock unavailable state, show explicit fallback |
| Interactive objects | Click and keyboard Enter/Space; preview reports selected entity |
| Responsive layout | Resize actual card to narrow mobile and wide desktop dimensions; no clipping or horizontal overflow |
| Themes | Inspect light and dark theme; contrast and focus visible |
| Native HA integration | Development dashboard; confirm real state updates and More Info, no action fired |
| Error recovery | Invalid room/missing asset/missing group surfaces readable error; subsequent valid config recovers |
| Performance | No interval polling, no continuous animation, no unnecessary asset re-fetch on state changes |
| Privacy | Inspect staged files; no personal floorplan, actual entity IDs, tokens or private URLs |

For a visual change capture before/after screenshots locally and describe tested dimensions. For HA installation report the release path, resource URL, browser/device tested, and rollback path. If any gate is untested, explicitly record it in the agent's verification report or commit message rather than marking it passed.
