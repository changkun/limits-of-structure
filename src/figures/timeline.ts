// Bourbaki's books and category theory, 1935 to 1980 (preface). The dates are from Corry
// 1992, Krömer 2006 and the title pages of the books.

import { defineFigure, type Lang, type State } from "bookkit/figures/types.ts";
import { el, svg, text } from "bookkit/figures/lib/svg.ts";
import { C, TYPE } from "bookkit/figures/lib/theme.ts";
import { wrap } from "./lib/cards.ts";
import { R } from "./lib/roles.ts";

interface Item { y: number; when: string; zh: string; en: string; side: "b" | "c" | "m" }
// b: Bourbaki's books; m: what its meetings recorded; c: category theory
const ITEMS: Item[] = [
  { y: 1939, when: "1939", side: "b", zh: "第一本分册出版，已经提到“结构”", en: "The first booklet appears and already speaks of “structures”" },
  { y: 1942, when: "1942", side: "c", zh: "Eilenberg 与 Mac\u00a0Lane 第一次用到函子", en: "Eilenberg and Mac Lane use functors for the first time" },
  { y: 1945, when: "1945", side: "c", zh: "第一篇系统讲范畴的论文", en: "The first systematic paper on categories" },
  { y: 1951, when: "1951", side: "m", zh: "请 Eilenberg 报告\u200b能否收入函子", en: "Eilenberg is asked whether functors can be included" },
  { y: 1956, when: "1956", side: "c", zh: "Cartan 与 Eilenberg《同调代数》", en: "Cartan and Eilenberg, Homological Algebra" },
  { y: 1956.6, when: "1956", side: "m", zh: "会议认为范畴\u200b“非常重要”，又决定\u200b付印《结构》一章", en: "A meeting calls categories “very important” and sends the chapter on structures to print" },
  { y: 1957, when: "1957", side: "b", zh: "《集合论》第四章\u200b《结构》出版", en: "Theory of Sets, chapter 4, “Structures”" },
  { y: 1957.2, when: "1957", side: "c", zh: "Grothendieck 发表同调代数长文", en: "Grothendieck's long paper on homological algebra" },
  { y: 1958, when: "1958", side: "c", zh: "Kan《伴随函子》", en: "Kan, Adjoint Functors" },
  { y: 1960, when: "1960", side: "m", zh: "Grothendieck 写信离开", en: "Grothendieck leaves by letter" },
  { y: 1961, when: "1961", side: "b", zh: "《交换代数》答应\u200b将来讲范畴", en: "Commutative Algebra promises a part on categories" },
  { y: 1964, when: "1964", side: "m", zh: "写出\u00a070\u00a0页初稿，没有出版", en: "A 70-page draft is written and never published" },
  { y: 1971, when: "1971", side: "c", zh: "Mac Lane 的范畴论教科书", en: "Mac Lane's textbook on categories" },
  { y: 1980, when: "1980", side: "b", zh: "《同调代数》出版，不用范畴", en: "Homological Algebra appears without categories" },
];
const labels = {
  zh: { b: "布尔巴基的书", m: "布尔巴基的会议", c: "范畴论", alt: "1939 年到 1980 年，布尔巴基的书和会议在左，范畴论在右。范畴论从第一篇论文走到教科书，布尔巴基的书始终没有采用它。" },
  en: { b: "Bourbaki's books", m: "Bourbaki's meetings", c: "Category theory", alt: "From 1939 to 1980, Bourbaki's books and meetings on the left, category theory on the right. Category theory goes from its first paper to a textbook; Bourbaki's books never adopt it." },
};

function render(st: State<Record<string, never>>, lang: Lang): string {
  const W = st.w, L = labels[lang], mid = W / 2, gap = W < 480 ? 26 : 34, col = mid - gap - 4, size = TYPE.body, lh = 17;
  const tint = { b: R.old, m: C.ink3, c: R.next };
  const out: string[] = [
    text(mid - gap, 16, L.b, { "text-anchor": "end", "font-size": TYPE.label, fill: C.ink, class: "fig-t-strong" }),
    text(mid + gap, 16, L.c, { "text-anchor": "start", "font-size": TYPE.label, fill: C.ink, class: "fig-t-strong" }),
    text(mid - gap, 34, L.m, { "text-anchor": "end", "font-size": size, fill: C.ink2 }),
  ];
  // Each entry keeps its order in time; the axis runs down the middle, and a column's
  // entry starts below the one before it.
  let left = 52, right = 52, last = 40;
  const marks: string[] = [];
  let end = 0;
  for (const it of ITEMS) {
    const isR = it.side === "c", lines = wrap(it[lang], col, size), h = lines.length * lh + 9;
    const y = Math.max(isR ? right : left, last + 4);
    lines.forEach((s, k) => out.push(text(isR ? mid + gap : mid - gap, y + 12 + k * lh, s, { "text-anchor": isR ? "start" : "end", "font-size": size, fill: it.side === "m" ? C.ink2 : C.ink })));
    marks.push(el("line", { x1: mid + (isR ? 18 : -18) * (W < 480 ? 0.9 : 1), y1: y + 8, x2: mid + (isR ? gap - 5 : -(gap - 5)), y2: y + 8, stroke: tint[it.side], "stroke-width": 2 }),
      text(mid, y + 12, it.when, { "text-anchor": "middle", "font-size": size, fill: C.ink, class: "fig-t-num fig-t-halo" }));
    if (isR) right = y + h; else left = y + h;
    last = y + 15; end = Math.max(end, y + h);
  }
  return svg(W, end + 4, L.alt, el("line", { x1: mid, y1: 24, x2: mid, y2: end, stroke: C.grid, "stroke-width": 1 }), ...out, ...marks);
}

export default defineFigure({
  name: "timeline",
  title: { en: "Bourbaki and category theory, 1939 to 1980", zh: "布尔巴基与范畴论，1939 年到 1980 年" },
  labels,
  params: {},
  render: (st, lang) => render(st as State<Record<string, never>>, lang),
  describe: (_st, lang) => labels[lang].alt,
});
