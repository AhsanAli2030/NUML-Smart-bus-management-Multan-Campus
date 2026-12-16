import { Kit, paint } from "./kit";
import { signal } from "./signal-hook";
import { append, collection, flatten, frame, labelLeft, layout, remove, type Frame, type Mark, type Text } from "./node";

export type Size = "xs" | "s" | "m" | "l";
export const SIZES: Record<Size, { w: number; pad: number; ph: number }> = {
  xs: { w: 279, pad: 0, ph: 150 },
  s: { w: 328, pad: 0, ph: 150 },
  m: { w: 440, pad: 0, ph: 176 },
  l: { w: 760, pad: 0, ph: 260 },
};

export type TipRow = { label: string; value: string; swatch: string };
export type TooltipSpec =
  | { kind: "value"; text: string }
  | { kind: "series"; caps: string; rows: TipRow[]; total?: { label: string; value: string } }
  | { kind: "compare"; caps: string; value: string; delta: { text: string; tone: "success" | "warning" | "danger" | "info" | "neutral" }; comparison: string }
  | { kind: "range"; caps: string; rows: TipRow[] }
  | { kind: "cell"; caps: string; value: string; unit?: string; swatch: string; share: string };

export type ChartDef = {
  no: number;
  slug: string;
  legend: [string, string][] | null;
  flatXs?: boolean;
  flat?: Size[];
  ai?: boolean;
  plot: (K: Kit, p: Frame, w: number, data?: unknown) => Frame;
  tip?: (data: unknown, group: number) => TooltipSpec | null;
  update?: (data: unknown, step: number) => unknown;
  tick?: (data: unknown, step: number) => unknown;
  describe: { title: string; summary: string; table: { head: string[]; rows: (string | number)[][] } };
};

export type Variant = { size: Size; legend: boolean; w: number; h: number; marks: Mark[] };

const xLabels = (pl: Frame) => pl.children.filter((t): t is Text => t.kind === "text" && t.name.startsWith("x · ") && t.sizing === "auto");

export function fitAxis(pl: Frame, pw: number, xs: boolean): void {
  const ts = xLabels(pl);
  for (const t of ts) { const tw = Math.ceil(t.w); if (t.x < 0) t.x = 0; if (t.x + tw > pw) t.x = pw - tw; }
  const rows = new Map<number, Text[]>();
  for (const t of ts) rows.set(t.y, [...(rows.get(t.y) ?? []), t]);
  if (xs)
    for (const [k, r0] of rows) {
      r0.sort((a, b) => a.x - b.x);
      if (r0.length > 6) {
        r0.forEach((t, i) => { if (i % 2 === 1 && i !== r0.length - 1) remove(t); });
        if (r0.length % 2 === 0) remove(r0[r0.length - 2]);
        rows.set(k, r0.filter((t) => !t.removed));
      }
    }
  for (const r0 of rows.values()) {
    const r = [...r0].sort((a, b) => a.x - b.x);
    if (r.length < 3) continue;
    const kept = [r[0]];
    for (let i = 1; i < r.length; i++) {
      const t = r[i], prev = kept[kept.length - 1];
      const hit = t.x < prev.x + Math.ceil(prev.w) + 8;
      if (!hit) { kept.push(t); continue; }
      if (i === r.length - 1 && kept.length > 1) { remove(prev); kept.pop(); kept.push(t); } else remove(t);
    }
  }
}

const SATURATED = /^data\/(primary|cat-\d+|seq-[456])$|^status\/(success|warning|danger|info)$|^accent\/default$|^toggle\/(on|on-deep)$|^button\/primary-top$/;
const TINT = /^data\/seq-[123]$/;
const SOFT = /^data\/(primary-soft|idle|track)$/;
export function onData(marks: Mark[]): void {
  const hollow = (m: Mark) => m.kind === "ellipse" && !!m.arc && (m.arc.inner > 0 || Math.abs(m.arc.end - m.arc.start) < 6.28);
  const solid = (m: Mark) => ("fill" in m && m.fill && "tok" in m.fill ? m.fill : null);
  marks.forEach((t, i) => {
    const isText = t.kind === "text", isShape = t.kind === "vector" || t.kind === "rect" || t.kind === "ellipse";
    if (!isText && !isShape) return;
    const useStroke = !isText && "stroke" in t && !!t.stroke;
    const p = useStroke ? (t as { stroke?: { tok: string } }).stroke : solid(t);
    if (!p || !/^text\//.test(p.tok) || p.tok === "text/inverse" || (!isText && p.tok === "text/on-data")) return;
    const cx = t.ax + t.w / 2, cy = t.ay + t.h / 2;
    let top: { m: Mark; tok: string; op: number } | null = null;
    for (let j = 0; j < i; j++) {
      const m = marks[j];
      if (m.kind === "text" || hollow(m)) continue;
      if (m.kind === "frame" && !m.fill) continue;
      const f = "fill" in m ? m.fill : undefined;
      if (!f) continue;
      if (cx > m.ax && cx < m.ax + m.w && cy > m.ay && cy < m.ay + m.h)
        top = "tok" in f ? { m, tok: f.tok, op: (f.opacity ?? 1) * (m.opacity ?? 1) } : { m, tok: "", op: 0 };
    }
    if (!top) return;
    if (isText && top.op >= 0.1 && (SATURATED.test(top.tok) || TINT.test(top.tok) || SOFT.test(top.tok))) { p.tok = `on/${top.tok}@${top.op}`; return; }
    if (top.op < 0.6) return;
    if (!isText && top.m.w * top.m.h < 2 * t.w * t.h) return;
    if (isText && TINT.test(top.tok) && p.tok !== "text/strong" && p.tok !== "text/on-tint") { p.tok = `on/${top.tok}@${top.op}`; return; }
    if (SATURATED.test(top.tok)) p.tok = `on/${top.tok}@${top.op}`;
  });
}

export function pullInside(pl: Frame, pw: number, ph: number): void {
  for (const t of pl.children) {
    if (t.removed) continue;
    const loose = (t.kind === "text" && t.sizing === "auto") || (t.kind === "frame" && t.layout && t.sizeW === "hug" && t.sizeH === "hug");
    if (!loose) continue;
    const tw = Math.ceil(t.w), th = Math.ceil(t.h);
    if (t.x < 0) t.x = 0; if (t.x + tw > pw) t.x = pw - tw; if (t.y + th > ph) t.y = ph - th; if (t.y < 0) t.y = 0;
  }
}

export type Collection = "hearth" | "signal";

export function buildVariant(def: ChartDef, size: Size, legendOn: boolean, data?: unknown, col: Collection = "hearth"): Variant {
  return buildTree(def, size, legendOn, data, col).variant;
}

export function buildTree(def: ChartDef, size: Size, legendOn: boolean, data?: unknown, col: Collection = "hearth"): { card: Frame; variant: Variant } {
  const S = col === "signal";
  const G = S ? signal() : null;
  collection.signal = S;
  try {
    const { w: cw, pad, ph } = SIZES[size];
    const K = new Kit();
    const card = frame(null, `size=${size.toUpperCase()}, legend=${legendOn ? "on" : "off"}`, {
      layout: { mode: "V", gap: 16, pad: [pad, pad, pad, pad], main: "MIN", cross: "MIN" },
      w: cw, sizeW: "fixed", sizeH: "hug", fill: paint("field"), radius: 16, stroke: paint("ring"), sw: 0.5, align: "inside", strokesInLayout: false,
    });
    if (G) G.styleCard(card);
    const pw = cw - 2 * pad;
    const flat = !S && (def.flat ?? (def.flatXs ? ["xs"] : [])).includes(size) && !legendOn;
    K.PH = ph + (!legendOn && !flat ? 30 : 0); K.TOP = 7; K.BASE = K.PH - 22; K.BG = "field";
    K.SIZE = size.toUpperCase() as Kit["SIZE"];
    K.LEGEND = def.legend ?? [];
    K.LEGEND_ON = legendOn;
    let L: Frame | null = null;
    if (legendOn && def.legend) {
      L = G ? G.legend(card, def.legend) : K.legend(card, def.legend);
      L.layout = { ...L.layout!, wrap: true, wrapGap: 8 }; L.sizeW = "fixed"; L.w = pw;
      layout(L);
      const extra = Math.max(0, Math.ceil(L.h) - 14);
      K.PH -= extra; K.BASE = K.PH - 22;
    }
    const pl = def.plot(K, card, pw, data);
    if (L) append(card, L);
    fitAxis(pl, pw, size === "xs" && !def.ai && !S);
    pullInside(pl, pw, K.PH);
    if (!S) labelLeft(card);
    if (flat) { card.sizeH = "fixed"; card.h = SIZES[size].pad * 2 + ph + 30; card.layout = { ...card.layout!, main: "CENTER" }; }
    layout(card);
    if (S) {
      G!.post(pl, pw, K.PH);
      G!.mapPaints(card);
      G!.settle(card);
      layout(card);
      if (Math.abs(card.h - G!.SIGNAL_H[size]) > 0.5) { card.sizeH = "fixed"; card.h = G!.SIGNAL_H[size]; }
    }
    const marks = flatten(card);
    if (!def.ai && !S) onData(marks);
    return { card, variant: { size, legend: legendOn, w: card.w, h: card.h, marks } };
  } finally {
    collection.signal = false;
  }
}

export type Box = { w: number; pad: number; ph: number; h?: number; round?: boolean; legend?: [string, string][]; wrap?: boolean };

export function buildBox(def: ChartDef, box: Box, data?: unknown, col: Collection = "hearth"): Variant {
  const S = col === "signal";
  const G = S ? signal() : null;
  collection.signal = S;
  try {
    const K = new Kit();
    const card = frame(null, "card", {
      layout: { mode: "V", gap: 16, pad: [box.pad, box.pad, box.pad, box.pad], main: "MIN", cross: "MIN" },
      w: box.w, sizeW: "fixed", sizeH: box.h ? "fixed" : "hug", h: box.h ?? 0, fill: paint("field"), radius: 16, stroke: paint("ring"), sw: 0.5, align: "inside", strokesInLayout: false,
    });
    if (G) G.styleCard(card);
    K.PH = box.ph; K.TOP = 7; K.BASE = K.PH - 22; K.BG = "field";
    K.SIZE = "M";
    K.LEGEND = box.legend ?? [];
    K.LEGEND_ON = !!box.legend;
    const pw = box.w - 2 * box.pad;
    const pl = def.plot(K, card, pw, data);
    if (box.legend) {
      const L = G ? G.legend(card, box.legend) : K.legend(card, box.legend);
      if (box.wrap || S) { L.layout = { ...L.layout!, wrap: true, wrapGap: 8 }; L.sizeW = "fixed"; L.w = pw; }
      if (S) append(card, L);
    }
    if (box.round) {
      const roundIn = (f: Frame) => {
        for (const n of f.children) {
          if (!f.layout && n.kind !== "vector") { n.x = Math.round(n.x); n.y = Math.round(n.y); }
          if (n.kind === "frame") roundIn(n);
        }
      };
      roundIn(pl);
    }
    layout(card);
    if (S) {
      G!.post(pl, pw, K.PH);
      G!.mapPaints(card);
      G!.settle(card);
      layout(card);
    }
    const marks = flatten(card);
    if (!def.ai && !S) onData(marks);
    return { size: "m", legend: !!box.legend, w: card.w, h: card.h, marks };
  } finally {
    collection.signal = false;
  }
}

export function variants(def: ChartDef, col: Collection = "hearth"): Variant[] {
  const out: Variant[] = [];
  for (const s of ["xs", "s", "m", "l"] as Size[]) for (const lg of def.legend ? [true, false] : [false]) out.push(buildVariant(def, s, lg, undefined, col));
  return out;
}
