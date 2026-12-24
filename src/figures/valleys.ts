// Two structures as two valleys (chapter 6): the difference in height decides where a group
// is found in the long run, the pass decides how long it takes to leave.

import { defineFigure, type Lang, type State } from "bookkit/figures/types.ts";
import { el, svg, text } from "bookkit/figures/lib/svg.ts";
import { C, TYPE } from "bookkit/figures/lib/theme.ts";
import { curve, frame, frameAxes } from "bookkit/figures/lib/plot.ts";
import { grid } from "bookkit/figures/lib/scale.ts";
import { say } from "./lib/say.ts";
import { R } from "./lib/roles.ts";
import { longRun } from "../sim/longrun.ts";

const labels = {
  zh: {
    line: "长期来看，{a} 的时间停在甲，{b} 的时间停在乙。离开甲平均要等 {x} 步，离开乙平均要等 {y} 步。",
    even: "两处一样高，长期来看各占一半时间。离开任何一处，平均都要等 {x} 步。",
    a: "甲", b: "乙", pass: "山口", y: "高度（代价）", share: "停留的时间",
  },
  en: {
    line: "In the long run {a} of the time is spent in A and {b} in B. Leaving A takes {x} steps on average, leaving B {y}.",
    even: "At equal height each has half of the time in the long run. Leaving either takes {x} steps on average.",
    a: "A", b: "B", pass: "pass", y: "height (cost)", share: "time spent",
  },
};
type P = { high: number; pass: number };
const share = (v: number) => { const x = v * 100; return `${x > 99 && x < 100 || x < 1 ? x.toFixed(1) : Math.round(x)}%`; };
const steps = (v: number) => Math.round(v).toLocaleString("en-US");
const sentence = (p: P, lang: Lang) => {
  const L = labels[lang], r = longRun(p.high, p.pass);
  return (p.high === 0 ? L.even : L.line).replace("{a}", share(r.low)).replace("{b}", share(1 - r.low)).replace("{x}", steps(r.leaveLow)).replace("{y}", steps(r.leaveHigh));
};
// The ground: down from the left into A at 0.24, over the pass at 0.5, into B at 0.76, up again.
function ground(x: number, p: P): number {
  const pts: Array<[number, number]> = [[0, p.pass + 0.8], [0.24, 0], [0.5, p.pass], [0.76, p.high], [1, p.pass + 0.8]];
  const i = Math.max(1, pts.findIndex((q) => q[0] >= x)), [x0, y0] = pts[i - 1], [x1, y1] = pts[i];
  return y0 + ((y1 - y0) * (1 - Math.cos((Math.PI * (x - x0)) / (x1 - x0)))) / 2;
}

function render(st: State<P>, lang: Lang): string {
  const W = st.w, L = labels[lang], r = longRun(st.p.high, st.p.pass), top = say([sentence(st.p, lang)], W);
  const f = frame({ w: W, top: top.bottom + 16, height: W < 480 ? 210 : 240, yDomain: [-0.6, 7], xDomain: [0, 1], yTitle: L.y, yFormat: (v) => (v < 0 ? "" : String(v)) });
  const xs = grid(0, 1, 161), ys = xs.map((x) => ground(x, st.p));
  const area = `M${xs.map((x, i) => `${f.x(x).toFixed(1)},${f.y(Math.min(7, ys[i])).toFixed(1)}`).join("L")}L${f.right},${f.y(-0.6)}L${f.left},${f.y(-0.6)}Z`;
  const ball = (x: number, h: number, s: number, name: string) => {
    const rad = 5 + 15 * Math.sqrt(s);
    return el("circle", { cx: f.x(x), cy: f.y(h) - rad, r: rad, fill: R.mark, opacity: 0.85 })
      + text(f.x(x), f.y(h) + 17, `${name} ${share(s)}`, { "text-anchor": "middle", "font-size": TYPE.label, fill: C.ink, class: "fig-t-strong" });
  };
  return svg(W, f.bottom + 12, sentence(st.p, lang), top.svg,
    el("path", { d: area, fill: R.next, opacity: 0.12 }),
    frameAxes(f, { yTitle: L.y, xTicks: false, yFormat: (v) => (v < 0 ? "" : String(v)) }),
    curve(f, xs, ys.map((v) => Math.min(7, v)), { stroke: R.next, "stroke-width": 2.2 }),
    ball(0.24, 0, r.low, L.a), ball(0.76, st.p.high, 1 - r.low, L.b),
    text(f.x(0.5), f.y(st.p.pass) - 9, L.pass, { "text-anchor": "middle", "font-size": TYPE.label, fill: C.ink2, class: "fig-t-halo" }));
}

export default defineFigure({
  name: "valleys",
  title: { en: "Where a group ends up, and how long it takes to leave", zh: "长期停在哪里，离开要等多久" },
  labels,
  params: {
    pass: { kind: "range", label: { en: "Height of the pass", zh: "山口的高度" }, min: 2, max: 6, default: 2, step: 1 },
    high: { kind: "range", label: { en: "Height of B above A", zh: "乙比甲高多少" }, min: 0, max: 2, default: 1, step: 0.5 },
  },
  render: (st, lang) => render(st as State<P>, lang),
  describe: (st, lang) => sentence((st as State<P>).p, lang),
});
