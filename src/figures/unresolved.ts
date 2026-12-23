// Questions that stayed open, and what they turned out to be (chapter 4). At any chosen
// year, those not yet settled look the same; only later does one see whether the answer
// was hard to find or did not exist inside the rules.

import { defineFigure, type Lang, type State } from "bookkit/figures/types.ts";
import { el, svg, text } from "bookkit/figures/lib/svg.ts";
import { C, TYPE } from "bookkit/figures/lib/theme.ts";
import { say } from "./lib/say.ts";
import { R } from "./lib/roles.ts";

type Kind = "found" | "never" | "open";
interface Row { from: number; to: number; kind: Kind; zh: string; en: string }
const NOW = 2026, FIRST = 1500;
// from: when the question was put (before FIRST: older than the axis); to: when it was settled.
const ROWS: Row[] = [
  { from: 1400, to: 1882, kind: "never", zh: "用直尺圆规把圆化成方", en: "Squaring the circle" },
  { from: 1400, to: 1868, kind: "never", zh: "由其余公理推出平行公理", en: "Deriving the parallel axiom" },
  { from: 1545, to: 1824, kind: "never", zh: "五次方程的求根公式", en: "A formula for the quintic" },
  { from: 1637, to: 1995, kind: "found", zh: "费马大定理", en: "Fermat's last theorem" },
  { from: 1742, to: NOW, kind: "open", zh: "哥德巴赫猜想", en: "Goldbach's conjecture" },
  { from: 1852, to: 1976, kind: "found", zh: "四色定理", en: "Four colours" },
  { from: 1859, to: 2026, kind: "found", zh: "黎曼猜想", en: "The Riemann hypothesis" },
  { from: 1878, to: 1963, kind: "never", zh: "连续统假设", en: "The continuum hypothesis" },
  { from: 1971, to: NOW, kind: "open", zh: "P 与 NP 是否相同", en: "Whether P equals NP" },
];
const labels = {
  zh: {
    line: "{y} 年，这 {n} 个问题里有 {k} 个悬而未决。当时的人分不清它们属于哪一种。", now: "到今天，{n} 个问题里还有 {k} 个悬而未决，仍然不知道它们属于哪一种。",
    found: "找到了证明", never: "证明了在规则之内做不到", open: "悬而未决",
  },
  en: {
    line: "In {y}, {k} of the {n} questions asked by then were open, and nobody could tell which kind they were.", now: "Today {k} of the {n} questions are still open, and still nobody can tell which kind they are.",
    found: "a proof was found", never: "shown to be impossible within the rules", open: "open",
  },
};
type P = { year: number };
const state = (y: number) => { const asked = ROWS.filter((q) => q.from <= y); return { n: asked.length, k: asked.filter((q) => q.kind === "open" || q.to > y).length }; };
const sentence = (p: P, lang: Lang) => { const s = state(p.year); return (p.year >= NOW ? labels[lang].now : labels[lang].line).replace("{y}", String(p.year)).replace("{n}", String(s.n)).replace("{k}", String(s.k)); };

function render(st: State<P>, lang: Lang): string {
  const W = st.w, L = labels[lang], top = say([sentence(st.p, lang)], W), narrow = W < 480, Y = st.p.year;
  const tint: Record<Kind, string> = { found: R.next, never: R.old, open: C.ink3 };
  // the key
  const out: string[] = [top.svg];
  let kx = 4, ky = top.bottom + 24;
  for (const k of ["found", "never", "open"] as Kind[]) {
    const w = 26 + (lang === "zh" ? 13 : 7) * L[k].length + 14;
    if (kx + w > W && kx > 4) { kx = 4; ky += 20; }
    out.push(el("rect", { x: kx, y: ky - 9, width: 18, height: 9, rx: 2, fill: tint[k], opacity: k === "open" ? 0.45 : 1 }), text(kx + 24, ky, L[k], { "font-size": TYPE.body, fill: C.ink2 }));
    kx += w;
  }
  const x0 = narrow ? 8 : lang === "zh" ? 180 : 190, x1 = W - 28, at = (y: number) => x0 + ((x1 - x0) * (Math.max(FIRST, y) - FIRST)) / (NOW - FIRST);
  const step = narrow ? 40 : 30, y0 = ky + 18;
  const bottom = y0 + ROWS.length * step;
  for (let y = 1500; y <= 2000; y += 100) out.push(el("line", { x1: at(y), y1: y0, x2: at(y), y2: bottom, stroke: C.grid, "stroke-width": 1 }), text(at(y), bottom + 17, String(y), { "text-anchor": "middle", "font-size": TYPE.body, fill: C.ink2 }));
  ROWS.forEach((q, i) => {
    const y = y0 + i * step + (narrow ? 28 : step / 2);
    const asked = q.from <= Y, end = Math.min(q.to, Y), done = q.kind !== "open" && q.to <= Y;
    out.push(text(narrow ? x0 : x0 - 12, narrow ? y - 11 : y + 4, q[lang], { "text-anchor": narrow ? "start" : "end", "font-size": TYPE.label, fill: asked ? C.ink : C.ink3, class: "fig-t-halo" }));
    if (!asked) return;
    out.push(el("rect", { x: at(q.from), y: y - 5, width: Math.max(2, at(end) - at(q.from)), height: 10, rx: 2, fill: done ? tint[q.kind] : C.ink3, opacity: done ? 1 : 0.45 }));
    if (done) out.push(text(at(end) + 6, y + 4, String(q.to), { "font-size": TYPE.body, fill: C.ink2, class: "fig-t-halo" }));
  });
  if (Y < NOW) out.push(el("line", { x1: at(Y), y1: y0 - 4, x2: at(Y), y2: bottom, stroke: R.mark, "stroke-width": 1.6, "stroke-dasharray": "4 3" }));
  return svg(W, bottom + 26, sentence(st.p, lang), ...out);
}

export default defineFigure({
  name: "unresolved",
  title: { en: "Open questions, and what they turned out to be", zh: "悬而未决的问题，后来各是什么结果" },
  labels,
  params: { year: { kind: "choice", label: { en: "Seen from", zh: "站在哪一年看" }, options: [
    ...[1700, 1800, 1850, 1900, 1950].map((y) => ({ value: y, label: { en: String(y), zh: String(y) } })),
    { value: NOW, label: { en: "today", zh: "今天" } },
  ], default: NOW } },
  render: (st, lang) => render(st as State<P>, lang),
  describe: (st, lang) => sentence((st as State<P>).p, lang),
});
