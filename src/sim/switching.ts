// People who use an old structure or a new one (chapter 6, chapter 7). When two people
// use different ones, each pays the cost t of a translation; the new one gives `gain`
// more at every use; learning it costs `learn` when spread over later uses. Switching
// pays once more than threshold() of the others have switched.
//
// Now and then a person thinks again: with probability 1 - noise they take what pays at
// that moment, with probability noise they pick either at random. A round is one such
// moment per person on average.

import { rng } from "bookkit/figures/lib/random.ts";

export const threshold = (gain: number, t: number, learn = 0): number => 0.5 - (gain - learn) / (2 * t);

type Row = Float64Array;
const times = (a: Row[], b: Row[]): Row[] => a.map((row) => {
  const out = new Float64Array(b.length);
  for (let k = 0; k < b.length; k++) if (row[k]) for (let j = 0; j < b.length; j++) out[j] += row[k] * b[k][j];
  return out;
});

// Everyone meets everyone. The state is the number who have switched, so the chain is
// small and the quantiles of the time to reach `goal` are exact, without simulation.
export function everyone(n: number, p: number, noise: number, qs = [0.1, 0.5, 0.9], goal = 0.9): number[] {
  const top = Math.ceil(goal * n);
  const up = (x: number) => (x > p ? 1 - noise / 2 : noise / 2);
  const m: Row[] = Array.from({ length: top }, () => new Float64Array(top));
  for (let k = 0; k < top; k++) {
    const rise = ((n - k) / n) * up(k / (n - 1));
    const fall = k ? (k / n) * (1 - up((k - 1) / (n - 1))) : 0;
    if (k + 1 < top) m[k][k + 1] = rise;
    if (k) m[k][k - 1] = fall;
    m[k][k] = 1 - rise - fall;
  }
  const left = (row: Row) => row.reduce((s, v) => s + v, 0);
  const powers = [m];
  while (left(powers[powers.length - 1][0]) > 0.05 && powers.length < 80) powers.push(times(powers[powers.length - 1], powers[powers.length - 1]));
  return qs.map((q) => {
    let v = new Float64Array(top); v[0] = 1;
    let steps = 0;
    for (let j = powers.length - 1; j >= 0; j--) {
      const w = times([v], powers[j])[0] as Float64Array<ArrayBuffer>;
      if (left(w) > 1 - q) { v = w; steps += 2 ** j; }
    }
    return (steps + 1) / n;
  });
}

// Everyone meets only the two beside them on a ring: `runs` simulated histories, sorted.
// A history that has not reached the goal after `limit` rounds is counted as Infinity.
export function ring(n: number, p: number, noise: number, runs = 400, seed = 7, limit = 400, goal = 0.9): number[] {
  const r = rng(seed + n * 1009);
  const out: number[] = [];
  for (let k = 0; k < runs; k++) {
    const s = new Uint8Array(n);
    let on = 0, t = Infinity;
    for (let step = 1; step <= limit * n; step++) {
      const i = Math.floor(r() * n);
      const share = (s[(i + n - 1) % n] + s[(i + 1) % n]) / 2;
      const next = r() < (share > p ? 1 - noise / 2 : noise / 2) ? 1 : 0;
      on += next - s[i];
      s[i] = next;
      if (step % n === 0 && on / n >= goal) { t = step / n; break; }
    }
    out.push(t);
  }
  return out.sort((a, b) => a - b);
}
export const at = (sorted: number[], q: number): number => sorted[Math.min(sorted.length - 1, Math.floor(q * sorted.length))];

// One large change made in m equal steps. A step gives 1/m of the gain. The cost of a
// translation between neighbouring steps is t * m^-shape: shape 1 is in proportion to the
// size of the step, shape 2 falls faster, as when each step still works with the last.
export const stepThreshold = (m: number, t: number, shape: number): number => threshold(1 / m, t * m ** -shape);
export function bySteps(m: number, t: number, shape: number, n: number, noise: number): number {
  return m * everyone(n, stepThreshold(m, t, shape), noise, [0.5])[0];
}
