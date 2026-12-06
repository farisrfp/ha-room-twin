# SVG Design Contract

## Figma Handoff

Use editable vectors, fixed isometric perspective, simple geometry, and independent object groups. Use Auto Layout for UI containers; spatial geometry uses fixed coordinates within the scene. Design compact and expanded cards, light and dark themes, and selected/unavailable states. Preserve aspect ratio; avoid clipped labels.

Use real room references only in local private assets. Do not invent measurements. Commit only generic/sanitized demo artwork.

## Room Definition

`room: demo` selects `card/rooms/demo.json`. The room JSON contains a local SVG filename and bindings. The card YAML overrides entity IDs per object:

```json
{
  "svg": "demo.svg",
  "bindings": [
    {
      "object_id": "main_light",
      "entity_id": "light.example",
      "label": "Main Light",
      "kind": "light"
    }
  ]
}
```

`object_id` is a unique snake_case SVG group ID. `kind` is one of light, door, sensor, device. A bound object must have a matching SVG group with that ID; do not rely on Figma preserving names on export. Review the exported SVG and normalize IDs manually. A child with class `device_surface` can change fill based on state. Unbound static geometry is unaffected.

The starter supports only simple SVG geometry: svg, g, path, rect, circle, ellipse, line, polyline, polygon, text, tspan and title; basic attributes and solid colors. Gradients, filters, masks, external references, inline CSS, scripts, images and foreignObject are intentionally unsupported. Flatten unsupported effects to simple vectors; do not disable validation. Verify export visually.

## Visual States

| Kind | Behavior |
| --- | --- |
| light | On/off; highlight when on |
| door | Open/closed; highlight when open |
| sensor | Display state and unit |
| device | Display actual state |
| all | Explicit unavailable display; clickable if entity exists |

The card displays a state list below the scene. Clicking or keyboard-selecting an object opens native HA More Info. No device actions. Future RGB/brightness or geometry changes require an explicit contract update, focused tests and visual checks.

For actual room handoff: SVG + room JSON + a mapping of object ID, verified entity ID, attributes, expected states, and interaction. Figma is a specification, not executable HA logic.
