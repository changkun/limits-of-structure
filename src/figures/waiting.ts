// Rounds until nine in ten have switched, for more and more people: everyone meeting
// everyone, and everyone meeting only the two beside them (chapter 6). The first is
// computed exactly, the second simulated.

import { defineFigure, type Lang, type State } from "bookkit/figures/types.ts";
import { bandPath, el, svg, text } from "bookkit/figures/lib/svg.ts";
import { C, TYPE } from "bookkit/figures/lib/theme.ts";
import { curve, dots, frame, frameAxes } from "bookkit/figures/lib/plot.ts";
import { memo } from "bookkit/figures/lib/random.ts";
import { say } from "./lib/say.ts";
import { R } from "./lib/roles.ts";
import { at, everyone, ring, threshold } from "../sim/switching.ts";

const labels = {
  zh: {
    line: "门槛 {p}%。40 个人时，人人往来要等{a}，只和左右两人往来要等{b}。", never: "很久，400 轮内多数没有等到",
    x: "人数", y: "九成的人换过去要几轮", all: "人人互相往来", near: "每人只和左右两人往来", r: " {n} 轮", w: " {n} 万轮", y8: " {n} 亿轮",
  },
  en: {
    line: "Threshold {p}%. With 40 people the wait is {a} when everyone deals with everyone, and {b} when each deals with only two neighbors.", never: "long: most histories do not get there in 400 rounds",
    x: "number of people", y: "rounds until nine in ten have switched", all: "everyone deals with everyone", near: "each deals with two neighbors", r: "{n} rounds", w: "{n} thousand rounds", y8: "{n} million rounds",
  },
};
type P = { t: number; noise: number };
const NS = [8, 16, 24, 32, 40];
const data = memo((t: number, noise: number) => {
  const p = threshold(1, t), e = noise / 100;
  return { p, all: NS.map((n) => everyone(n, p, e)), near: NS.map((n) => { const s = ring(n, p, e); return [at(s, 0.1), at(s, 0.5), at(s, 0.9)]; }) };
});
function rounds(v: number, lang: Lang): string {
  const L = labels[lang];
  if (!Number.isFinite(v)) return L.never;
  const two = (x: number) => String(Number(x.toPrecision(2)));
  if (lang === "zh") return v < 1e4 ? L.r.replace("{n}", two(Math.round(v))) : v < 1e8 ? L.w.replace("{n}", two(v / 1e4)) : L.y8.replace("{n}", two(v / 1e8));
  return v < 1e4 ? L.r.replace("{n}", two(Math.round(v))) : v < 1e6 ? L.w.replace("{n}", two(v / 1e3)) : L.y8.replace("{n}", Number(two(v / 1e6)).toLocaleString("en-US"));
}
const sentence = (p: P, lang: Lang) => {
  const d = data(p.t, p.noise);
  return labels[lang].line.replace("{p}", String(Math.round(d.p * 1000) / 10)).replace("{a}", rounds(d.all[4][1], lang)).replace("{b}", rounds(d.near[4][1], lang));
};
const SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹";
const power = (v: number) => (v === 0 ? "1" : v === 1 ? "10" : `10${[...String(Math.round(v))].map((c) => SUP[Number(c)]).join("")}`);

function render(st: State<P>, lang: Lang): string {
  const W = st.w, L = labels[lang], d = data(st.p.t, st.p.noise), top = say([sentence(st.p, lang)], W);
  const l10 = (v: number) => Math.log10(Math.max(1, v));
  const hi = Math.ceil(Math.max(4, ...d.all.map((q) => l10(q[2]))));
  const f = frame({ w: W, top: top.bottom + 16, height: W < 480 ? 230 : 260, yDomain: [0, hi], xDomain: [8, 40], xTitle: L.x, yTitle: L.y, yFormat: power, yCount: Math.min(hi, 6) });
  const line = (qs: number[][], color: string, dash?: string) => {
    const ok = qs.map((q, i) => [NS[i], q] as const).filter(([, q]) => Number.isFinite(q[1]));
    const cap = (v: number) => (Number.isFinite(v) ? v : 400);
    return el("path", { d: bandPath(ok.map(([n, q]) => [f.x(n), f.y(l10(cap(q[2])))]), ok.map(([n, q]) => [f.x(n), f.y(l10(q[0]))])), fill: color, opacity: 0.16 })
      + curve(f, ok.map(([n]) => n), ok.map(([, q]) => l10(q[1])), { stroke: color, "stroke-width": 2.2, ...(dash ? { "stroke-dasharray": dash } : {}) })
      + dots(f, ok.map(([n, q]) => [n, l10(q[1])]), { fill: color, r: 4 });
  };
  const yAll = f.y(l10(d.all[2][1])), yNear = f.y(l10(d.near[2][1]));
  return svg(W, f.bottom + 44, sentence(st.p, lang), top.svg,
    frameAxes(f, { xTitle: L.x, yTitle: L.y, yFormat: power, yCount: Math.min(hi, 6) }),
    line(d.all, R.old), Number.isFinite(d.near[4][1]) ? line(d.near, R.next) : "",
    text(f.x(22.5), Math.max(f.top + 14, yAll - 14), L.all, { "text-anchor": "end", "font-size": TYPE.label, fill: C.ink, class: "fig-t-halo" }),
    Number.isFinite(d.near[4][1]) ? text(f.x(24), Math.min(f.bottom - 8, yNear + 26), L.near, { "text-anchor": "middle", "font-size": TYPE.label, fill: C.ink, class: "fig-t-halo" }) : "");
}

export default defineFigure({
  name: "waiting",
  title: { en: "Who deals with whom decides how long the wait is", zh: "和谁往来，决定要等多久" },
  labels,
  params: {
    t: { kind: "range", label: { en: "Cost of a translation", zh: "翻译代价" }, min: 2, max: 10, default: 4, step: 1 },
    noise: { kind: "choice", label: { en: "Picks at random", zh: "随意挑选的机会" }, options: [{ value: 5, label: { en: "5%", zh: "5%" } }, { value: 10, label: { en: "10%", zh: "10%" } }, { value: 20, label: { en: "20%", zh: "20%" } }], default: 10 },
  },
  render: (st, lang) => render(st as State<P>, lang),
  describe: (st, lang) => sentence((st as State<P>).p, lang),
});
