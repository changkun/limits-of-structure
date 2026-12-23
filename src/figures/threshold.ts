// How many others must have switched before switching pays, against the cost of a
// translation (chapter 6). The reader's own cost is a point on the curve.

import { defineFigure, type Lang, type State } from "bookkit/figures/types.ts";
import { el, svg, text } from "bookkit/figures/lib/svg.ts";
import { C, TYPE } from "bookkit/figures/lib/theme.ts";
import { curve, dots, frame, frameAxes } from "bookkit/figures/lib/plot.ts";
import { grid } from "bookkit/figures/lib/scale.ts";
import { say } from "./lib/say.ts";
import { R } from "./lib/roles.ts";
import { threshold } from "../sim/switching.ts";

const labels = {
  zh: {
    line: "翻译一次的代价是新结构好处的 {t} 倍{k}：别人当中有 {p}% 以上换了，自己换才划算。", learn: "，每次还要摊 {k} 份学习成本",
    alone: "翻译一次的代价是新结构好处的 {t} 倍{k}：一个人单独换也划算。",
    x: "翻译代价 t（新结构用一次多得的好处为 1）", y: "别人当中已经换了的比例", go: "换过去更划算", stay: "留在原处更划算", half: "一半",
  },
  en: {
    line: "A translation costs {t} times what the new structure gains{k}: switching pays once more than {p}% of the others have switched.", learn: ", and learning adds {k} to every use",
    alone: "A translation costs {t} times what the new structure gains{k}: switching pays even for one person alone.",
    x: "cost of a translation t (gain of one use = 1)", y: "share of the others who have switched", go: "switching pays", stay: "staying pays", half: "half",
  },
};
type P = { t: number; k: number };
const n1 = (v: number) => String(Math.round(v * 100) / 100);
const sentence = (p: P, lang: Lang) => {
  const L = labels[lang], v = threshold(1, p.t, p.k);
  return (v <= 0 ? L.alone : L.line).replace("{t}", n1(p.t)).replace("{k}", p.k ? L.learn.replace("{k}", n1(p.k)) : "").replace("{p}", String(Math.round(v * 1000) / 10));
};

function render(st: State<P>, lang: Lang): string {
  const W = st.w, L = labels[lang], top = say([sentence(st.p, lang)], W);
  const pct = (v: number) => `${Math.round(v * 100)}%`;
  const f = frame({ w: W, top: top.bottom + 16, height: W < 480 ? 210 : 240, yDomain: [0, 0.8], xDomain: [0, 20], xTitle: L.x, yTitle: L.y, yFormat: pct });
  const from = Math.max(0.6, (1 - st.p.k) || 0.6);
  const xs = grid(st.p.k >= 1 ? 0.8 : from, 20, 160).filter((t) => { const v = threshold(1, t, st.p.k); return v >= 0 && v <= 0.8; });
  const ys = xs.map((t) => threshold(1, t, st.p.k));
  const edge = xs.map((t, i) => `${f.x(t).toFixed(1)},${f.y(ys[i]).toFixed(1)}`);
  // Left of the curve's first point: always worth switching where the curve starts at zero.
  const start = ys[0] < 0.4 ? `${f.x(0)},${f.y(0)} ` : `${f.x(0)},${f.y(0.8)} `;
  const above = `M${start}L${edge.join("L")}L${f.right},${f.y(0.8)}L${f.x(0)},${f.y(0.8)}Z`;
  const v = threshold(1, st.p.t, st.p.k);
  const shown = v >= 0 && v <= 0.8;
  return svg(W, f.bottom + 44, sentence(st.p, lang), top.svg,
    el("path", { d: above, fill: R.next, opacity: 0.13 }),
    frameAxes(f, { xTitle: L.x, yTitle: L.y, yFormat: pct }),
    el("line", { x1: f.left, x2: f.right, y1: f.y(0.5), y2: f.y(0.5), stroke: C.ink3, "stroke-width": 1, "stroke-dasharray": "4 3" }),
    text(f.right - 4, f.y(0.5) - 6, L.half, { "text-anchor": "end", "font-size": TYPE.small, class: "fig-t-muted" }),
    curve(f, xs, ys, { stroke: C.ink, "stroke-width": 2.2 }),
    text(f.x(10), f.y(0.7), L.go, { "text-anchor": "middle", "font-size": TYPE.label, fill: C.ink }),
    text(f.x(12), f.y(0.17), L.stay, { "text-anchor": "middle", "font-size": TYPE.label, fill: C.ink2 }),
    shown ? el("line", { x1: f.x(st.p.t), x2: f.x(st.p.t), y1: f.y(0), y2: f.y(v), stroke: R.mark, "stroke-width": 1.4, "stroke-dasharray": "3 3" }) : "",
    shown ? dots(f, [[st.p.t, v]], { fill: R.mark, r: 5 }) : "",
    shown ? text(f.x(st.p.t) + 9, f.y(v) + 17, `${Math.round(v * 1000) / 10}%`, { "font-size": TYPE.label, fill: R.mark, class: "fig-t-strong fig-t-halo" }) : "");
}

export default defineFigure({
  name: "threshold",
  title: { en: "The dearer the translation, the more others must go first", zh: "翻译越贵，要等越多的人先换" },
  labels,
  params: {
    t: { kind: "range", label: { en: "Cost of a translation", zh: "翻译代价" }, min: 1, max: 20, default: 4, step: 0.5 },
    k: { kind: "range", label: { en: "Learning cost per use", zh: "每次摊到的学习成本" }, min: 0, max: 2, default: 0, step: 0.25 },
  },
  render: (st, lang) => render(st as State<P>, lang),
  describe: (st, lang) => sentence((st as State<P>).p, lang),
});
