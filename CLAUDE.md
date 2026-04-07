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
  types.ts       # PlanetConfig, Camera, Star, TrailPoint interfaces
  config.ts      # Constants (G, DT, MAX_TRAIL), CONFIGS, STARS, CAM_INIT
  canvas.ts      # Canvas element, ctx, resize()
  camera.ts      # cam state, w2s / s2w transforms, resetCamera()
  physics.ts     # initPhysics, stepPhysics, applyGravity, bods, trails
  renderer.ts    # drawScene and all drawing helpers
  main.ts        # Main loop, controls, zoom, pan — wires modules together
  style.css      # Widget bar + canvas styles
  assets/        # Static assets
index.html       # HTML shell — widget bar + <canvas>
vite.config.ts   # Vite config; sets base path to /planet-simulator/ for GitHub Pages
```

### Things to know when editing

- Colour strings must stay in the exact `hsl(H,S%,L%)` shape (no spaces) — `setL()` uses a regex anchored on `,L%)` at the end of the string.
- `resetSim()` re-runs `initPhysics()` (in `physics.ts`) which creates a **new** engine and reassigns `engine` / `bods`. The old engine is abandoned to GC; don't try to reuse it.
- The singularity guard `if (r2 < 16) return;` in `applyGravity` (`physics.ts`) prevents infinite force if the planets ever overlap.
- Trails are drawn in 20 alpha bands (not per-segment) to keep `ctx.stroke()` calls bounded regardless of `MAX_TRAIL`.

## Code Conventions

- All source lives under `src/`
- TypeScript strict settings are enforced (`noUnusedLocals`, `noUnusedParameters`, `noFallthroughCasesInSwitch`)
- ES module syntax only (`"type": "module"` in package.json)
- Target: ES2023 + modern browsers (no IE/legacy support needed)
