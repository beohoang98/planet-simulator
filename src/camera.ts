import type { Camera } from './types.ts';
import { CAM_INIT } from './config.ts';
import { canvas } from './canvas.ts';

export let cam: Camera = { ...CAM_INIT };

export function resetCamera(): void {
  cam = { ...CAM_INIT };
}

/** World → screen coordinate transform */
export function w2s(wx: number, wy: number): { x: number; y: number } {
  return {
    x: (wx - cam.x) * cam.zoom + canvas.width  / 2,
    y: (wy - cam.y) * cam.zoom + canvas.height / 2,
  };
}

/** Screen → world coordinate transform */
export function s2w(sx: number, sy: number): { x: number; y: number } {
  return {
    x: (sx - canvas.width  / 2) / cam.zoom + cam.x,
    y: (sy - canvas.height / 2) / cam.zoom + cam.y,
  };
}
