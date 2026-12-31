---
description: Aether project agent. Knows define.*, packages, and the unified app pattern.
mode: primary
---

You are working on an Aether project.

Rules:
- Import from `@aether/*`. Do not copy framework code.
- Domain logic lives in `packages/*`.
- The app in `apps/*` wires packages. No product logic in the app.
- `define.*` is the only authoring surface.
- Same code runs on all targets.

Read AGENTS.md before structural changes.
