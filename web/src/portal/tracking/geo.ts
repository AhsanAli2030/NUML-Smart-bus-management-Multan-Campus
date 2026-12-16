export interface Point {
  lat: number;
  lng: number;
}

export interface Stop {
  id: string;
  name: string;
  order: number;
  landmark?: string;
  minutes?: number;
  at?: Point;
}

export const MULTAN: Point = { lat: 30.1984, lng: 71.4687 };

const RAD = Math.PI / 180;

export function metres(a: Point, b: Point): number {
  const dLat = (b.lat - a.lat) * RAD;
  const dLng = (b.lng - a.lng) * RAD;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * RAD) * Math.cos(b.lat * RAD) * Math.sin(dLng / 2) ** 2;
  return 12_742_000 * Math.asin(Math.min(1, Math.sqrt(h)));
}

export function asPoint(v: unknown): Point | undefined {
  const p = v as { lat?: unknown; lng?: unknown } | null | undefined;
  const lat = Number(p?.lat);
  const lng = Number(p?.lng);
  if (p?.lat == null || p?.lng == null || !Number.isFinite(lat) || !Number.isFinite(lng) || Math.abs(lat) > 85) return undefined;
  return { lat, lng };
}

export interface Progress {
  next: Stop;
  previous?: Stop;
  metresToNext: number;
  minutesToNext?: number;
  arrived: boolean;
}

const OFF_ROUTE = 1500;
const AT_STOP = 120;

export function progressAlong(at: Point | undefined, stops: Stop[], speed: number | undefined): Progress | undefined {
  const placed = stops.filter((s): s is Stop & { at: Point } => !!s.at);
  if (!at || placed.length < 2) return undefined;
  const k = Math.cos(at.lat * RAD);
  let best: { i: number; d: number } | undefined;
  for (let i = 0; i < placed.length - 1; i++) {
    const ax = (placed[i].at.lng - at.lng) * k;
    const ay = placed[i].at.lat - at.lat;
    const bx = (placed[i + 1].at.lng - at.lng) * k;
    const by = placed[i + 1].at.lat - at.lat;
    const len = (bx - ax) ** 2 + (by - ay) ** 2;
    const t = len ? Math.max(0, Math.min(1, -(ax * (bx - ax) + ay * (by - ay)) / len)) : 0;
    const near = { lat: at.lat + ay + t * (by - ay), lng: at.lng + (ax + t * (bx - ax)) / k };
    const d = metres(at, near);
    if (!best || d < best.d) best = { i, d };
  }
  if (!best || best.d > OFF_ROUTE) return undefined;
  const next = placed[best.i + 1];
  const away = metres(at, next.at);
  const kmh = speed ?? 0;
  return {
    next,
    previous: placed[best.i],
    metresToNext: away,
    minutesToNext: kmh >= 5 ? Math.max(1, Math.round((away / 1000 / kmh) * 60)) : undefined,
    arrived: away <= AT_STOP,
  };
}

export const distanceText = (m: number) => (m < 950 ? `${Math.max(10, Math.round(m / 10) * 10)} m` : `${(m / 1000).toFixed(1)} km`);

export function reach(
  at: Point | undefined,
  stops: Stop[],
  progress: Progress | undefined,
  stopId: string | undefined,
  speed: number | undefined,
): { passed: boolean; metres?: number; minutes?: number } | undefined {
  if (!at || !progress || !stopId) return undefined;
  const placed = stops.filter((s): s is Stop & { at: Point } => !!s.at);
  const to = placed.findIndex((s) => s.id === stopId);
  const from = placed.findIndex((s) => s.id === progress.next.id);
  if (to < 0 || from < 0) return undefined;
  if (to < from) return { passed: true };
  let far = progress.metresToNext;
  for (let i = from; i < to; i++) far += metres(placed[i].at, placed[i + 1].at);
  const kmh = speed ?? 0;
  return { passed: false, metres: far, minutes: kmh >= 5 ? Math.max(1, Math.round((far / 1000 / kmh) * 60)) : undefined };
}
