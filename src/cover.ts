// The cover art, computed rather than drawn.
//
//   two crystals that meet      Below, atoms in a triangular lattice, each bond in place:
//                 a structure in use, whole and regular. It ends at a ragged boundary. Above
//                 it another lattice, square and turned a little, has begun to grow. The
//                 bonds that reach across the boundary, in the book's green, are the
//                 translations between the two; they are few, and none is quite straight.
//
// The title and author are HTML laid over the art (zh/index.md), so they use the book's
// fonts and stay text; the art is drawn on light paper and the stylesheet turns it for the
// dark theme.

import { rng } from "bookkit/figures/lib/random.ts";

const W = 400, H = 600;
const PAPER = "#f4f4f4", INK = "#0d0d0d";
export const GREEN = "#1f6f4a"; // the book's accent: what crosses from one structure to the other

const f = (n: number) => n.toFixed(1);
type P = { x: number; y: number };
const dist = (a: P, b: P) => Math.hypot(a.x - b.x, a.y - b.y);

// The boundary's height at x: a slope with two bends and a little unevenness.
const edge = (x: number) => 372 - 0.2 * (x - 200) + 26 * Math.sin(x / 62 + 0.6) + 9 * Math.sin(x / 21);

export function coverArt(seed = 19561013): string {
  const r = rng(seed), out: string[] = [];
  const A = 31, tri: P[] = [], sq: P[] = [];
  for (let j = -1; j < 24; j++) for (let i = -2; i < 17; i++) {
    const x = i * A + (j % 2 ? A / 2 : 0) - 6, y = H + 16 - j * A * 0.866;
    if (y > edge(x) + 4 && x > -A && x < W + A) tri.push({ x, y });
  }
  const turn = (17 * Math.PI) / 180, B = 33;
  for (let j = -16; j < 20; j++) for (let i = -16; i < 22; i++) {
    const u = i * B, v = j * B, x = 214 + u * Math.cos(turn) - v * Math.sin(turn), y = 214 + u * Math.sin(turn) + v * Math.cos(turn);
    if (y < edge(x) - 8 && !tri.some((t) => Math.hypot(t.x - x, t.y - y) < 20) && y > 214 && x > -B && x < W + B) sq.push({ x, y });
  }
  // How clearly the upper crystal is drawn: strong at the boundary, gone under the title.
  const seen = (p: P) => Math.max(0, Math.min(1, (p.y - 236) / 100));
  const bond = (a: P, b: P, color: string, width: number, o: number) => out.push(`<path d="M${f(a.x)} ${f(a.y)}L${f(b.x)} ${f(b.y)}" stroke="${color}" stroke-width="${width}" stroke-opacity="${o.toFixed(2)}"/>`);
  const bonds = (pts: P[], len: number, o: (p: P) => number) => pts.forEach((a, i) => pts.forEach((b, k) => { if (k > i && Math.abs(dist(a, b) - len) < 1) bond(a, b, INK, 1.1, o({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 })); }));
  bonds(tri, A, () => 0.62);
  bonds(sq, B, (p) => 0.55 * seen(p));

  // A bond across for each lower atom on the boundary that has an upper one near enough,
  // the nearest first; no atom carries two.
  const pairs = tri.flatMap((a) => sq.map((b) => ({ a, b, d: dist(a, b) }))).filter((p) => p.d < 56).sort((p, q) => p.d - q.d);
  const used = new Set<P>(), across: Array<[P, P]> = [];
  for (const p of pairs) if (!used.has(p.a) && !used.has(p.b)) { used.add(p.a); used.add(p.b); across.push([p.a, p.b]); }
  const kept = across.filter(() => r() < 0.86);
  kept.forEach(([a, b]) => bond(a, b, GREEN, 2.6, 0.95));
  const ends = new Set(kept.flat());
  for (const p of tri) out.push(`<circle cx="${f(p.x)}" cy="${f(p.y)}" r="${ends.has(p) ? 4.6 : 3.6}" fill="${ends.has(p) ? GREEN : INK}"/>`);
  for (const p of sq) out.push(ends.has(p)
    ? `<circle cx="${f(p.x)}" cy="${f(p.y)}" r="4.4" fill="${PAPER}" stroke="${GREEN}" stroke-width="2"/>`
    : `<circle cx="${f(p.x)}" cy="${f(p.y)}" r="3.5" fill="${PAPER}" stroke="${INK}" stroke-width="1.3" stroke-opacity="${seen(p).toFixed(2)}" fill-opacity="${seen(p).toFixed(2)}"/>`);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="${PAPER}"/><g fill="none" stroke-linecap="round">${out.join("")}</g></svg>`;
}
