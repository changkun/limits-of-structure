// Two tables of four things that can be combined (chapters 1 and 2). When a table can be
// laid over the other by renaming, the two are one structure; the rectangle's cannot.

import { defineFigure, type Lang, type State } from "bookkit/figures/types.ts";
import { el, g, svg, text } from "bookkit/figures/lib/svg.ts";
import { C, TYPE } from "bookkit/figures/lib/theme.ts";
import { say } from "./lib/say.ts";
import { R } from "./lib/roles.ts";

const labels = {
  zh: {
    turns: "正方形的转动", add: "0 到 3 的加法，满 4 减 4", mult: "1、i、−1、−i 的乘法", rect: "长方形的对称",
    same: "先 {a}，再 {b}，等于 {c}。右边对应的是 {x} 和 {y}，得到 {z}，正好在同一格。两张表只是名字不同。",
    diff: "先 {a}，再 {b}，等于 {c}。右边 {x} 和 {y} 得到 {z}，在另一处。右边每个动作做两次都回到原处，左边转 90° 不是这样，所以怎样改名字都对不上。",
    diffok: "先 {a}，再 {b}，等于 {c}。右边 {x} 和 {y} 得到 {z}。这一格对得上，但别的格对不上，例如 90° 和 90°。",
    first: "先做", second: "再做",
  },
  en: {
    turns: "turning a square", add: "adding 0 to 3, wrapping at 4", mult: "multiplying 1, i, −1, −i", rect: "the symmetries of a rectangle",
    same: "First {a}, then {b}, makes {c}. On the right, {x} and {y} make {z}, in the very same cell. The two tables differ only in names.",
    diff: "First {a}, then {b}, makes {c}. On the right, {x} and {y} make {z}, somewhere else. Every move on the right undoes itself when done twice; a turn of 90° does not. No renaming can match the two.",
    diffok: "First {a}, then {b}, makes {c}. On the right, {x} and {y} make {z}. This cell matches, but others do not: try 90° and 90°.",
    first: "first", second: "then",
  },
};
type P = { a: number; b: number; other: string };
const NAMES: Record<string, Record<Lang, string[]>> = {
  turns: { zh: ["0°", "90°", "180°", "270°"], en: ["0°", "90°", "180°", "270°"] },
  add: { zh: ["0", "1", "2", "3"], en: ["0", "1", "2", "3"] },
  mult: { zh: ["1", "i", "−1", "−i"], en: ["1", "i", "−1", "−i"] },
  rect: { zh: ["不动", "左右翻", "转半圈", "上下翻"], en: ["still", "flip ↔", "half turn", "flip ↕"] },
};
const SHORT: Record<Lang, string[]> = { zh: ["静", "左右", "半圈", "上下"], en: ["still", "↔", "half", "↕"] };
// The place in the list of a combined with b: turning adds, the rectangle's moves cancel.
export const combine = (sys: string, a: number, b: number): number => (sys === "rect" ? a ^ b : (a + b) % 4);
const sentence = (p: P, lang: Lang) => {
  const L = labels[lang], c = combine("turns", p.a, p.b), z = combine(p.other, p.a, p.b), T = NAMES.turns[lang], O = NAMES[p.other][lang];
  return (p.other !== "rect" ? L.same : c === z ? L.diffok : L.diff).replace("{a}", T[p.a]).replace("{b}", T[p.b]).replace("{c}", T[c]).replace("{x}", O[p.a]).replace("{y}", O[p.b]).replace("{z}", O[z]);
};
const TINT = [0.05, 0.2, 0.4, 0.62];

function table(x: number, y: number, cell: number, sys: string, p: P, lang: Lang, side: string): string {
  const names = sys === "rect" ? SHORT[lang] : NAMES[sys][lang], out: string[] = [], h = Math.min(cell, 34);
  for (let i = 0; i < 4; i++) {
    out.push(text(x + cell * (i + 1.5), y + h * 0.66, names[i], { "text-anchor": "middle", "font-size": TYPE.body, fill: i === p.b ? R.mark : C.ink2, class: i === p.b ? "fig-t-strong" : "" }));
    out.push(text(x + cell * 0.55, y + h * (i + 1.66), names[i], { "text-anchor": "middle", "font-size": TYPE.body, fill: i === p.a ? R.mark : C.ink2, class: i === p.a ? "fig-t-strong" : "" }));
    for (let j = 0; j < 4; j++) {
      const k = combine(sys, i, j);
      out.push(el("rect", { x: x + cell * (j + 1) + 1, y: y + h * (i + 1) + 1, width: cell - 2, height: h - 2, rx: 3, fill: R.next, opacity: TINT[k], "data-fig-hit": `${side}-${i}-${j}` }));
      out.push(text(x + cell * (j + 1.5), y + h * (i + 1.64), names[k], { "text-anchor": "middle", "font-size": TYPE.body, fill: C.ink, "pointer-events": "none" }));
    }
  }
  out.push(el("rect", { x: x + cell * (p.b + 1), y: y + h * (p.a + 1), width: cell, height: h, rx: 4, fill: "none", stroke: R.mark, "stroke-width": 2.2 }));
  return g({}, ...out);
}

function render(st: State<P>, lang: Lang): string {
  const W = st.w, L = labels[lang], narrow = W < 480, top = say([sentence(st.p, lang)], W);
  const gap = narrow ? 14 : 34, cell = Math.min(56, (W - gap - 4) / 10), h = Math.min(cell, 34), y = top.bottom + 34;
  const x1 = narrow ? 0 : (W - gap - cell * 10) / 2, x2 = x1 + cell * 5 + gap;
  const head = (x: number, s: string) => text(x + cell * 3, y - 6, s, { "text-anchor": "middle", "font-size": narrow ? TYPE.small : TYPE.label, fill: C.ink, class: "fig-t-strong" });
  return svg(W, y + h * 5 + 8, sentence(st.p, lang), top.svg, head(x1, L.turns), head(x2, labels[lang][st.p.other as "add"]),
    table(x1, y, cell, "turns", st.p, lang, "l"), table(x2, y, cell, st.p.other, st.p, lang, "r"));
}

export default defineFigure({
  name: "fourturns",
  title: { en: "Are the two tables one structure?", zh: "两张表是不是同一个结构" },
  labels,
  params: {
    other: { kind: "choice", label: { en: "Compare with", zh: "和谁比较" }, options: [{ value: "add", label: { en: "addition", zh: "加法" } }, { value: "mult", label: { en: "multiplication", zh: "乘法" } }, { value: "rect", label: { en: "rectangle", zh: "长方形" } }], default: "add" },
    a: { kind: "range", label: { en: "Row", zh: "第几行" }, min: 0, max: 3, default: 1, step: 1, control: false },
    b: { kind: "range", label: { en: "Column", zh: "第几列" }, min: 0, max: 3, default: 2, step: 1, control: false },
  },
  render: (st, lang) => render(st as State<P>, lang),
  describe: (st, lang) => sentence((st as State<P>).p, lang),
  pointer: (p, e) => {
    const m = /^[lr]-(\d)-(\d)$/.exec(e.target ?? "");
    return m && e.phase === "click" ? { ...p, a: Number(m[1]), b: Number(m[2]) } : null;
  },
  actions: [
    { label: { en: "Next row", zh: "下一行" }, run: (p) => ({ ...p, a: (p.a + 1) % 4 }) },
    { label: { en: "Next column", zh: "下一列" }, run: (p) => ({ ...p, b: (p.b + 1) % 4 }) },
  ],
  hint: { en: "Click a cell to choose two moves.", zh: "点击一格，选两个动作。" },
});
