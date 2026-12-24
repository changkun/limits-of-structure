// Neighbours that must differ (chapter 8): every pair can be satisfied, a ring of three
// cannot. The reader flips the values.

import { defineFigure, type Lang, type State } from "bookkit/figures/types.ts";
import { el, svg, text } from "bookkit/figures/lib/svg.ts";
import { C, TYPE } from "bookkit/figures/lib/theme.ts";
import { say } from "./lib/say.ts";
import { R } from "./lib/roles.ts";

const labels = {
  zh: {
    ok: "每条规定都满足了。", bad: "有 {n} 条规定没有满足。",
    chain: "这里没有环，一个接一个地定下去，总能全部满足。", odd: "三样东西围成一圈，每样只有两种取值，怎样改都至少有一条不满足。", even: "四样东西围成一圈，这一次可以全部满足。",
    differ: "不同", same: "相同",
  },
  en: {
    ok: "Every rule is met.", bad: "Rules broken: {n}.",
    chain: "There is no ring here: settle them one after another and all rules can be met.", odd: "With three in a ring and two values each, at least one rule is always broken.", even: "With four in a ring, this time all rules can be met.",
    differ: "differ", same: "equal",
  },
};
const NAMES: Record<Lang, string[]> = { zh: ["甲", "乙", "丙", "丁"], en: ["A", "B", "C", "D"] };
type P = { shape: string; v: number };
export const edges = (shape: string): Array<[number, number]> => (shape === "chain" ? [[0, 1], [1, 2]] : shape === "odd" ? [[0, 1], [1, 2], [2, 0]] : [[0, 1], [1, 2], [2, 3], [3, 0]]);
export const broken = (shape: string, v: number): number => edges(shape).filter(([a, b]) => ((v >> a) & 1) === ((v >> b) & 1)).length;
const sentence = (p: P, lang: Lang) => {
  const L = labels[lang], n = broken(p.shape, p.v);
  return `${n ? L.bad.replace("{n}", String(n)) : L.ok}${lang === "zh" ? "" : " "}${L[p.shape as "odd"]}`;
};

function render(st: State<P>, lang: Lang): string {
  const W = st.w, L = labels[lang], top = say([sentence(st.p, lang)], W), y0 = top.bottom + 40, m = W / 2, a = Math.min(150, W * 0.3);
  const at: Array<[number, number]> = st.p.shape === "even" ? [[m - a, y0], [m + a, y0], [m + a, y0 + 150], [m - a, y0 + 150]] : [[m, y0], [m + a, y0 + 150], [m - a, y0 + 150]];
  const same = ([i, j]: [number, number]) => ((st.p.v >> i) & 1) === ((st.p.v >> j) & 1);
  const lines = edges(st.p.shape).map((e) => {
    const [p, q] = [at[e[0]], at[e[1]]], bad = same(e), x = (p[0] + q[0]) / 2, y = (p[1] + q[1]) / 2, flat = Math.abs(p[1] - q[1]) < 1;
    return el("line", { x1: p[0], y1: p[1], x2: q[0], y2: q[1], stroke: bad ? R.mark : C.ink3, "stroke-width": bad ? 3 : 1.6, ...(bad ? { "stroke-dasharray": "6 4" } : {}) })
      + text(x + (flat ? 0 : x > m ? 12 : x < m ? -12 : 0), y + (flat ? -9 : 4), bad ? L.same : L.differ, { "text-anchor": flat || x === m ? "middle" : x > m ? "start" : "end", "font-size": TYPE.label, fill: bad ? R.mark : C.ink2, class: `${bad ? "fig-t-strong " : ""}fig-t-halo` });
  });
  const nodes = at.map(([x, y], i) => el("circle", { cx: x, cy: y, r: 26, fill: (st.p.v >> i) & 1 ? R.next : C.paper, stroke: R.next, "stroke-width": 2, "data-fig-hit": `n-${i}` })
    + text(x, y + 5, `${NAMES[lang][i]} ${(st.p.v >> i) & 1}`, { "text-anchor": "middle", "font-size": TYPE.label, fill: (st.p.v >> i) & 1 ? C.paper : C.ink, class: "fig-t-strong", "pointer-events": "none" }));
  return svg(W, y0 + 190, sentence(st.p, lang), top.svg, ...lines, ...nodes);
}

export default defineFigure({
  name: "disagree",
  title: { en: "Rules that agree two by two", zh: "两两对得上的规定" },
  labels,
  params: {
    shape: { kind: "choice", label: { en: "Arrangement", zh: "怎样相连" }, options: [{ value: "chain", label: { en: "a chain", zh: "一条链" } }, { value: "odd", label: { en: "ring of three", zh: "三个一圈" } }, { value: "even", label: { en: "ring of four", zh: "四个一圈" } }], default: "odd" },
    v: { kind: "range", label: { en: "Values", zh: "取值" }, min: 0, max: 15, default: 2, step: 1, control: false },
  },
  render: (st, lang) => render(st as State<P>, lang),
  describe: (st, lang) => sentence((st as State<P>).p, lang),
  pointer: (p, e) => {
    const m = /^n-(\d)$/.exec(e.target ?? "");
    return m && e.phase === "click" ? { ...p, v: Number(p.v) ^ (1 << Number(m[1])) } : null;
  },
  actions: [{ label: { en: "Change the next value", zh: "换一种取值" }, run: (p) => ({ ...p, v: (Number(p.v) + 1) % 16 }) }],
  hint: { en: "Click a circle to change its value.", zh: "点击一个圆，改变它的取值。" },
});
