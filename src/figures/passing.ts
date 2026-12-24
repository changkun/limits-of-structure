// One answer handed down from generation to generation (chapter 8): how often the
// majority of a generation still has it right.

import { defineFigure, type Lang, type State } from "bookkit/figures/types.ts";
import { el, svg, text } from "bookkit/figures/lib/svg.ts";
import { C, TYPE } from "bookkit/figures/lib/theme.ts";
import { curve, dots, frame, frameAxes } from "bookkit/figures/lib/plot.ts";
import { say } from "./lib/say.ts";
import { R } from "./lib/roles.ts";
import { carried, majority } from "../sim/passing.ts";

const labels = {
  zh: {
    line: "每次传错的机会是 {e}%。到第 {g} 代，按多数人的说法去猜，猜对的机会是：传给 1 人 {a}%，传给 2 人 {b}%，传给 3 人 {c}%。",
    who: "传给 {b} 人", r: "人数 × 准确度的平方", keeps: "大于 1，留得住", loses: "不大于 1，留不住",
    x: "第几代", y: "按多数人的说法猜对的机会", half: "等于瞎猜",
  },
  en: {
    line: "Each telling goes wrong {e}% of the time. In generation {g} the majority is right {a}% of the time when each person tells 1 other, {b}% with 2, {c}% with 3.",
    who: "tell {b}", r: "people × accuracy squared", keeps: "above 1: kept", loses: "not above 1: lost",
    x: "generation", y: "chance that the majority is right", half: "a blind guess",
  },
};
type P = { e: number };
const GENERATIONS = 9, BRANCH = [1, 2, 3];
const COLOR = [R.old, R.other, R.next];
const made = new Map<string, number[]>();
const line = (b: number, e: number): number[] => {
  const key = `${b}/${e}`;
  if (!made.has(key)) made.set(key, majority(b, e / 100, GENERATIONS));
  return made.get(key)!;
};
const pct = (v: number) => String(Math.round(v * 100));
const sentence = (p: P, lang: Lang) => {
  const [a, b, c] = BRANCH.map((k) => pct(line(k, p.e)[GENERATIONS]));
  return labels[lang].line.replace("{e}", String(p.e)).replace("{g}", String(GENERATIONS)).replace("{a}", a).replace("{b}", b).replace("{c}", c);
};

function render(st: State<P>, lang: Lang): string {
  const W = st.w, L = labels[lang], narrow = W < 480, top = say([sentence(st.p, lang)], W);
  const f = frame({ w: W, top: top.bottom + 16, height: narrow ? 200 : 230, yDomain: [0.4, 1], xDomain: [0, GENERATIONS], xTitle: L.x, yTitle: L.y, yFormat: (v) => `${Math.round(v * 100)}%` });
  const xs = [...Array(GENERATIONS + 1).keys()];
  let y = f.bottom + 62;
  const rows = BRANCH.map((b, i) => {
    const r = carried(b, st.p.e / 100), keep = r > 1 + 1e-9, at = y;
    y += 21;
    return el("line", { x1: 6, x2: 26, y1: at - 4, y2: at - 4, stroke: COLOR[i], "stroke-width": 2.4 })
      + text(34, at, `${L.who.replace("{b}", String(b))}${lang === "zh" ? "：" : ": "}${b} × ${(1 - 2 * st.p.e / 100).toFixed(2)}² = ${r.toFixed(2)}${lang === "zh" ? "，" : ", "}${keep ? L.keeps : L.loses}`, { "font-size": TYPE.label, fill: C.ink });
  });
  return svg(W, y - 6, sentence(st.p, lang), top.svg,
    frameAxes(f, { xTitle: L.x, yTitle: L.y, yFormat: (v) => `${Math.round(v * 100)}%` }),
    el("line", { x1: f.left, x2: f.right, y1: f.y(0.5), y2: f.y(0.5), stroke: C.ink3, "stroke-width": 1, "stroke-dasharray": "4 3" }),
    text(f.left + 6, f.y(0.5) + 16, L.half, { "font-size": TYPE.small, class: "fig-t-muted" }),
    ...BRANCH.map((b, i) => curve(f, xs, line(b, st.p.e), { stroke: COLOR[i], "stroke-width": 2.2 }) + dots(f, xs.map((x) => [x, line(b, st.p.e)[x]] as [number, number]), { fill: COLOR[i], r: 3 })),
    ...rows);
}

export default defineFigure({
  name: "passing",
  title: { en: "An answer handed down", zh: "一个答案一代代传下去" },
  labels,
  params: {
    e: { kind: "range", label: { en: "Chance of an error in one telling", zh: "每次传错的机会" }, min: 1, max: 40, default: 10, step: 1, unit: { en: "%", zh: "%" } },
  },
  render: (st, lang) => render(st as State<P>, lang),
  describe: (st, lang) => sentence((st as State<P>).p, lang),
});
