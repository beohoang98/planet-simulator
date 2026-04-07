export const canvas = document.getElementById('canvas') as HTMLCanvasElement;
export const ctx    = canvas.getContext('2d')!;

export function resize(): void {
  canvas.width  = canvas.offsetWidth;
  canvas.height = canvas.offsetHeight;
}

window.addEventListener('resize', resize);
resize();
