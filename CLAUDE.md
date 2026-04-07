# Simulator

A browser-based 2D two-body gravitational simulation using [matter-js](https://brm.io/matter-js/) and Vite + TypeScript.

## What it does

Simulates two planets under mutual Newtonian gravity on an HTML5 canvas:

- Matter.js is used only as the physics engine (bodies, integrator). Its built-in gravity is disabled (`engine.gravity.y = 0`), and mutual gravity is applied manually every `beforeUpdate` via `Body.applyForce` using `F = G·m₁·m₂/r²`.
- Bodies never collide (`collisionFilter: { group: -1 }`).
- Rendering is custom 2D canvas (no `Matter.Render`) — starfield background, fading orbital trails (alpha-banded for performance), and shaded-sphere planets with radial-gradient glow.
- Initial velocities are computed from the two-body circular-orbit formula with momentum conservation, so the centre of mass stays at rest.
- Widget bar: **Start/Stop**, **Reset**, live stats (distance, per-planet speed, zoom).
- Viewport: mouse **wheel** zooms around the cursor, **click + drag** pans.

## Stack

- **Vite 8** — dev server and bundler
- **TypeScript 6** — strict mode via `tsconfig.json`
- **matter-js** — 2D rigid body physics engine

## Commands

```bash
npm run dev      # Start dev server (hot reload)
npm run build    # Type-check + build to dist/
npm run preview  # Preview production build
```

## Project Layout

```
src/
  main.ts        # Simulation: physics, camera, rendering, controls
  style.css      # Widget bar + canvas styles
  assets/        # Static assets
index.html       # HTML shell — widget bar + <canvas>
```

## main.ts layout

Sections are delimited by `// ── name ──` banner comments, in order:

1. **Types** — `PlanetConfig`, `Camera`, `Star`, `TrailPoint`
2. **Colour helpers** — all colours are `hsl(H,S%,L%)` strings without inner spaces, so `setL()` / `hsla()` can manipulate them with plain string ops
3. **Constants** — `G`, `DT`, `MAX_TRAIL`
4. **Planet setup** — `CONFIGS` with initial velocities derived from `vRel = √(G·M/r)`
5. **Canvas** — sized to fit its flex slot, re-sized on `resize`
6. **Starfield** — 200 stars at normalised screen positions (don't parallax with the camera)
7. **Camera** — `w2s` / `s2w` world↔screen transforms
8. **Physics** — `initPhysics`, `applyGravity`, `resetSim`
9. **Rendering** — `drawStars`, `drawTrail` (20-band alpha fade), `drawPlanet` (glow + shaded sphere), `drawLabel`, `updateStats`
10. **Main loop** — `frame()` via `requestAnimationFrame`
11. **Controls** — Start/Stop/Reset buttons
12. **Zoom** — wheel, anchored on cursor world-point
13. **Pan** — mousedown/move/up on window (so drags survive leaving the canvas)

### Things to know when editing

- Colour strings must stay in the exact `hsl(H,S%,L%)` shape (no spaces) — `setL()` uses a regex anchored on `,L%)` at the end of the string.
- `resetSim()` re-runs `initPhysics()` which creates a **new** engine and reassigns `engine` / `bods`. The old engine is abandoned to GC; don't try to reuse it.
- The singularity guard `if (r2 < 16) return;` in `applyGravity` prevents infinite force if the planets ever overlap.
- Trails are drawn in 20 alpha bands (not per-segment) to keep `ctx.stroke()` calls bounded regardless of `MAX_TRAIL`.

## Code Conventions

- All source lives under `src/`
- TypeScript strict settings are enforced (`noUnusedLocals`, `noUnusedParameters`, `noFallthroughCasesInSwitch`)
- ES module syntax only (`"type": "module"` in package.json)
- Target: ES2023 + modern browsers (no IE/legacy support needed)
