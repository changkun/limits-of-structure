// One conclusion proved with and without intermediate statements (chapter 3): the jumps
// to rung 16 in both ways, and the number of steps as the target rises.

import { defineFigure, type Lang, type State } from "bookkit/figures/types.ts";
import { el, svg, text } from "bookkit/figures/lib/svg.ts";
import { C, TYPE } from "bookkit/figures/lib/theme.ts";
import { curve, dots, frame, frameAxes } from "bookkit/figures/lib/plot.ts";
import { say } from "./lib/say.ts";
import { R } from "./lib/roles.ts";
import { lemmas, plain } from "../sim/ladder.ts";

const labels = {
  zh: {
    line: "目标是第 {g} 级。不用引理要 {a} 步，用引理要 {b} 步。",
    one: "不用引理：一级一级上到第 16 级，16 步", many: "用引理：先证“任何一级都能再上 2、4、8、16 级”，共 9 步",
    x: "目标是第 2 的几次方级", y: "要多少步", p: "不用引理", l: "用引理",
  },
  en: {
    line: "The target is rung {g}: {a} steps without lemmas, {b} with them.",
    one: "Without lemmas: one rung at a time to rung 16, 16 steps", many: "With lemmas: first “2, 4, 8, 16 more from any rung”, 9 steps in all",
    x: "the target is rung 2 to this power", y: "steps", p: "without lemmas", l: "with lemmas",
  },
};
type P = { n: number };
const num = (v: number, lang: Lang) => (lang === "zh" && v >= 1e8 ? `${(v / 1e8).toFixed(1)} 亿` : lang === "zh" && v >= 1e5 ? `${Math.round(v / 1e4)} 万` : v.toLocaleString("en-US"));
const sentence = (p: P, lang: Lang) => labels[lang].line.replace("{g}", plain(p.n).toLocaleString("en-US")).replace("{a}", num(plain(p.n), lang)).replace("{b}", String(lemmas(p.n)));
const SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹";
const power = (v: number) => (v === 0 ? "1" : v === 1 ? "10" : `10${[...String(Math.round(v))].map((d) => SUP[+d]).join("")}`);
const NS = Array.from({ length: 31 }, (_, i) => i);

// A row of rungs 0 … 16 with an arc for every jump.
function rungs(x: number, y: number, w: number, jumps: Array<[number, number]>, color: string): string {
  const at = (i: number) => x + (w * i) / 16, out: string[] = [el("line", { x1: x, y1: y, x2: x + w, y2: y, stroke: C.ink3, "stroke-width": 1 })];
  for (const [a, b] of jumps) {
    const h = Math.min(30, 7 + ((b - a) / 16) * 34), m = (at(a) + at(b)) / 2;
    out.push(el("path", { d: `M${at(a)},${y}Q${m},${y - 2 * h} ${at(b)},${y}`, fill: "none", stroke: color, "stroke-width": 1.6 }));
  }
  for (let i = 0; i <= 16; i++) out.push(el("circle", { cx: at(i), cy: y, r: 2.4, fill: C.ink }));
  return out.join("");
}

function render(st: State<P>, lang: Lang): string {
  const W = st.w, L = labels[lang], top = say([sentence(st.p, lang)], W), x = 12, w = W - 24;
  const a = say([L.one], W, top.bottom + 30), y1 = a.bottom + 26;
  const b = say([L.many], W, y1 + 34), y2 = b.bottom + 42;
  const f = frame({ w: W, top: y2 + 34, height: W < 480 ? 180 : 200, yDomain: [0, 10], xDomain: [0, 30], xTitle: L.x, yTitle: L.y, yFormat: power, yCount: 5 });
  const lp = NS.map((n) => Math.log10(plain(n))), ll = NS.map((n) => Math.log10(lemmas(n)));
  return svg(W, f.bottom + 44, sentence(st.p, lang), top.svg,
    a.svg, rungs(x, y1, w, Array.from({ length: 16 }, (_, i) => [i, i + 1] as [number, number]), R.old),
    b.svg, rungs(x, y2, w, [[0, 1], [1, 2], [0, 2], [2, 4], [0, 4], [4, 8], [0, 8], [8, 16], [0, 16]], R.next),
    frameAxes(f, { xTitle: L.x, yTitle: L.y, yFormat: power, yCount: 5 }),
    curve(f, NS, lp, { stroke: R.old, "stroke-width": 2.2 }), curve(f, NS, ll, { stroke: R.next, "stroke-width": 2.2 }),
    dots(f, [[st.p.n, lp[st.p.n]], [st.p.n, ll[st.p.n]]], { fill: R.mark, r: 5 }),
    text(f.x(17), f.y(lp[17]) - 14, L.p, { "text-anchor": "end", "font-size": TYPE.label, fill: C.ink, class: "fig-t-halo" }),
    text(f.x(22), f.y(ll[22]) - 13, L.l, { "text-anchor": "middle", "font-size": TYPE.label, fill: C.ink, class: "fig-t-halo" }));
}

export default defineFigure({
  name: "ladder",
  title: { en: "The same conclusion with and without lemmas", zh: "同一个结论，用引理和不用引理" },
  labels,
  params: { n: { kind: "range", label: { en: "Target: rung 2 to the power", zh: "目标是 2 的几次方级" }, min: 0, max: 30, default: 10, step: 1 } },
  render: (st, lang) => render(st as State<P>, lang),
  describe: (st, lang) => sentence((st as State<P>).p, lang),
});
