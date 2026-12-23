// One large change made in several steps (chapter 7). Cutting it up helps only when a
// translation between neighbouring steps gets cheaper faster than the step gets smaller.

import { defineFigure, type Lang, type State } from "bookkit/figures/types.ts";
import { svg, text } from "bookkit/figures/lib/svg.ts";
import { C, TYPE } from "bookkit/figures/lib/theme.ts";
import { curve, dots, frame, frameAxes } from "bookkit/figures/lib/plot.ts";
import { memo } from "bookkit/figures/lib/random.ts";
import { say } from "./lib/say.ts";
import { R } from "./lib/roles.ts";
import { bySteps, stepThreshold } from "../sim/switching.ts";

const labels = {
  zh: {
    line: "分 {m} 步走，每一步的门槛是 {p}%，总共要等约{w}。", free: "分 {m} 步走，每一步都不用等别人，总共约{w}。", one: "一步走完，门槛是 {p}%，要等约{w}。",
    x: "分成几步", y: "九成的人走完要几轮", prop: "翻译代价按比例缩小", fast: "翻译代价缩小得更快", r: " {n} 轮", k: " {n} 万轮",
  },
  en: {
    line: "In {m} steps, each has a threshold of {p}%, and the whole change takes about {w}.", free: "In {m} steps, none has to wait for others, and the whole change takes about {w}.", one: "In one step the threshold is {p}%, and the change takes about {w}.",
    x: "number of steps", y: "rounds until nine in ten have finished", prop: "translation shrinks in proportion", fast: "translation shrinks faster", r: "{n} rounds", k: "{n} thousand rounds",
  },
};
type P = { m: number; shape: number };
const T = 4, N = 24, NOISE = 0.1, MS = [1, 2, 3, 4, 5];
const wait = memo((m: number, shape: number) => bySteps(m, T, shape, N, NOISE), 64);
const say2 = (v: number, lang: Lang) => {
  const two = (x: number) => String(Number(x.toPrecision(2)));
  return v < 1e4 ? labels[lang].r.replace("{n}", two(v)) : labels[lang].k.replace("{n}", two(lang === "zh" ? v / 1e4 : v / 1e3));
};
const sentence = (p: P, lang: Lang) => {
  const L = labels[lang], h = stepThreshold(p.m, T, p.shape);
  return (p.m === 1 ? L.one : h <= 0 ? L.free : L.line).replace("{m}", String(p.m)).replace("{p}", String(Math.round(h * 1000) / 10)).replace("{w}", say2(wait(p.m, p.shape), lang));
};
const SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹";
const power = (v: number) => (v === 0 ? "1" : v === 1 ? "10" : `10${[...String(Math.round(v))].map((d) => SUP[+d]).join("")}`);

function render(st: State<P>, lang: Lang): string {
  const W = st.w, L = labels[lang], top = say([sentence(st.p, lang)], W);
  const whole = (v: number) => (Number.isInteger(v) ? String(v) : "");
  const f = frame({ w: W, top: top.bottom + 16, height: W < 480 ? 220 : 250, yDomain: [0, 7], xDomain: [1, 5], xTitle: L.x, yTitle: L.y, yFormat: power, yCount: 7, xFormat: whole });
  const prop = MS.map((m) => Math.log10(wait(m, 1))), fast = MS.map((m) => Math.log10(wait(m, 2)));
  return svg(W, f.bottom + 44, sentence(st.p, lang), top.svg,
    frameAxes(f, { xTitle: L.x, yTitle: L.y, yFormat: power, yCount: 7, xFormat: whole }),
    curve(f, MS, prop, { stroke: R.old, "stroke-width": 2.2 }), dots(f, MS.map((m, i) => [m, prop[i]]), { fill: R.old }),
    curve(f, MS, fast, { stroke: R.next, "stroke-width": 2.2 }), dots(f, MS.map((m, i) => [m, fast[i]]), { fill: R.next }),
    dots(f, [[st.p.m, Math.log10(wait(st.p.m, st.p.shape))]], { fill: R.mark, r: 6 }),
    text(f.x(3), f.y(prop[2]) - 13, L.prop, { "text-anchor": "middle", "font-size": TYPE.label, fill: C.ink, class: "fig-t-halo" }),
    text(f.x(3.1), f.y(fast[2]) - 13, L.fast, { "text-anchor": "start", "font-size": TYPE.label, fill: C.ink, class: "fig-t-halo" }));
}

export default defineFigure({
  name: "steps",
  title: { en: "Cutting a change into steps helps when the steps fit together", zh: "拆成小步有没有用，要看相邻两步合不合得上" },
  labels,
  params: {
    m: { kind: "range", label: { en: "Steps", zh: "分成几步" }, min: 1, max: 5, default: 2, step: 1 },
    shape: { kind: "choice", label: { en: "Translation between steps", zh: "相邻两步的翻译代价" }, options: [{ value: 1, label: { en: "in proportion", zh: "按比例缩小" } }, { value: 2, label: { en: "faster", zh: "缩小得更快" } }], default: 2 },
  },
  render: (st, lang) => render(st as State<P>, lang),
  describe: (st, lang) => sentence((st as State<P>).p, lang),
});
