// The phases of Venus in three systems (chapter 5), with circles for orbits.
//
// The Earth stands at the origin and the Sun on the positive x axis. Tycho's Venus goes
// round the Sun, as Copernicus's does; seen from the Earth the two are the same drawing.
// Ptolemy's Venus goes round a point that stays on the line from the Earth to the Sun,
// inside the Sun's own circle.

export type System = "ptolemy" | "tycho" | "copernicus";
export interface Pt { x: number; y: number }
export const VENUS = 0.723; // the radius of Venus's circle, with the Sun's distance as 1

// Ptolemy fixes the ratio of epicycle to deferent (43 1/6 to 60), not the distances; the
// nested spheres that were added to his system put the Sun just outside Venus's farthest point.
export const EPICYCLE = 43.1667 / 60;
export const DEFERENT = 0.98 / (1 + EPICYCLE);

export function place(system: System, angle: number): Pt {
  const c = Math.cos(angle), s = Math.sin(angle);
  return system === "ptolemy"
    ? { x: DEFERENT * (1 + EPICYCLE * c), y: DEFERENT * EPICYCLE * s }
    : { x: 1 + VENUS * c, y: VENUS * s };
}

// The lit part of the disc as seen from the Earth: (1 + cos of the angle at Venus between
// the Sun and the Earth) / 2.
export function lit(v: Pt): number {
  const sx = 1 - v.x, sy = -v.y, ex = -v.x, ey = -v.y;
  const cos = (sx * ex + sy * ey) / (Math.hypot(sx, sy) * Math.hypot(ex, ey));
  return (1 + cos) / 2;
}
export const distance = (v: Pt): number => Math.hypot(v.x, v.y);
// How far Venus stands from the Sun in the sky, in degrees; positive to one side.
export const elongation = (v: Pt): number => (Math.atan2(v.y, v.x) * 180) / Math.PI;
export function mostLit(system: System): number {
  let m = 0;
  for (let i = 1; i < 3600; i++) m = Math.max(m, lit(place(system, (i / 3600) * 2 * Math.PI)));
  return m;
}
