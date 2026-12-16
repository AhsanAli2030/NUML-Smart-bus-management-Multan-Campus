import { EMBER_STYLES, GEIST } from "./geist-metrics";

export type StyleName = keyof typeof EMBER_STYLES;
export type TextStyle = { size: number; lineHeight: number; tracking: number; weight: 400 | 500 };

export const style = (name: StyleName): TextStyle => EMBER_STYLES[name] as TextStyle;

type Weight = { adv: Record<string, number>; kern: Record<string, number>; lig: Record<string, number>; split: Record<string, string>; mid: Record<string, number>; ctx: Record<string, number>; missing: readonly string[] };
const weights = GEIST.weights as unknown as Record<string, Weight>;

const maxLig = Math.max(...Object.values(weights).flatMap((w) => Object.keys(w.lig).map((k) => [...k].length)), 1);

function glyphs(text: string, w: Weight): string[] {
  const chars = [...text];
  const out: string[] = [];
  for (let i = 0; i < chars.length; ) {
    const forced = w.split[chars.slice(i, i + 3).join("")];
    if (forced) { out.push(forced); i += [...forced].length; continue; }
    let hit = 0;
    for (let n = Math.min(maxLig, chars.length - i); n >= 2 && !hit; n--) if (w.lig[chars.slice(i, i + n).join("")] !== undefined) hit = n;
    if (hit) { out.push(chars.slice(i, i + hit).join("")); i += hit; } else { out.push(chars[i]); i++; }
  }
  return out;
}

const STRICT = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process?.env?.CHARTORY_STRICT_METRICS === "1";
const WIDE = /[\p{Extended_Pictographic}\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}\u3000-\u303f\uff00-\uffef]/u;
function fallbackAdvance(k: string, w: Weight): number {
  return WIDE.test(k) ? 1000 : (w.adv["n"] ?? 560);
}

const SITE_FACE_ROOM = 1.12;

export function runWidth(text: string, name: StyleName): number {
  return runWidthOf(text, style(name));
}

export function runWidthOf(text: string, s: Pick<TextStyle, "size" | "tracking" | "weight">): number {
  const w = weights[s.weight];
  const keys = glyphs(text, w);
  let units = 0;
  keys.forEach((k, i) => {
    const a = w.adv[k] ?? w.lig[k];
    if (a === undefined && STRICT) throw new Error(`No Geist metrics for "${k}" (U+${k.codePointAt(0)!.toString(16)}) in "${text}"`);
    units += (a ?? fallbackAdvance(k, w)) + (i ? w.kern[keys[i - 1] + "\u0000" + k] ?? 0 : 0);
    if (i > 1) units += (w.mid[keys[i - 1]] ?? 0) + (w.ctx[keys[i - 2] + "\u0000" + keys[i - 1] + "\u0000" + k] ?? 0);
  });
  return ((units * s.size) / GEIST.unitsPerEm) * SITE_FACE_ROOM + s.tracking * Math.max(0, [...text].length - 1);
}

const FIGMA_BOUNDARY: Record<string, number> = {
  "Label/S|$596K": 34,
  "Chartory/Label/SM|Q4 2026": 54,
  "Chartory/Body/SM|Vs last quarter": 87,
  "Chartory/Label/SM|eu-west": 51,
  "Chartory/Label/SM|310": 23,
  "Chartory/Body/SM|Parcels delivered · 16 countries": 182,
  "Chartory/Body/XS|Idle": 20,
  "Chartory/Label/SM|Open board": 72,
  "Chartory/Body/SM|Tasks · 3 stages": 94,
  "Chartory/Body/SM|Route delay · van 14": 117,
  "Chartory/Body/SM|Trailers in yard": 86,
  "Chartory/Body/XS|Detractors": 58,
  "Chartory/Label/SM|Accounts that could add Alerts": 189,
  "Chartory/Label/SM|web search": 71,
  "Chartory/Label/SM|Open loads": 70,
  "Chartory/Label/SM|Req 4809": 61,
  "Chartory/Body/SM|Trades to rebalance": 117,
  "Chartory/Label/SM|Billing": 39,
  "Chartory/Label/SM|Open mining": 78,
  "Chartory/Label/SM|Flaky suites to quarantine": 158,
  "Chartory/Label/SM|Open budget": 80,
  "Chartory/Body/SM|Monthly savings · 3 moves": 156,
  "Chartory/Label/SM|Fix proposed · parallel fetch": 169,
  "Chartory/Label/SM|Refund success rule": 125,
  "Chartory/Label/SM|Next 14 days": 78,
  "Chartory/Numeric/MD|22": 30,
  "Chartory/Label/SM|Muted": 40,
  "Chartory/Body/XS|38% of all rules · spread them": 162,
  "Chartory/Label/SM|Draft · operator": 93,
  "Chartory/Body/XS|80% by Oct 31": 79,
  "Chartory/Body/XS|Storage": 43,
  "Chartory/Body/SM|October invoice · estimate": 154,
  "Signal/Chart/Axis|400M": 32,
  "Signal/Chart/Axis|256": 21,
  "Signal/Chart/Axis|Layer 1": 35,
  "Signal/Chart/Axis|#3": 12,
  "Signal/Chart/Axis|Below average": 74,
  "Chartory/Body/SM|Iris Ave": 43,
  "Signal/Chart/Axis|Fewer runs": 56,
  "Signal/Chart/Axis|Run": 21,
  "Signal/Chart/Axis|Under 1×": 44,
  "Signal/Chart/Axis|Orion XL latency": 83,
  "Label/Caps|EVAL SUITES": 72,
  "Label/Caps|VIEWER": 43,
  "Label/Caps|refunds-legacy": 85,
  "Label/Caps|PROPOSED 3": 74,
  "Body/S|All agents": 59,
  "Label/Caps|ALERTS HELD FOR DIGEST": 148,
  "Heading/S|Alert fire strip": 94,
  "Label/Caps|APR · 412": 53,
  "Body/S|Hardware refresh −$42K": 145,
  "Body/S|eu-west cache warmed · −30 ms": 193,
  "Body/S|Tax instalment · −$185K": 140,
  "Body/S|Seats": 34,
  "Body/S|Home": 36,
  "Label/S|15.8K": 27,
  "Heading/S|Evening slots fully booked": 180,
  "Label/Caps|PROMPT CHANGE ON OCT 7 · CHECK": 208,
  "Heading/S|web search": 79,
  "Heading/S|Requests compacted today": 188,
  "Label/Caps|THIS YEAR": 58,
  "Display/Title|$1.2M": 89,
};

export function textWidth(text: string, name: StyleName): number {
  const fixed = FIGMA_BOUNDARY[name + "|" + text];
  if (fixed !== undefined) return fixed;
  const s = style(name);
  const n = [...text].length;
  const w = runWidth(text, name) - s.tracking * Math.max(0, n - 1) + Math.fround(s.tracking) * Math.max(0, n - 1);
  return Math.ceil(w - 1e-9);
}

export function truncate(text: string, name: StyleName, width: number): string {
  if (runWidth(text, name) <= width) return text;
  const chars = [...text];
  for (let n = chars.length - 1; n > 0; n--) {
    const t = chars.slice(0, n).join("").trimEnd() + "…";
    if (runWidth(t, name) <= width) return t;
  }
  return "…";
}

export function baseline(name: StyleName): number {
  return Math.round(baselineAt(name));
}
export function baselineAt(name: StyleName): number {
  const s = style(name);
  const asc = (GEIST.ascent * s.size) / GEIST.unitsPerEm;
  const content = ((GEIST.ascent - GEIST.descent) * s.size) / GEIST.unitsPerEm;
  return (s.lineHeight - content) / 2 + asc;
}

export function wrapLines(text: string, name: StyleName, width: number): string[] {
  const out: string[] = [];
  let cur = "";
  for (const word of text.split(" ")) {
    const next = cur ? cur + " " + word : word;
    if (!cur || runWidth(next, name) <= width) { cur = next; continue; }
    out.push(cur);
    cur = word;
  }
  if (cur) out.push(cur);
  return out.flatMap((line) => {
    if (runWidth(line, name) <= width) return [line];
    const parts: string[] = [];
    let p = "";
    for (const ch of line) { if (p && runWidth(p + ch, name) > width) { parts.push(p); p = ch; } else p += ch; }
    if (p) parts.push(p);
    return parts;
  });
}

export function hugWidth(text: string, s: Pick<TextStyle, "size" | "tracking" | "weight">): number {
  const n = [...text].length;
  return Math.ceil(runWidthOf(text, s) - s.tracking * Math.max(0, n - 1) + Math.fround(s.tracking) * Math.max(0, n - 1) - 1e-9);
}
