// What the telescope can show of Venus under three systems (chapter 5): the plan on the
// left, the disc as seen from the Earth on the right, and below it the discs of one round.

import { defineFigure, type Lang, type State } from "bookkit/figures/types.ts";
import { el, g, svg, text } from "bookkit/figures/lib/svg.ts";
import { C, TYPE } from "bookkit/figures/lib/theme.ts";
import { say } from "./lib/say.ts";
import { R } from "./lib/roles.ts";
import { DEFERENT, EPICYCLE, VENUS, distance, lit, place, type Pt, type System } from "../sim/venus.ts";

const labels = {
  zh: {
    ptolemy: "托勒密：金星绕着地球和太阳之间的一点转。它现在亮着 {k}%，在任何位置都不超过一半。",
    tycho: "第谷：太阳绕地球转，金星绕太阳转。它现在亮着 {k}%，转到太阳背后时接近全圆。",
    copernicus: "哥白尼：地球和金星都绕太阳转。它现在亮着 {k}%，和第谷的体系看到的完全一样。",
    earth: "地球", sun: "太阳", venus: "金星", seen: "从地球看到的金星", round: "转一圈依次看到",
  },
  en: {
    ptolemy: "Ptolemy: Venus circles a point between the Earth and the Sun. Now {k}% of it is lit, and never more than half.",
    tycho: "Tycho: the Sun circles the Earth, and Venus circles the Sun. Now {k}% of it is lit; behind the Sun it is nearly full.",
    copernicus: "Copernicus: the Earth and Venus circle the Sun. Now {k}% of it is lit, exactly as in Tycho's system.",
    earth: "Earth", sun: "Sun", venus: "Venus", seen: "Venus seen from the Earth", round: "over one round, in order",
  },
};
type P = { system: string; at: number };
const sentence = (p: P, lang: Lang) => labels[lang][p.system as System].replace("{k}", String(Math.round(lit(place(p.system as System, (p.at * Math.PI) / 180)) * 100)));

// The disc, lit from the side the Sun is on: with north up, a planet drawn above the line
// to the Sun stands to its left in the sky, and is lit from the right. k is the lit part, r the radius drawn. The
// two colours are the planet's own, the same on a light and a dark page.
const BRIGHT = "#f4e2a6", SHADE = "#4a4a4a";
function disc(cx: number, cy: number, r: number, k: number, side: number): string {
  const e = Math.abs(2 * k - 1) * r, big = k > 0.5;
  // The bright limb on the right, then back along the terminator, mirrored for the left.
  const d = `M0,${-r}A${r},${r} 0 0 1 0,${r}A${Math.max(0.01, e)},${r} 0 0 ${big ? 1 : 0} 0,${-r}Z`;
  return g({ transform: `translate(${cx.toFixed(1)} ${cy.toFixed(1)}) scale(${side < 0 ? -1 : 1} 1)` },
    el("circle", { cx: 0, cy: 0, r, fill: SHADE, stroke: C.ink3, "stroke-width": 0.8 }),
    `<path d="${d}" style="fill:${BRIGHT}"/>`);
}

function render(st: State<P>, lang: Lang): string {
  const W = st.w, L = labels[lang], sys = st.p.system as System, narrow = W < 480;
  const top = say([sentence(st.p, lang)], W);
  const planW = narrow ? W - 8 : 330, planH = narrow ? 210 : 270, y0 = top.bottom + 12;
  // One unit (the Earth to the Sun) in pixels, and where the Earth stands.
  const reach = 1 + VENUS + 0.08, unit = Math.min((planW - 60) / reach, (planH - 30) / (2 * VENUS + 0.1));
  const ex = narrow ? 34 : 30, ey = y0 + planH / 2;
  const px = (p: Pt) => ex + p.x * unit, py = (p: Pt) => ey - p.y * unit;
  const v = place(sys, (st.p.at * Math.PI) / 180);
  const out: string[] = [top.svg];
  const ring = (x: number, y: number, r: number, dash?: string) => out.push(el("circle", { cx: x, cy: y, r, fill: "none", stroke: C.ink3, "stroke-width": 1, "stroke-dasharray": dash }));
  if (sys === "ptolemy") {
    ring(ex + DEFERENT * unit, ey, DEFERENT * EPICYCLE * unit);
    out.push(el("line", { x1: ex, x2: ex + unit, y1: ey, y2: ey, stroke: C.grid, "stroke-width": 1 }));
    out.push(el("circle", { cx: ex + DEFERENT * unit, cy: ey, r: 1.8, fill: C.ink3 }));
  } else ring(ex + unit, ey, VENUS * unit);
  // What moves round what: an arc of the Sun's circle, or of the Earth's.
  const arc = 0.5, X = sys === "copernicus" ? ex + unit : ex, dir = sys === "copernicus" ? -1 : 1;
  out.push(el("path", { d: `M${(X + dir * unit * Math.cos(arc)).toFixed(1)},${(ey - unit * Math.sin(arc)).toFixed(1)}A${unit},${unit} 0 0 ${dir > 0 ? 1 : 0} ${(X + dir * unit * Math.cos(arc)).toFixed(1)},${(ey + unit * Math.sin(arc)).toFixed(1)}`, fill: "none", stroke: C.ink3, "stroke-width": 1, "stroke-dasharray": "4 3" }));
  out.push(el("line", { x1: ex, y1: ey, x2: px(v), y2: py(v), stroke: R.mark, "stroke-width": 1.2, "stroke-dasharray": "3 3" }));
  out.push(el("circle", { cx: ex, cy: ey, r: 5, fill: R.other }), el("circle", { cx: ex + unit, cy: ey, r: 9, fill: C.c4 }), el("circle", { cx: px(v), cy: py(v), r: 5, fill: C.ink, stroke: C.paper, "stroke-width": 1.5 }));
  out.push(text(ex, ey + 21, L.earth, { "text-anchor": "middle", "font-size": TYPE.body, class: "fig-t-halo" }), text(ex + unit, ey + 25, L.sun, { "text-anchor": "middle", "font-size": TYPE.body, class: "fig-t-halo" }));
  const vy = py(v) + (v.y >= 0 ? -10 : 19);
  out.push(text(Math.min(Math.max(px(v), 26), planW - 14), vy, L.venus, { "text-anchor": "middle", "font-size": TYPE.body, fill: C.ink, class: "fig-t-strong fig-t-halo" }));
  // The disc now, its size as the distance makes it.
  const bx = narrow ? W / 4 : planW + (W - planW) / 2, by = narrow ? y0 + planH + 74 : y0 + 100;
  const size = (p: Pt, full: number) => full * Math.min(1, (1 - VENUS) / distance(p)) ** 0.62;
  out.push(text(bx, narrow ? y0 + planH + 14 : y0 + 14, L.seen, { "text-anchor": "middle", "font-size": TYPE.body, fill: C.ink2 }));
  out.push(disc(bx, by, size(v, narrow ? 46 : 62), lit(v), v.y >= 0 ? 1 : -1));
  // One round, from the far side to the near side.
  const strip = [0, 45, 90, 125, 150, 165], sx0 = narrow ? W / 2 : planW + 24, sw = (W - 8 - sx0) / strip.length, sy = narrow ? by : y0 + 226;
  if (!narrow) {
    out.push(text(bx, sy - 38, L.round, { "text-anchor": "middle", "font-size": TYPE.body, fill: C.ink2 }));
    strip.forEach((a, i) => { const p = place(sys, (a * Math.PI) / 180 + 1e-6); out.push(disc(sx0 + sw * (i + 0.5), sy, size(p, 22), lit(p), 1)); });
  } else {
    out.push(text(W * 0.75, y0 + planH + 14, L.round, { "text-anchor": "middle", "font-size": TYPE.body, fill: C.ink2 }));
    strip.forEach((a, i) => { const p = place(sys, (a * Math.PI) / 180 + 1e-6); out.push(disc(W * 0.75 + ((i % 3) - 1) * 46, by - 26 + Math.floor(i / 3) * 50, size(p, 21), lit(p), 1)); });
  }
  return svg(W, narrow ? y0 + planH + 130 : y0 + planH + 6, sentence(st.p, lang), ...out);
}

export default defineFigure({
  name: "venus",
  title: { en: "The phases of Venus in three systems", zh: "三种体系里的金星圆缺" },
  labels,
  params: {
    system: { kind: "choice", label: { en: "System", zh: "体系" }, options: [{ value: "ptolemy", label: { en: "Ptolemy", zh: "托勒密" } }, { value: "tycho", label: { en: "Tycho", zh: "第谷" } }, { value: "copernicus", label: { en: "Copernicus", zh: "哥白尼" } }], default: "ptolemy" },
    at: { kind: "range", label: { en: "Where Venus is", zh: "金星走到哪里" }, min: 0, max: 355, default: 60, step: 5, unit: { en: "°", zh: "°" } },
  },
  render: (st, lang) => render(st as State<P>, lang),
  describe: (st, lang) => sentence((st as State<P>).p, lang),
});
