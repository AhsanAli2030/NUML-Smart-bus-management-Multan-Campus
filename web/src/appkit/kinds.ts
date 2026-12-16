import { imageUrl } from './image';
import { SPEC } from './spec';
import { t } from './text';
import type { FieldSpec } from './types';

const loc = () => SPEC.app.locale;

export function formatDecimal(v: unknown, scale = 2): string {
  if (v === null || v === undefined || v === '') return '—';
  const n = Number(v);
  if (!Number.isFinite(n)) return '—';
  return n.toLocaleString(loc(), { minimumFractionDigits: 0, maximumFractionDigits: scale });
}

export function formatPercent(v: unknown): string {
  if (v === null || v === undefined || v === '') return '—';
  const n = Number(v);
  return Number.isFinite(n) ? new Intl.NumberFormat(loc(), { style: 'percent', maximumFractionDigits: 2 }).format(n / 100) : '—';
}

export function formatDuration(v: unknown): string {
  if (v === null || v === undefined || v === '') return '—';
  const s = Math.max(0, Math.round(Number(v)));
  if (!Number.isFinite(s)) return '—';
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  const parts: string[] = [];
  if (h) parts.push(t('kind.duration.h', { n: h.toLocaleString(loc()) }));
  if (m) parts.push(t('kind.duration.min', { n: String(m) }));
  if (sec && !h) parts.push(t('kind.duration.s', { n: String(sec) }));
  return parts.length ? parts.join(' ') : t('kind.duration.min', { n: '0' });
}

export function formatClock(v: unknown): string {
  const m = /^(\d{2}):(\d{2})$/.exec(String(v ?? ''));
  if (!m) return v ? String(v) : '—';
  return new Date(Date.UTC(2000, 0, 1, Number(m[1]), Number(m[2]))).toLocaleTimeString(loc(), { hour: 'numeric', minute: '2-digit', timeZone: 'UTC' });
}

export interface Address {
  line1?: string | null;
  line2?: string | null;
  city?: string | null;
  region?: string | null;
  postcode?: string | null;
  country?: string | null;
}

export function addressLines(a: Address | null | undefined): string[] {
  if (!a || typeof a !== 'object') return [];
  const cityLine = [a.city, a.region, a.postcode].filter(Boolean).join(', ');
  return [a.line1, a.line2, cityLine, a.country].filter((x): x is string => !!x && !!String(x).trim());
}

export interface Recurrence {
  freq: 'DAILY' | 'WEEKLY' | 'MONTHLY' | 'YEARLY';
  interval?: number;
  byDay?: ('MO' | 'TU' | 'WE' | 'TH' | 'FR' | 'SA' | 'SU')[];
  start?: string;
  until?: string;
  count?: number;
  except?: string[];
}

export const WEEKDAYS = ['MO', 'TU', 'WE', 'TH', 'FR', 'SA', 'SU'] as const;

export function weekdayName(code: string, locale: string, width: 'short' | 'long' = 'short'): string {
  const i = WEEKDAYS.indexOf(code as never);
  return new Intl.DateTimeFormat(locale, { weekday: width, timeZone: 'UTC' }).format(new Date(Date.UTC(2024, 0, 1 + Math.max(i, 0))));
}

export interface GeoPoint {
  lat: number;
  lng: number;
}

export function formatGeo(p: GeoPoint | null | undefined): string {
  if (!p || typeof p.lat !== 'number' || typeof p.lng !== 'number') return '—';
  const f = (n: number) => n.toLocaleString(loc(), { maximumFractionDigits: 5 });
  return `${f(p.lat)}, ${f(p.lng)}`;
}

export function mapLink(p: GeoPoint): string {
  return `https://www.openstreetmap.org/?mlat=${p.lat}&mlon=${p.lng}#map=16/${p.lat}/${p.lng}`;
}

export interface FileValue {
  id?: string;
  url: string;
  name?: string;
  size?: number;
  mime?: string | null;
  kind?: string;
  width?: number;
  height?: number;
}

export function fileHref(f: FileValue | string | null | undefined, width?: number): string | null {
  const url = typeof f === 'string' ? f : f?.url;
  if (!url) return null;
  return imageUrl(url, url.startsWith('unsplash:') || /images\.unsplash\.com/.test(url) ? (width ?? 800) : undefined);
}

export function asFile(v: unknown): FileValue | null {
  if (!v) return null;
  if (typeof v === 'string') return { url: v, name: v.split('/').pop()?.split('?')[0] ?? 'file' };
  if (typeof v === 'object' && typeof (v as FileValue).url === 'string') return v as FileValue;
  return null;
}

export const isImage = (f: FileValue | null, field?: Pick<FieldSpec, 'kind'>): boolean =>
  !!f && (field?.kind === 'image' || field?.kind === 'signature' || f.kind === 'image' || /^image\//.test(f.mime ?? '') || /^unsplash:|^\/demo\/(photo|signature)\/|\.(png|jpe?g|gif|webp|avif)(\?|$)/i.test(f.url));

export function formatBytes(n: number | undefined): string {
  if (n === undefined || n === null) return '';
  const units = ['B', 'KB', 'MB', 'GB'];
  let v = n;
  let i = 0;
  while (v >= 1024 && i < units.length - 1) {
    v /= 1024;
    i++;
  }
  return `${v.toLocaleString(loc(), { maximumFractionDigits: v < 10 && i > 0 ? 1 : 0 })} ${units[i]}`;
}

export function shortUrl(u: string): string {
  return u.replace(/^https?:\/\//, '').replace(/\/$/, '');
}

export function isRichKind(f: Pick<FieldSpec, 'type' | 'kind' | 'many'> | undefined): boolean {
  if (!f) return false;
  if (['decimal', 'json', 'list', 'file', 'geo', 'secret'].includes(f.type)) return true;
  if (f.type === 'relation' && f.many) return true;
  return !!f.kind;
}

export function starScore(value: number, scale = 1, max = 5): number {
  let s = scale > 5 ? value / scale : value;
  if (s > max && s <= max * 10) s /= 10;
  else if (s > max * 10 && s <= max * 100) s /= 100;
  return s;
}
