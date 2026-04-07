import type { PlanetConfig, Star, TrailPoint } from './types.ts';
import { CONFIGS, STARS } from './config.ts';
import { canvas, ctx } from './canvas.ts';
import { cam, w2s } from './camera.ts';
import { bods, trails } from './physics.ts';

// ── Background ────────────────────────────────────────────────────────────────

export function drawBackground(): void {
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
}

// ── Stars ─────────────────────────────────────────────────────────────────────

export function drawStars(stars: Star[]): void {
  ctx.save();
  ctx.fillStyle = '#fff';
  for (const s of stars) {
    ctx.globalAlpha = s.a;
    ctx.fillRect(s.x * canvas.width, s.y * canvas.height, s.s, s.s);
  }
  ctx.restore();
}

// ── Trail ─────────────────────────────────────────────────────────────────────

export function drawTrail(pts: TrailPoint[], color: string): void {
  if (pts.length < 2) return;
  const n = pts.length;
  const BANDS = 10;
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth   = 4;
  for (let band = 0; band < BANDS; band++) {
    const i0 = (n * band       / BANDS) | 0;
    const i1 = (n * (band + 1) / BANDS) | 0;
    if (i1 <= i0) continue;
    ctx.globalAlpha = ((band + 1) / BANDS) * 0.5;
    ctx.beginPath();
    const p = w2s(pts[i0].x, pts[i0].y);
    ctx.moveTo(p.x, p.y);
    for (let i = i0 + 1; i < i1 && i < n; i++) {
      const q = w2s(pts[i].x, pts[i].y);
      ctx.lineTo(q.x, q.y);
    }
    ctx.stroke();
  }
  ctx.restore();
}

// ── Planet ────────────────────────────────────────────────────────────────────

export function drawPlanet(body: Matter.Body, cfg: PlanetConfig): void {
  const { x, y } = w2s(body.position.x, body.position.y);
  const r = Math.max(cfg.radius * cam.zoom, 3);
  ctx.fillStyle = cfg.color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

export function drawLabel(body: Matter.Body, cfg: PlanetConfig, idx: number): void {
  const { x, y } = w2s(body.position.x, body.position.y);
  const r = Math.max(cfg.radius * cam.zoom, 3);
  ctx.save();
  ctx.globalAlpha = 0.6;
  ctx.fillStyle   = cfg.color;
  ctx.font        = '16px sans-serif';
  ctx.textAlign   = 'center';
  ctx.fillText(`P${idx + 1}`, x, y - r - 6);
  ctx.restore();
}

// ── Stats ─────────────────────────────────────────────────────────────────────

export function updateStats(): void {
  const [b1, b2] = bods;
  const dx = b2.position.x - b1.position.x;
  const dy = b2.position.y - b1.position.y;
  document.getElementById('sDist')!.textContent =
    Math.hypot(dx, dy).toFixed(1) + ' u';
  document.getElementById('sV1')!.textContent =
    Math.hypot(b1.velocity.x, b1.velocity.y).toFixed(3);
  document.getElementById('sV2')!.textContent =
    Math.hypot(b2.velocity.x, b2.velocity.y).toFixed(3);
  document.getElementById('sZoom')!.textContent =
    cam.zoom.toFixed(2) + '×';
}

// ── Scene ─────────────────────────────────────────────────────────────────────

export function drawScene(): void {
  drawBackground();
  drawStars(STARS);
  trails.forEach((pts, i) => drawTrail(pts, CONFIGS[i].color));
  bods.forEach((b, i) => {
    drawPlanet(b, CONFIGS[i]);
    drawLabel(b, CONFIGS[i], i);
  });
  updateStats();
}
