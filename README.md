# Simulator

A browser-based 2D two-body gravitational simulation using [matter-js](https://brm.io/matter-js/), Vite, and TypeScript.

## Features

- Newtonian gravity simulation (`F = G·m₁·m₂/r²`) applied manually each physics step
- Initial velocities derived from the two-body circular-orbit formula — centre of mass stays at rest
- Custom canvas rendering: starfield background, fading orbital trails, shaded-sphere planets with radial-gradient glow
- Interactive viewport: mouse wheel zoom (cursor-anchored), click+drag pan
- Widget bar: Start/Stop, Reset, live stats (distance, per-planet speed, zoom)

## Stack

- **Vite 8** — dev server and bundler
- **TypeScript 6** — strict mode
- **matter-js** — 2D rigid body physics engine (built-in gravity disabled; mutual gravity applied manually)

## Getting Started

```bash
npm install
npm run dev      # Start dev server with hot reload
```

## Commands

```bash
npm run dev      # Start dev server
npm run build    # Type-check + build to dist/
npm run preview  # Preview production build
```

## About

This is a hobby side project built with the help of [Claude](https://claude.ai) (Anthropic's AI assistant).

## Project Layout

```
src/
  main.ts        # Simulation: physics, camera, rendering, controls
  style.css      # Widget bar + canvas styles
index.html       # HTML shell — widget bar + <canvas>
```
