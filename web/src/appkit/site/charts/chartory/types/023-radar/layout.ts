import type { ChartDef, TooltipSpec } from "../../core/shell";
import { radar } from "../../plots/radar";
import { data } from "./data";

const wave = (i: number, step: number, f = 1.7) => Math.sin(step * 2.3 + i * f + 0.5);
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

const [kite, atlas] = data.series;
const cap = (s: string) => s[0] + s.slice(1).toLowerCase();

const tip = (d: unknown, g: number): TooltipSpec => {
  const o = d as typeof data, s = o.series[g];
  return {
    kind: "range",
    caps: s.name.toUpperCase() + " · EVAL SCORES",
    rows: o.axes.map((a, i) => ({ label: cap(a), value: String(s.vals[i]), swatch: s.tok })),
  };
};

export const def: ChartDef = {
  no: 23,
  slug: "radar",
  legend: [["data/primary", "Atlas 3"], ["data/cat-2", "Kite 2 Pro"]],
  plot: (K, p, w, d) => radar(K, p, w, (d as typeof data | undefined) ?? data),
  tip,
  update: (d, step) => {
    const o = d as typeof data;
    return { ...o, series: o.series.map((s, j) => ({ ...s, vals: s.vals.map((v, i) => clamp(v + Math.round(6 * wave(i + j * 6, step)), 20, 98)) })) };
  },
  describe: {
    title: "Model comparison",
    summary: `Eval scores out of 100 on six axes: Atlas 3 scores ${atlas.vals[0]} on reasoning against ${kite.vals[0]} for Kite 2 Pro; Kite 2 Pro leads on code (${kite.vals[1]}), tool use, speed and cost.`,
    table: { head: ["Axis", "Atlas 3", "Kite 2 Pro"], rows: data.axes.map((a, i) => [cap(a), atlas.vals[i], kite.vals[i]]) },
  },
};
