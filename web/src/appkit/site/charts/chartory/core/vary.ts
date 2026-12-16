function rng(seed: number) {
  let s = seed >>> 0 || 1;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 2 ** 32; };
}

const VALUE_ARRAYS = new Set(["vals", "values", "vol", "volume", "series"]);
const VALUE_KEYS = new Set(["v", "value", "total", "val"]);
const KEEP = new Set(["max", "min", "ticks", "ranks", "k", "size", "steps"]);

export function vary<T>(data: T, seed: number): T {
  const r = rng(seed);
  const walk = (x: unknown, max: number | undefined): unknown => {
    if (Array.isArray(x)) return x.map((v) => walk(v, max));
    if (x && typeof x === "object") {
      const o = x as Record<string, unknown>;
      const m = typeof o.max === "number" ? o.max : max;
      const out: Record<string, unknown> = {};
      for (const [k, v] of Object.entries(o)) {
        if (KEEP.has(k) || typeof v === "function") out[k] = v;
        else if (VALUE_ARRAYS.has(k) && Array.isArray(v) && v.every((n) => typeof n === "number"))
          out[k] = v.map((n: number) => clamp(n * (0.85 + 0.3 * r()), m));
        else if (VALUE_KEYS.has(k) && typeof v === "number") out[k] = clamp(v * (0.85 + 0.3 * r()), m);
        else out[k] = walk(v, m);
      }
      return out;
    }
    return x;
  };
  return walk(data, undefined) as T;
}
const clamp = (v: number, max: number | undefined) => (max != null && v > max ? max : v);

export function tickSeries(vals: number[], seed: number, min: number, max: number): number[] {
  const r = rng(seed);
  const last = vals[vals.length - 1];
  const step = (max - min) * 0.04 * (r() * 2 - 1);
  return [...vals.slice(1), Math.max(min, Math.min(max, last + step))];
}
