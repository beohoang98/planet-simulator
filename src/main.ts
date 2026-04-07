import { SLOW } from './config.ts';
import { canvas } from './canvas.ts';
import { cam, resetCamera, s2w } from './camera.ts';
import { initPhysics, stepPhysics } from './physics.ts';
import { drawScene } from './renderer.ts';

// ── State ─────────────────────────────────────────────────────────────────────

let running    = false;
let frameCount = 0;

// ── Loop ──────────────────────────────────────────────────────────────────────

function frame(): void {
  frameCount++;
  if (running && frameCount % SLOW === 0) stepPhysics();
  drawScene();
  requestAnimationFrame(frame);
}

// ── Controls ──────────────────────────────────────────────────────────────────

const btnStart = document.getElementById('btnStart') as HTMLButtonElement;
const btnReset = document.getElementById('btnReset') as HTMLButtonElement;

btnStart.addEventListener('click', () => {
  running = !running;
  btnStart.textContent = running ? 'Stop' : 'Start';
  btnStart.classList.toggle('active', running);
});

btnReset.addEventListener('click', () => {
  running = false;
  btnStart.textContent = 'Start';
  btnStart.classList.remove('active');
  initPhysics();
  resetCamera();
});

// ── Zoom (mouse wheel) ────────────────────────────────────────────────────────

canvas.addEventListener('wheel', (e: WheelEvent) => {
  e.preventDefault();
  const rect = canvas.getBoundingClientRect();
  const mx   = e.clientX - rect.left;
  const my   = e.clientY - rect.top;
  const wp   = s2w(mx, my);
  const f    = e.deltaY < 0 ? 1.1 : 1 / 1.1;
  cam.zoom   = Math.max(0.04, Math.min(40, cam.zoom * f));
  cam.x = wp.x - (mx - canvas.width  / 2) / cam.zoom;
  cam.y = wp.y - (my - canvas.height / 2) / cam.zoom;
}, { passive: false });

// ── Pan (mouse drag) ──────────────────────────────────────────────────────────

let drag: { mx: number; my: number; cx: number; cy: number } | null = null;

canvas.addEventListener('mousedown', (e: MouseEvent) => {
  drag = { mx: e.clientX, my: e.clientY, cx: cam.x, cy: cam.y };
  canvas.classList.add('panning');
});

window.addEventListener('mousemove', (e: MouseEvent) => {
  if (!drag) return;
  cam.x = drag.cx - (e.clientX - drag.mx) / cam.zoom;
  cam.y = drag.cy - (e.clientY - drag.my) / cam.zoom;
});

window.addEventListener('mouseup', () => {
  drag = null;
  canvas.classList.remove('panning');
});

// ── Boot ──────────────────────────────────────────────────────────────────────

initPhysics();
requestAnimationFrame(frame);
