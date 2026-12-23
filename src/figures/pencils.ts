// Saying points with lines, and lines with points (chapter 2). A pair of crossing lines
// stands for the point where they cross; several pairs stand for the same point, so the
// translation also has to say when two pairs count as one.

import { defineFigure, type Lang, type State } from "bookkit/figures/types.ts";
import { el, svg, text } from "bookkit/figures/lib/svg.ts";
import { C, TYPE } from "bookkit/figures/lib/theme.ts";
import { say } from "./lib/say.ts";
import { R } from "./lib/roles.ts";

const labels = {
  zh: {
    lines: "只谈线：说“点 P”，就说“{a} 和 {b} 这一对线”。a、b、c 三条线交于一处，所以 a 和 b、b 和 c、a 和 c 这三对算同一个点。",
    points: "只谈点：说“直线 l”，就说“{a} 和 {b} 这一对点”。A、B、C 三点在一条线上，所以 A 和 B、B 和 C、A 和 C 这三对算同一条线。",
  },
  en: {
    lines: "Lines only: for “the point P” say “the pair of lines {a} and {b}”. The lines a, b and c meet in one place, so the pairs ab, bc and ac count as one point.",
    points: "Points only: for “the line l” say “the pair of points {a} and {b}”. A, B and C lie on one line, so the pairs AB, BC and AC count as one line.",
  },
};
type P = { mode: string; pair: number };
const PAIRS = [[0, 1], [1, 2], [0, 2]];
const sentence = (p: P, lang: Lang) => {
  const n = p.mode === "lines" ? ["a", "b", "c"] : ["A", "B", "C"], [i, j] = PAIRS[p.pair];
  return labels[lang][p.mode as "lines"].replace("{a}", n[i]).replace("{b}", n[j]);
};

function render(st: State<P>, lang: Lang): string {
  const W = st.w, top = say([sentence(st.p, lang)], W), H = W < 480 ? 210 : 240, y0 = top.bottom + 10, w = Math.min(W - 8, 480), x0 = (W - w) / 2;
  const at = (x: number, y: number): [number, number] => [x0 + x * w, y0 + y * H];
  const on = new Set(PAIRS[st.p.pair]), out: string[] = [top.svg];
  const line = (a: [number, number], b: [number, number], hot: boolean) => out.push(el("line", { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: hot ? R.next : C.ink3, "stroke-width": hot ? 2.8 : 1.2 }));
  const name = (p: [number, number], s: string, hot: boolean, dx = 0, dy = 0) => out.push(text(p[0] + dx, p[1] + dy, s, { "text-anchor": "middle", "font-size": TYPE.title, fill: hot ? C.ink : C.ink2, class: `fig-t-halo${hot ? " fig-t-strong" : ""}` }));
  const dot = (p: [number, number], hot: boolean, r = 5) => out.push(el("circle", { cx: p[0], cy: p[1], r, fill: hot ? R.next : C.ink3, stroke: C.paper, "stroke-width": 1.6 }));
  if (st.p.mode === "lines") {
    const P0 = at(0.42, 0.5);
    line(at(0.5, 0.1), at(0.98, 0.3), false); line(at(0.66, 0.02), at(0.9, 0.98), false);
    const ends: Array<[[number, number], [number, number]]> = [[at(0.1, 0.18), at(0.74, 0.82)], [at(0.02, 0.56), at(0.99, 0.4137)], [at(0.3, 0.98), at(0.53, 0.02)]];
    const through = (e: [[number, number], [number, number]]) => { // keep each line through P
      const [a] = e, k = 1.9; return [a, [P0[0] + (P0[0] - a[0]) * (k - 1), P0[1] + (P0[1] - a[1]) * (k - 1)]] as [[number, number], [number, number]];
    };
    ends.map(through).forEach(([a, b], i) => { line(a, b, on.has(i)); name(a, "abc"[i], on.has(i), i === 2 ? -12 : 4, i === 2 ? 0 : i === 0 ? -6 : -10); });
    dot(P0, true, 6.5); name(P0, "P", true, 20, -12);
  } else {
    const a = at(0.04, 0.78), b = at(0.96, 0.24), on3 = [0.18, 0.5, 0.8].map((k): [number, number] => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]);
    line(a, b, true); name(b, "l", true, 2, -10);
    on3.forEach((p, i) => { dot(p, on.has(i), on.has(i) ? 6.5 : 5); name(p, "ABC"[i], on.has(i), 0, 26); });
    dot(at(0.3, 0.2), false); dot(at(0.7, 0.86), false); dot(at(0.52, 0.12), false);
  }
  return svg(W, y0 + H + 6, sentence(st.p, lang), ...out);
}

export default defineFigure({
  name: "pencils",
  title: { en: "Points said with lines, lines said with points", zh: "用线说点，用点说线" },
  labels,
  params: {
    mode: { kind: "choice", label: { en: "Speak of", zh: "只谈" }, options: [{ value: "lines", label: { en: "lines only", zh: "线" } }, { value: "points", label: { en: "points only", zh: "点" } }], default: "lines" },
    pair: { kind: "choice", label: { en: "Pair", zh: "哪一对" }, options: [{ value: 0, label: { en: "1st", zh: "第一对" } }, { value: 1, label: { en: "2nd", zh: "第二对" } }, { value: 2, label: { en: "3rd", zh: "第三对" } }], default: 0 },
  },
  render: (st, lang) => render(st as State<P>, lang),
  describe: (st, lang) => sentence((st as State<P>).p, lang),
});
