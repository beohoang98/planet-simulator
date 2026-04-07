import Matter from 'matter-js';
import type { TrailPoint } from './types.ts';
import { G, DT, MAX_TRAIL, CONFIGS } from './config.ts';

const { Engine, Bodies, Body, Events, Composite } = Matter;

export let engine: Matter.Engine;
export let bods: [Matter.Body, Matter.Body];
export let trails: [TrailPoint[], TrailPoint[]] = [[], []];

function applyGravity(): void {
  const [b1, b2] = bods;
  const dx = b2.position.x - b1.position.x;
  const dy = b2.position.y - b1.position.y;
  const r2 = dx * dx + dy * dy;
  if (r2 < 16) return; // guard against singularity
  const r  = Math.sqrt(r2);
  const F  = G * b1.mass * b2.mass / r2;
  const fx = F * dx / r;
  const fy = F * dy / r;
  // Equal and opposite forces (Newton's 3rd law)
  Body.applyForce(b1, b1.position, { x:  fx, y:  fy });
  Body.applyForce(b2, b2.position, { x: -fx, y: -fy });
}

export function initPhysics(): void {
  engine = Engine.create();
  engine.gravity.y = 0; // disable default downward gravity

  bods = CONFIGS.map((cfg) => {
    const b = Bodies.circle(cfg.x, cfg.y, cfg.radius, {
      mass:        cfg.mass,
      frictionAir: 0,
      friction:    0,
      restitution: 0,
      collisionFilter: { group: -1 }, // same negative group → no collisions
    });
    Body.setVelocity(b, { x: cfg.vx, y: cfg.vy });
    return b;
  }) as [Matter.Body, Matter.Body];

  trails = [[], []];

  Composite.add(engine.world, bods);
  Events.on(engine, 'beforeUpdate', applyGravity);
}

export function stepPhysics(): void {
  Engine.update(engine, DT);
  bods.forEach((b, i) => {
    trails[i].push({ x: b.position.x, y: b.position.y });
    if (trails[i].length > MAX_TRAIL) trails[i].shift();
  });
}
