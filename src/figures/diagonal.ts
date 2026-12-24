// The diagonal argument on a small table (chapter 4). The reader changes any cell; the row
// made by swapping every cell of the diagonal is never one of the rows.

import { defineFigure, type Lang, type State } from "bookkit/figures/types.ts";
import { el, svg, text } from "bookkit/figures/lib/svg.ts";
import { C, TYPE } from "bookkit/figures/lib/theme.ts";
import { say } from "./lib/say.ts";
import { R } from "./lib/roles.ts";

const N = 6;
const labels = {
  zh: {
    line: "把对角线上的内容逐格改成相反的，得到最下面一行。它和第 {i} 行在第 {i} 列不同，和其他各行也一样，所以表里没有它。",
    yes: "是", no: "否", made: "改出的一行", row: "行", col: "列",
  },
  en: {
    line: "Swap every cell of the diagonal and you get the bottom row. It differs from row {i} in column {i}, and from every other row in the same way, so the table does not have it.",
    yes: "yes", no: "no", made: "the new row", row: "row", col: "column",
  },
};
type P = { bits: string; row: number };
export const cell = (bits: string, i: number, j: number): boolean => bits[i * N + j] === "1";
export const swapped = (bits: string): boolean[] => [...Array(N).keys()].map((j) => !cell(bits, j, j));
const START = "110100001010101101001010110010010111";
const sentence = (p: P, lang: Lang) => labels[lang].line.replaceAll("{i}", String(p.row + 1));

function render(st: State<P>, lang: Lang): string {
  const W = st.w, L = labels[lang], top = say([sentence(st.p, lang)], W), { bits, row } = st.p;
  const side = lang === "zh" ? 84 : 92, w = Math.min(58, (W - side - 4) / N), h = 32, x0 = side + Math.max(0, (W - side - w * N) / 2 - 20), y0 = top.bottom + 34;
  const word = (v: boolean) => (v ? L.yes : L.no), out: string[] = [];
  const put = (x: number, y: number, v: boolean, a: { fill: string; o: number; strong?: boolean; hit?: string }) => {
    out.push(el("rect", { x: x + 1.5, y: y + 1.5, width: w - 3, height: h - 3, rx: 4, fill: a.fill, opacity: a.o, ...(a.hit ? { "data-fig-hit": a.hit } : {}) }));
    out.push(text(x + w / 2, y + h * 0.66, word(v), { "text-anchor": "middle", "font-size": TYPE.label, fill: C.ink, class: a.strong ? "fig-t-strong" : "", "pointer-events": "none" }));
  };
  for (let i = 0; i < N; i++) {
    out.push(text(x0 + w * (i + 0.5), y0 - 8, String(i + 1), { "text-anchor": "middle", "font-size": TYPE.body, fill: i === row ? R.mark : C.ink2, class: i === row ? "fig-t-strong" : "" }));
    out.push(text(x0 - 12, y0 + h * (i + 0.66), String(i + 1), { "text-anchor": "end", "font-size": TYPE.body, fill: i === row ? R.mark : C.ink2, class: i === row ? "fig-t-strong" : "" }));
    for (let j = 0; j < N; j++) put(x0 + w * j, y0 + h * i, cell(bits, i, j), { fill: i === j ? R.old : C.ink3, o: i === j ? 0.32 : 0.1, strong: i === j, hit: `c-${i}-${j}` });
  }
  const y1 = y0 + h * N + 14;
  swapped(bits).forEach((v, j) => put(x0 + w * j, y1, v, { fill: R.next, o: 0.3, strong: true }));
  out.push(text(x0 - 12, y1 + h * 0.66, L.made, { "text-anchor": "end", "font-size": TYPE.body, fill: C.ink, class: "fig-t-strong" }));
  // The place where the chosen row and the new one differ.
  for (const y of [y0 + h * row, y1]) out.push(el("rect", { x: x0 + w * row, y, width: w, height: h, rx: 5, fill: "none", stroke: R.mark, "stroke-width": 2.2, "pointer-events": "none" }));
  return svg(W, y1 + h + 8, sentence(st.p, lang), top.svg, ...out);
}

export default defineFigure({
  name: "diagonal",
  title: { en: "A row the table cannot have", zh: "表里不会有的一行" },
  labels,
  params: {
    row: { kind: "range", label: { en: "Compare with row", zh: "和第几行比较" }, min: 0, max: N - 1, default: 1, step: 1, control: false },
    bits: { kind: "data", label: { en: "Table", zh: "表的内容" }, default: START, validate: (v) => (/^[01]{36}$/.test(v) ? undefined : "36 cells, each 0 or 1") },
  },
  render: (st, lang) => render(st as State<P>, lang),
  describe: (st, lang) => sentence((st as State<P>).p, lang),
  pointer: (p, e) => {
    const m = /^c-(\d)-(\d)$/.exec(e.target ?? "");
    if (!m || e.phase !== "click") return null;
    const k = Number(m[1]) * N + Number(m[2]), b = String(p.bits);
    return { ...p, row: Number(m[1]), bits: b.slice(0, k) + (b[k] === "1" ? "0" : "1") + b.slice(k + 1) };
  },
  actions: [{ label: { en: "Compare with the next row", zh: "和下一行比较" }, run: (p) => ({ ...p, row: (Number(p.row) + 1) % N }) }],
  hint: { en: "Click a cell to change it.", zh: "点击一格，改变它的内容。" },
});
