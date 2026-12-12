export interface Params {
  speed: number; // launch speed, m/s
  angle: number; // launch angle, degrees
  gravity: number; // m/s^2
  height: number; // launch height, m
  drag: number; // quadratic drag coefficient k (1/m). 0 = no air resistance
}

export interface State {
  t: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  landed: boolean;
}

export interface Sample {
  t: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  speed: number;
  ke: number;
  pe: number;
  total: number;
}

export const DEFAULT_PARAMS: Params = {
  speed: 20,
  angle: 45,
  gravity: 9.81,
  height: 0,
  drag: 0,
};

const rad = (deg: number) => (deg * Math.PI) / 180;

export function createState(p: Params): State {
  return {
    t: 0,
    x: 0,
    y: p.height,
    vx: p.speed * Math.cos(rad(p.angle)),
    vy: p.speed * Math.sin(rad(p.angle)),
    landed: false,
  };
}

export function step(s: State, p: Params, dt: number): State {
  if (s.landed) return s;

  const speed = Math.hypot(
    s.vx,
    s.vy,
  ); /** Handy little thing that returns the square root of the sum of squares of its arguments. **/
  const ax = -p.drag * speed * s.vx;
  const ay = -p.gravity - p.drag * speed * s.vy;

  const vx = s.vx + ax * dt;
  const vy = s.vy + ay * dt;
  const x = s.x + vx * dt;
  const y = s.y + vy * dt;

  if (y <= 0) {
    const f = s.y > y ? s.y / (s.y - y) : 0;
    return {
      t: s.t + dt * f,
      x: s.x + (x - s.x) * f,
      y: 0,
      vx,
      vy,
      landed: true,
    };
  }
  return { t: s.t + dt, x, y, vx, vy, landed: false };
}

/** The NO-drag case. Used for the ghost path and scaling. */
export function analytic(p: Params) {
  const vy0 = p.speed * Math.sin(rad(p.angle));
  const vx0 = p.speed * Math.cos(rad(p.angle));
  const flightTime =
    (vy0 + Math.sqrt(vy0 * vy0 + 2 * p.gravity * p.height)) / p.gravity;
  return {
    flightTime,
    range: vx0 * flightTime,
    maxHeight: p.height + (vy0 > 0 ? (vy0 * vy0) / (2 * p.gravity) : 0),
  };
}

export function toSample(s: State, p: Params): Sample {
  const speed = Math.hypot(s.vx, s.vy);
  const ke = 0.5 * speed * speed;
  const pe = p.gravity * s.y;
  return {
    t: s.t,
    x: s.x,
    y: s.y,
    vx: s.vx,
    vy: s.vy,
    speed,
    ke,
    pe,
    total: ke + pe,
  };
}
