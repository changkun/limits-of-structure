// Simon's two watchmakers (chapter 8): the expected work to finish one watch, against the
// chance that a step is interrupted.

import { defineFigure, type Lang, type State } from "bookkit/figures/types.ts";
import { el, svg, text } from "bookkit/figures/lib/svg.ts";
import { C, TYPE } from "bookkit/figures/lib/theme.ts";
import { curve, dots, frame, frameAxes } from "bookkit/figures/lib/plot.ts";
import { grid } from "bookkit/figures/lib/scale.ts";
import { say } from "./lib/say.ts";
import { R } from "./lib/roles.ts";
import { staged, whole } from "../sim/watchmakers.ts";

const labels = {
  zh: {
    line: "每装一个零件，有 {p}% 的机会被打断。一次装完平均要动手 {a}，分成部件只要 {b}。",
    calm: "没有人打断时，一次装完要动手 {a}，分成部件要 {b}，反而多一些。",
    x: "装一个零件时被打断的机会（%）", y: "装好一块表平均要动手几次", one: "一次装完", two: "先装部件",
  },
  en: {
    line: "Each part added has a {p}% chance of an interruption. In one piece a watch takes {a} operations on average, in subassemblies {b}.",
    calm: "With no interruptions, one piece takes {a} operations and subassemblies take {b}, a little more.",
    x: "chance of an interruption at each part (%)", y: "operations to finish one watch, on average", one: "in one piece", two: "subassemblies first",
  },
};
type P = { p: number; size: number };
const PARTS = 1000;
const num = (v: number, lang: Lang) => lang === "zh"
  ? (v < 1e4 ? `${Math.round(v).toLocaleString("en-US")} 次` : `${Number((v / 1e4).toPrecision(3)).toLocaleString("en-US")} 万次`)
  : Number(v.toPrecision(v < 1e4 ? 4 : 3)).toLocaleString("en-US");
const sentence = (p: P, lang: Lang) => {
  const L = labels[lang], q = p.p / 100;
  return (q === 0 ? L.calm : L.line).replace("{p}", String(p.p)).replace("{a}", num(whole(PARTS, q), lang)).replace("{b}", num(staged(PARTS, p.size, q), lang));
};
const SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹";
const power = (v: number) => `10${[...String(Math.round(v))].map((d) => SUP[+d]).join("")}`;

function render(st: State<P>, lang: Lang): string {
  const W = st.w, L = labels[lang], top = say([sentence(st.p, lang)], W);
  const f = frame({ w: W, top: top.bottom + 16, height: W < 480 ? 220 : 250, yDomain: [2, 8], xDomain: [0, 1.5], xTitle: L.x, yTitle: L.y, yFormat: power, yCount: 6 });
  const xs = grid(0, 1.5, 151);
  const a = xs.map((x) => Math.log10(whole(PARTS, x / 100))), b = xs.map((x) => Math.log10(staged(PARTS, st.p.size, x / 100)));
  const keep = xs.map((_, i) => i).filter((i) => a[i] <= 8);
  const q = st.p.p / 100, ya = Math.log10(whole(PARTS, q)), yb = Math.log10(staged(PARTS, st.p.size, q));
  return svg(W, f.bottom + 44, sentence(st.p, lang), top.svg,
    frameAxes(f, { xTitle: L.x, yTitle: L.y, yFormat: power, yCount: 6 }),
    curve(f, keep.map((i) => xs[i]), keep.map((i) => a[i]), { stroke: R.old, "stroke-width": 2.2 }),
    curve(f, xs, b, { stroke: R.next, "stroke-width": 2.2 }),
    el("line", { x1: f.x(st.p.p), x2: f.x(st.p.p), y1: f.y(Math.min(8, ya)), y2: f.y(yb), stroke: R.mark, "stroke-width": 1.4, "stroke-dasharray": "3 3" }),
    dots(f, [[st.p.p, yb], ...(ya <= 8 ? [[st.p.p, ya] as [number, number]] : [])], { fill: R.mark, r: 5 }),
    text(f.x(0.52), f.y(Math.log10(whole(PARTS, 0.0056))) - 6, L.one, { "text-anchor": "end", "font-size": TYPE.label, fill: C.ink, class: "fig-t-halo" }),
    text(f.x(0.95), f.y(Math.log10(staged(PARTS, st.p.size, 0.0095))) - 12, L.two, { "text-anchor": "middle", "font-size": TYPE.label, fill: C.ink, class: "fig-t-halo" }));
}

export default defineFigure({
  name: "watchmakers",
  title: { en: "Two ways to assemble a watch that is often interrupted", zh: "两种装表的办法" },
  labels,
  params: {
    p: { kind: "range", label: { en: "Chance of an interruption", zh: "被打断的机会" }, min: 0, max: 1.5, default: 1, step: 0.1, unit: { en: "%", zh: "%" } },
    size: { kind: "choice", label: { en: "Parts in a subassembly", zh: "每个部件几个零件" }, options: [{ value: 5, label: { en: "5", zh: "5" } }, { value: 10, label: { en: "10", zh: "10" } }, { value: 32, label: { en: "32", zh: "32" } }], default: 10 },
  },
  render: (st, lang) => render(st as State<P>, lang),
  describe: (st, lang) => sentence((st as State<P>).p, lang),
});
