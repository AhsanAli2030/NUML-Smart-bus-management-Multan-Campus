'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';
import { formatMoney } from './format';
import { locale, type ViewCtx, type ViewForm } from './view-hooks';

export interface ElBase {
  v: ViewCtx;
  variant?: string;
  parts?: Record<string, string>;
  className?: string;
  studio?: string;
}

export interface ElForm {
  form?: ViewForm;
}

export type IconComp = React.ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;

export function part(el: string, name: string, parts: Record<string, string> | undefined, classes?: string, state?: string | false) {
  return {
    'data-el': el,
    'data-part': name,
    ...(state ? { 'data-state': state } : {}),
    className: legible(cn(classes, parts?.[name])),
  };
}

export function heightOf(height: string | undefined, fallback: string): { cls?: string; style?: React.CSSProperties } {
  const h = height?.trim();
  if (!h) return { cls: fallback };
  if (/^(\d+(\.\d+)?(px|rem|em|vh|svh|dvh|lvh|%)|(calc|min|max|clamp)\()/.test(h)) return { style: { height: h } };
  return { cls: h };
}

export function framedBy(classes: string | undefined): boolean {
  return !!classes && /(^|\s)(border(\s|$)|bg-(card|muted|secondary|accent|popover|primary))/.test(classes);
}

const ON: Record<string, string> = {
  primary: 'primary-foreground',
  secondary: 'secondary-foreground',
  accent: 'accent-foreground',
  muted: 'muted-foreground',
  card: 'card-foreground',
  popover: 'popover-foreground',
  background: 'foreground',
  foreground: 'background',
  sidebar: 'sidebar-foreground',
  'sidebar-primary': 'sidebar-primary-foreground',
  'sidebar-accent': 'sidebar-accent-foreground',
};
const BG = /^((?:[a-z0-9-]+:)*)bg-([a-z-]+)(?:\/(\d+))?$/;
const TEXT = /^((?:[a-z0-9-]+:)*)text-([a-z-]+)(\/\d+)?$/;

export function legible(className: string): string {
  if (!className.includes('bg-') || !className.includes('text-')) return className;
  const cls = className.split(/\s+/);
  const fills = new Map<string, string>();
  const ownBg = new Set<string>();
  for (const c of cls) {
    const any = /^((?:[a-z0-9-]+:)*)bg-/.exec(c);
    if (any) ownBg.add(any[1]);
    const m = BG.exec(c);
    if (m && ON[m[2]] && (m[3] === undefined || Number(m[3]) >= 50)) fills.set(m[1], m[2]);
  }
  if (!fills.size) return className;
  return cls
    .map((c) => {
      const m = TEXT.exec(c);
      if (!m) return c;
      const fill = fills.get(m[1]) ?? (m[1] && !ownBg.has(m[1]) ? fills.get('') : undefined);
      if (!fill) return c;
      if (fill === m[2]) return `${m[1]}text-${ON[fill]}${m[3] ?? ''}`;
      if (m[2] !== ON[fill] && m[2] !== 'muted-foreground' && Object.entries(ON).some(([f, on]) => on === m[2] && f !== fill)) return `${m[1]}text-${ON[fill]}${m[3] ?? ''}`;
      return c;
    })
    .join(' ');
}

export const money = (cents: unknown) => (cents === null || cents === undefined || cents === '' ? '' : formatMoney(Number(cents)));
export const number = (n: unknown, opts?: Intl.NumberFormatOptions) =>
  n === null || n === undefined || n === '' || Number.isNaN(Number(n)) ? '' : Number(n).toLocaleString(locale(), opts);

export type Day = string;
export const DAY_MS = 86_400_000;

export function toDay(v: unknown): Day | undefined {
  if (v === null || v === undefined || v === '') return undefined;
  if (v instanceof Date) return Number.isNaN(v.getTime()) ? undefined : v.toISOString().slice(0, 10);
  const s = String(v);
  if (/^\d{4}-\d{2}-\d{2}/.test(s)) return s.slice(0, 10);
  const d = new Date(s);
  return Number.isNaN(d.getTime()) ? undefined : d.toISOString().slice(0, 10);
}
export const dayDate = (d: Day) => new Date(`${d}T00:00:00Z`);
export const addDays = (d: Day, n: number): Day => new Date(dayDate(d).getTime() + n * DAY_MS).toISOString().slice(0, 10);
export const daysBetween = (a: Day, b: Day) => Math.round((dayDate(b).getTime() - dayDate(a).getTime()) / DAY_MS);
export const monthStart = (d: Day): Day => `${d.slice(0, 7)}-01`;
export function addMonths(d: Day, n: number): Day {
  const x = dayDate(monthStart(d));
  x.setUTCMonth(x.getUTCMonth() + n);
  return x.toISOString().slice(0, 10);
}
export function shiftMonths(d: Day, n: number): Day {
  const first = dayDate(addMonths(d, n));
  const last = new Date(Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + 1, 0)).getUTCDate();
  first.setUTCDate(Math.min(Number(d.slice(8, 10)), last));
  return first.toISOString().slice(0, 10);
}
export function today(): Day {
  const n = new Date();
  return `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, '0')}-${String(n.getDate()).padStart(2, '0')}`;
}
export function weekStart(): number {
  try {
    const info = (new Intl.Locale(locale()) as unknown as { getWeekInfo?: () => { firstDay: number }; weekInfo?: { firstDay: number } });
    const first = info.getWeekInfo?.().firstDay ?? info.weekInfo?.firstDay;
    if (first) return first % 7;
  } catch {
  }
  return /^en-(US|CA)|^ja|^ko|^zh|^he|^pt-BR|^es-MX/.test(locale()) ? 0 : 1;
}
export const formatDay = (d: Day | undefined, opts: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric' }) =>
  d ? dayDate(d).toLocaleDateString(locale(), { timeZone: 'UTC', ...opts }) : '';

export function useMediaQuery(query: string): boolean {
  const [hit, setHit] = React.useState(false);
  React.useEffect(() => {
    const m = window.matchMedia(query);
    const on = () => setHit(m.matches);
    on();
    m.addEventListener('change', on);
    return () => m.removeEventListener('change', on);
  }, [query]);
  return hit;
}

export const useIsMobile = () => useMediaQuery('(max-width: 639px)');

export function usePrefersReducedMotion(): boolean {
  return useMediaQuery('(prefers-reduced-motion: reduce)');
}

export const TONE: Record<string, { text: string; bg: string; fill: string; ring: string }> = {
  primary: { text: 'text-primary', bg: 'bg-primary-soft', fill: 'bg-primary', ring: 'stroke-primary' },
  success: { text: 'text-success', bg: 'bg-success-soft', fill: 'bg-success', ring: 'stroke-success' },
  warning: { text: 'text-warning', bg: 'bg-warning-soft', fill: 'bg-warning', ring: 'stroke-warning' },
  danger: { text: 'text-danger', bg: 'bg-danger-soft', fill: 'bg-danger', ring: 'stroke-danger' },
  neutral: { text: 'text-foreground', bg: 'bg-muted', fill: 'bg-foreground/70', ring: 'stroke-foreground/70' },
};

export function tintOf(name: string): string {
  let h = 0;
  for (const ch of name) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return ['bg-chart-1/25', 'bg-chart-2/25', 'bg-chart-3/25', 'bg-chart-4/25', 'bg-chart-5/25'][h % 5];
}

export function initials(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (!words.length) return '';
  return (words.length === 1 ? words[0].slice(0, 2) : `${words[0][0]}${words[words.length - 1][0]}`).toUpperCase();
}

export const numOf = (v: unknown, fallback = 0) => (v === null || v === undefined || v === '' || Number.isNaN(Number(v)) ? fallback : Number(v));
