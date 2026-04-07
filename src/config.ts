import type { Camera, PlanetConfig, Star } from './types.ts';

// ── Physics constants ─────────────────────────────────────────────────────────

export const G         = 0.5;         // gravitational constant (pixel space)
export const DT        = 1000 / 60;   // physics timestep (ms) — base for vOrbit formula
export const SLOW      = 4;           // run physics every SLOW render frames → 4× slow-motion
export const MAX_TRAIL = 800;         // max stored trail points per planet

// ── Colour helpers ────────────────────────────────────────────────────────────
// Colours are stored as hsl(H,S%,L%) with no inner spaces.

export function randomHsl(hBase: number): string {
  const h = ((hBase + (Math.random() - 0.5) * 60) % 360 + 360) % 360;
  return `hsl(${h | 0},80%,60%)`;
}

// ── Planet configs ────────────────────────────────────────────────────────────
//
// Proportions roughly follow the Earth–Moon system:
//   • Moon radius  ≈ 0.27 × Earth radius  →  8 / 30
//   • Moon mass    ≈ 0.012 × Earth mass   →  11 / 900
//   • Distance     ≈ 20 × Earth radius (real ~60×, compressed to fit view)
//
// P1 (Earth) starts stationary. P2 (Moon) has velocity perpendicular to the
// connecting line for an elliptical orbit.
//
// Matter.js Verlet: velocity is pixels-per-step, forces accumulate as Δv=(F/m)·Δt².
// Circular orbit condition: v²/r = (G·m₁/r²)·Δt²  →  v = √(G·m₁·Δt²/r)
// 1.5× factor adds speed above minimum so discrete-step drift doesn't cause decay.

const C1 = { x: 300, y: 300, mass: 900, radius: 30 }; // "Earth"
const C2 = { x: 900, y: 300, mass: 11,  radius: 8  }; // "Moon"

const r0     = Math.hypot(C2.x - C1.x, C2.y - C1.y);
const vOrbit = Math.sqrt(G * C1.mass * DT * DT / r0) * 1.1;

export const CONFIGS: [PlanetConfig, PlanetConfig] = [
  { ...C1, color: randomHsl(100),  vx: 0, vy: 0       }, // Earth — stationary
  { ...C2, color: randomHsl(205), vx: 0, vy: -vOrbit }, // Moon  — upward (−y)
];

export const CAM_INIT: Camera = {
  x:    (CONFIGS[0].x + CONFIGS[1].x) / 2,
  y:    (CONFIGS[0].y + CONFIGS[1].y) / 2,
  zoom: 1,
};

// ── Starfield ─────────────────────────────────────────────────────────────────

export const STARS: Star[] = Array.from({ length: 200 }, () => ({
  x: Math.random(),
  y: Math.random(),
  s: Math.random() < 0.85 ? 1 : 1.5,
  a: 0.1 + Math.random() * 0.55,
}));
