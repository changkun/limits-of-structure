// Two watchmakers (chapter 8). Every part added may be followed by an interruption, with
// chance p, and an unfinished assembly then falls apart. The expected number of parts
// handled before an unbroken run of n is finished is ((1 - p)^-n - 1) / p.

export const run = (n: number, p: number): number => (p === 0 ? n : ((1 - p) ** -n - 1) / p);

// A watch of `parts` parts put together in one go, or out of assemblies of `size` that
// are themselves put together `size` at a time until one watch is left.
export function assemblies(parts: number, size: number): number {
  let n = 0;
  for (let k = parts; k > 1; k = Math.ceil(k / size)) n += Math.ceil(k / size);
  return n;
}
export const whole = (parts: number, p: number): number => run(parts, p);
export const staged = (parts: number, size: number, p: number): number => assemblies(parts, size) * run(size, p);
