export interface PlanetConfig {
  x: number;
  y: number;
  mass: number;
  radius: number;
  color: string; // hsl(H,S%,L%) — no inner spaces
  vx: number;
  vy: number;
}

export interface Camera {
  x: number;
  y: number;
  zoom: number;
}

export interface Star {
  x: number; // normalised 0-1 (screen)
  y: number;
  s: number; // size px
  a: number; // alpha
}

export interface TrailPoint {
  x: number;
  y: number;
}
