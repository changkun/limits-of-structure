// One yes or no, handed down (chapter 8, Appendix F). A person tells b others, and each
// telling goes wrong with chance e. How often does the majority of generation k give the
// first person's answer? Exact: the number of right answers in generation k has the
// generating function f_k(z) = ((1-e) f(z) + e z^n f(1/z))^b with f = f_{k-1}, n = b^(k-1),
// f_0(z) = z. It is evaluated on the unit circle and summed back over more than half.

export const carried = (b: number, e: number): number => b * (1 - 2 * e) ** 2;

export function majority(b: number, e: number, generations: number): number[] {
  const out = [1];
  for (let k = 1; k <= generations; k++) {
    const n = b ** k, N = n + 1;
    let sum = 0;
    for (let j = 0; j < N; j++) {
      const w = (2 * Math.PI * j) / N;
      let re = Math.cos(w), im = Math.sin(w), size = 1;
      for (let i = 1; i <= k; i++) {
        // z^size times the conjugate of f, reduced modulo N before it becomes an angle
        const a = (2 * Math.PI * ((j * size) % N)) / N, c = Math.cos(a), s = Math.sin(a);
        const x = (1 - e) * re + e * (c * re + s * im), y = (1 - e) * im + e * (s * re - c * im);
        let pr = 1, pi = 0;
        for (let q = 0; q < b; q++) { const t = pr * x - pi * y; pi = pr * y + pi * x; pr = t; }
        re = pr; im = pi; size *= b;
      }
      // The weight of each count: 1 above half, 1/2 at half, 0 below.
      const from = Math.floor(n / 2) + 1;
      let kr: number, ki: number;
      if (j === 0) { kr = n - from + 1; ki = 0; } else {
        const m = n - from + 1, half = w / 2, mid = -(w * (from + n)) / 2, amp = Math.sin(m * half) / Math.sin(half);
        kr = amp * Math.cos(mid); ki = amp * Math.sin(mid);
      }
      if (n % 2 === 0) { const a = -((2 * Math.PI * ((j * (n / 2)) % N)) / N); kr += 0.5 * Math.cos(a); ki += 0.5 * Math.sin(a); }
      sum += re * kr - im * ki;
    }
    out.push(sum / N);
  }
  return out;
}
