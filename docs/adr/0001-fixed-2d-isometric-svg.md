# 0001: Fixed 2.5D SVG Room Visualization

- Status: Accepted
- Date: 2026-12-06

## Context

The room card is primarily for everyday monitoring and interaction with HA entities. A fixed isometric scene is sufficient; free camera movement is not a requirement. The design must be lightweight, responsive, and editable in Figma.

## Decision

Render an editable, fixed-perspective SVG scene with independently identifiable object groups. Use JavaScript and CSS to bind state and interactions; follow the SVG design contract. No Three.js, WebGL, or runtime 3D model.

## Alternatives

- Full 3D: permits camera movement and richer spatial effects, but adds a rendering engine, model lifecycle, and GPU/testing overhead.
- Static raster image: simpler artwork export, but harder to independently style or identify dynamic objects and less suitable for scalable vectors.

## Consequences

A compact and dependency-free rendering path, with simpler Figma handoff. Dynamic effects must be represented in SVG/CSS; camera rotation and true spatial depth are excluded. Exported SVG group IDs and safety constraints require validation. Reconsider only if a concrete spatial interaction cannot be achieved with 2.5D.
