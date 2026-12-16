'use client';

import * as React from 'react';
import { keepPreviousData, useQuery, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { useAuthStore } from '@/lib/stores';
import { fromProcedure, fromTransition, useActionRunner, type UiAction } from './actions';
import { pollEvery } from './live';
import { api, fieldErrors } from './api';
import { APP_ZONE, enumLabel, formatDate, formatDateTime, formatMoney, recordLabel, stateLabel, timeAgo } from './format';
import { formatClock, formatDecimal, formatDuration, formatPercent } from './kinds';
import { entity, hasAny, SPEC } from './spec';
import { t } from './text';

export const locale = () => SPEC.app.locale || 'en-US';

export type ViewRow = Record<string, any>;

export interface ViewUser {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  fullName: string;
  roles: string[];
}

export interface ViewCtx {
  pageId?: string;
  surface: string;
  params: Record<string, string>;
  query: Record<string, string>;
  page: Record<string, any>;
  user: ViewUser | null | undefined;
  roles: string[];
  audience: 'staff' | 'customer';
  loading: boolean;
  error: unknown;
  now: Date | undefined;
  state?: Record<string, unknown>;
  setState?: (patch: Record<string, unknown>) => void;
}

export interface ViewQuery {
  entity: string;
  public?: boolean;
  state?: string[];
  where?: Record<string, unknown>;
  sort?: string;
  limit?: number;
  range?: {
    from?: string | Date | null;
    days: number;
    by?: string;
    end?: string;
  };
  period?: 'today' | '7d' | '30d';
  query?: Record<string, unknown>;
  live?: number;
  every?: number;
  read?: { name: string; public: boolean; input: Record<string, unknown>; required: string[] };
}

function startOfToday(): Date {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
}

function queryParams(q: ViewQuery): Record<string, unknown> | null {
  const out: Record<string, unknown> = {};
  if (q.read) {
    for (const k of q.read.required) if (q.read.input[k] === undefined || q.read.input[k] === null || q.read.input[k] === '') return null;
    for (const [k, v] of Object.entries(q.read.input)) if (v !== undefined && v !== null && v !== '') out[k] = v;
    return out;
  }
  if (q.state?.length) out.state = q.state.join(',');
  const e = entity(q.entity);
  for (const [k, v] of Object.entries(q.where ?? {})) {
    if (v === undefined || v === null || v === '') return null;
    const f = e.fields[k];
    out[f?.type === 'relation' ? f.fk! : k] = Array.isArray(v) ? v.join(',') : typeof v === 'object' ? String((v as ViewRow).id) : String(v);
  }
  if (q.sort) out.sort = q.sort;
  if (q.limit) out.limit = q.limit;
  if (q.range) {
    const from = q.range.from ? new Date(q.range.from) : startOfToday();
    if (Number.isNaN(from.getTime())) return null;
    out.from = from.toISOString();
    out.to = new Date(from.getTime() + q.range.days * 86_400_000).toISOString();
    if (q.range.by) out.rangeBy = q.range.by;
    if (q.range.end) out.rangeEnd = q.range.end;
  }
  if (q.period) out.period = q.period;
  for (const [k, v] of Object.entries(q.query ?? {})) {
    if (v === undefined || v === null || v === '' || (Array.isArray(v) && !v.length) || (typeof v === 'number' && Number.isNaN(v))) continue;
    out[k] = Array.isArray(v) ? v.join(',') : typeof v === 'object' ? String((v as ViewRow).id) : String(v);
  }
  return out;
}

export function whereDefaults(q: ViewQuery): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  const e = entity(q.entity);
  for (const [k, v] of Object.entries(q.where ?? {})) {
    if (v === undefined || v === null || v === '' || Array.isArray(v)) continue;
    const f = e.fields[k];
    if (!f) continue;
    if (f.type === 'relation') {
      const id = typeof v === 'object' ? (v as ViewRow).id : v;
      if (id !== undefined && id !== null && id !== '') out[f.fk ?? k] = id;
    } else if (typeof v !== 'object') out[k] = v;
  }
  return out;
}

const NO_ROLES: string[] = [];
const NO_ROWS: ViewRow[] = Object.freeze([]) as unknown as ViewRow[];

export function useViewList(q: ViewQuery | null): { rows: ViewRow[]; total: number; loading: boolean; error: unknown } {
  const params = q ? queryParams(q) : null;
  const res = useQuery({
    queryKey: ['view', q?.entity ?? '', q?.public ? 'public' : 'api', params],
    queryFn: () => (q!.read ? api.read(q!.read.name, params!, q!.read.public) : q!.public ? api.publicList(q!.entity, params!) : api.list(q!.entity, params!)),
    enabled: params !== null,
    ...(q?.every ? { refetchInterval: q.every * 1000 } : q?.live ? { refetchInterval: pollEvery(q.live) } : {}),
    ...(q?.every || q?.live || q?.query ? { placeholderData: keepPreviousData } : {}),
  });
  return { rows: (res.data?.data ?? NO_ROWS) as ViewRow[], total: res.data?.total ?? 0, loading: params !== null && res.isLoading, error: res.error };
}

export function useTimeTotals(q: ViewQuery | null, date: string, unit: 'day' | 'week' | 'month', field: string): { totals: Map<string, number> | null; loading: boolean } {
  const base = q && !q.public && !q.read ? queryParams(q) : null;
  const params = base ? { ...base, limit: undefined, sort: undefined, by: `${date}:${unit}`, measures: field === 'count' ? 'count' : `sum:${field}` } : null;
  const res = useQuery({
    queryKey: ['view-time', q?.entity ?? '', params],
    queryFn: () => api.aggregate(q!.entity, params!),
    enabled: params !== null,
    retry: false,
    ...(q?.live ? { refetchInterval: pollEvery(q.live), placeholderData: keepPreviousData } : {}),
  });
  const totals = React.useMemo(() => {
    if (!res.data) return null;
    const m = new Map<string, number>();
    for (const g of res.data.groups) {
      if (g.key === null || g.key === undefined) continue;
      const v = field === 'count' ? g.count : Number(((g as Record<string, unknown>).sum as Record<string, unknown> | undefined)?.[field] ?? 0);
      m.set(String(g.key), v);
    }
    return m;
  }, [res.data, field]);
  return { totals: res.isError ? null : totals, loading: params !== null && res.isLoading };
}

export function useStat(q: ViewQuery, metric = 'total'): number | undefined {
  const params = queryParams(q);
  const res = useQuery({
    queryKey: ['view-stat', q.entity, q.public ? 'public' : 'api', params],
    queryFn: async () => {
      if (q.public) return { total: (await api.publicList(q.entity, { ...params, limit: 1 })).total, sum: {}, avg: {} };
      return api.summary(q.entity, params!);
    },
    enabled: params !== null,
    ...(q.live ? { refetchInterval: pollEvery(q.live), placeholderData: keepPreviousData } : {}),
  });
  if (!res.data) return undefined;
  const [kind, field] = metric.split('.');
  if (kind === 'sum') return (res.data.sum as Record<string, number>)[field];
  if (kind === 'avg') return (res.data.avg as Record<string, number>)[field];
  return res.data.total;
}

export type RunSpec = { procedure: string } | { transition: string };

interface Resolved {
  action: UiAction;
  roles: string[];
  states?: string[];
  field?: string;
}

function resolveRun(spec: RunSpec): Resolved {
  if ('procedure' in spec) {
    const p = SPEC.procedures[spec.procedure];
    return { action: fromProcedure(p), roles: p.roles, states: p.when };
  }
  const [wf, name] = spec.transition.split('.');
  const w = SPEC.workflows[wf];
  const tr = w.transitions.find((x) => x.action === name)!;
  return { action: fromTransition(w.entity, tr), roles: tr.roles, states: tr.from, ...(w.field ? { field: w.field } : {}) };
}

export interface ViewRun {
  start(row: ViewRow | null): void;
  run(row: ViewRow | null, input?: Record<string, unknown>, note?: string | null): Promise<unknown>;
  wording(result: unknown): string | undefined;
  allowed(row: ViewRow | null): boolean;
  missing(given: string[]): string[];
  ask(row: ViewRow | null, preset: Record<string, unknown>): void;
  pending: boolean;
  dialog: React.ReactNode;
}

export type DoneHref = string | ((result: ViewRow) => string);
export const hrefOf = (href: DoneHref | undefined, result: unknown) => (typeof href === 'function' ? href((result ?? {}) as ViewRow) : href);
export type DoneToast = string | ((result: ViewRow) => string);
export const toastOf = (words: DoneToast | undefined, result: unknown) => (typeof words === 'function' ? words((result ?? {}) as ViewRow) : words);

export function useRun(spec: RunSpec | null, done?: { href?: DoneHref; toast?: DoneToast }): ViewRun {
  const router = useRouter();
  const qc = useQueryClient();
  const roles = useAuthStore((s) => s.user?.roles) ?? NO_ROLES;
  const key = JSON.stringify(spec);
  const r = React.useMemo(() => (key === 'null' ? null : resolveRun(JSON.parse(key) as RunSpec)), [key]);
  const runner = useActionRunner((_a, result) => {
    if (typeof done?.toast === 'function') toast.success(done.toast((result ?? {}) as ViewRow));
    const href = hrefOf(done?.href, result);
    if (href) router.push(href);
  });
  const [pending, setPending] = React.useState(false);
  const fixed = typeof done?.toast === 'string' ? done.toast : undefined;
  const action = r ? (fixed ? { ...r.action, successToast: fixed } : typeof done?.toast === 'function' ? { ...r.action, successToast: undefined } : r.action) : null;
  return {
    start: (row) => {
      if (action) void runner.run(action, row);
    },
    run: async (row, input = {}, note = null) => {
      if (!r) throw new Error(t('error.generic'));
      setPending(true);
      try {
        const a = r.action;
        const res =
          a.kind === 'transition'
            ? await api.transition(a.entity!, row!.id, a.name, { note, input })
            : a.entity
              ? await api.runRow(a.entity, row!.id, a.kebab!, input)
              : await api.runCollection(a.kebab!, input);
        await qc.invalidateQueries();
        if (res && (res as ViewRow).approved === false) throw new Error((res as ViewRow).message ?? t('common.declined'));
        const said = toastOf(done?.toast, res);
        if (said) toast.success(said);
        return res;
      } finally {
        setPending(false);
      }
    },
    wording: (res) => (r ? (r.action.successToast ?? (r.action.kind === 'procedure' && typeof (res as ViewRow | null)?.message === 'string' ? (res as ViewRow).message : undefined)) : undefined),
    allowed: (row) => !!r && hasAny(roles, r.roles) && (!r.states?.length || r.states.includes(row?.[r.field ?? 'state'] as string)),
    missing: (given) => (r ? r.action.controls.filter((c) => c.required && !given.includes(c.name)).map((c) => c.name) : []),
    ask: (row, preset) => {
      if (action) void runner.run(action, row, preset);
    },
    pending: pending || runner.busy !== null,
    dialog: runner.element,
  };
}

type Values = Record<string, any>;

export interface ViewForm {
  values: Values;
  set(name: string, value: unknown): void;
  id(name: string): string;
  input(name: string): { id: string; name: string; value: string; onChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>): void };
  number(name: string): { id: string; name: string; value: string; onChange(e: React.ChangeEvent<HTMLInputElement>): void };
  money(name: string): { id: string; name: string; value: string; inputMode: 'decimal'; onChange(e: React.ChangeEvent<HTMLInputElement>): void };
  checkbox(name: string): { id: string; name: string; checked: boolean; onChange(e: React.ChangeEvent<HTMLInputElement>): void };
  datetime(name: string): { id: string; name: string; value: string; onChange(e: React.ChangeEvent<HTMLInputElement>): void };
  card(name: string, part: 'number' | 'expiry' | 'cvc' | 'name'): React.InputHTMLAttributes<HTMLInputElement>;
  option(name: string, value: unknown): {
    role: 'radio';
    'aria-checked': boolean;
    tabIndex: number;
    onClick(): void;
    onKeyDown(e: React.KeyboardEvent): void;
  };
  toggle(name: string, value: unknown): {
    role: 'checkbox';
    'aria-checked': boolean;
    tabIndex: number;
    onClick(): void;
    onKeyDown(e: React.KeyboardEvent): void;
  };
  submit(e: React.FormEvent): void;
  pending: boolean;
  error?: string;
  errors?: Record<string, string>;
}

export interface ViewSave {
  save(row: ViewRow | null, values: Record<string, unknown>): Promise<unknown>;
  wording(result: unknown): string | undefined;
  pending: boolean;
}

function sameValue(a: unknown, b: unknown): boolean {
  const norm = (x: unknown): unknown => {
    if (x === undefined || x === '') return null;
    if (typeof x === 'string' && /^-?\d+(\.\d+)?$/.test(x)) return Number(x);
    if (Array.isArray(x)) return x.map(norm);
    if (x && typeof x === 'object' && 'id' in (x as object) && !('url' in (x as object))) return (x as ViewRow).id;
    return x;
  };
  const rowsOf = (x: unknown) => Array.isArray(x) && x.length > 0 && x.every((r) => r && typeof r === 'object' && !('url' in r)) && x.some((r) => Object.keys(r as object).some((k) => k !== 'id'));
  if (rowsOf(a)) {
    const left = a as Record<string, unknown>[];
    const right = (Array.isArray(b) ? b : []) as Record<string, unknown>[];
    if (left.length !== right.length) return false;
    return left.every((r, i) => Object.keys(r).every((k) => JSON.stringify(norm(r[k])) === JSON.stringify(norm(right[i]?.[k]))));
  }
  return JSON.stringify(norm(a)) === JSON.stringify(norm(b));
}

export function useSave(entityName: string, o: { edit?: boolean; versioned?: boolean } = {}): ViewSave {
  const qc = useQueryClient();
  const [pending, setPending] = React.useState(false);
  const spec = SPEC.entities[entityName];
  const keyOf = (name: string) => (spec?.fields[name]?.type === 'relation' && !spec.fields[name].many ? (spec.fields[name].fk ?? `${name}Id`) : name);
  const nameOf = (key: string) => Object.values(spec?.fields ?? {}).find((f) => f.fk === key)?.name ?? key;
  return {
    save: async (row, values) => {
      setPending(true);
      try {
        const body: Record<string, unknown> = {};
        for (const [name, v] of Object.entries(values)) {
          if (v === undefined) continue;
          if (o.edit && row && sameValue(v, row[name] ?? row[keyOf(name)])) continue;
          body[keyOf(name)] = v;
        }
        if (o.edit && !row?.id) throw new Error(t('error.generic'));
        if (o.edit && !Object.keys(body).length) return row;
        if (o.edit && o.versioned) body._ifUnchangedSince = row!.updatedAt;
        const res = o.edit ? await api.update(entityName, row!.id, body) : await api.create(entityName, body);
        await qc.invalidateQueries();
        return res;
      } catch (err) {
        const byKey = fieldErrors(err);
        if (Object.keys(byKey).length && err && typeof err === 'object') (err as { fields?: Record<string, string> }).fields = Object.fromEntries(Object.entries(byKey).map(([k, m]) => [nameOf(k), m]));
        throw err;
      } finally {
        setPending(false);
      }
    },
    wording: () => t(o.edit ? 'record.saved' : 'record.created', { entity: spec?.label ?? entityName }),
    pending,
  };
}

const nil = (x: unknown): boolean => x === null || x === undefined || x === '';
const n = (x: unknown): number => Number(x);
const at = (x: unknown): Date | null => {
  if (nil(x)) return null;
  const d = x instanceof Date ? x : new Date(String(x));
  return Number.isNaN(d.getTime()) ? null : d;
};
type Unit = 'day' | 'week' | 'month' | 'quarter' | 'year';

export const vx = {
  add: (...xs: unknown[]) => (xs.some(nil) ? null : xs.reduce<number>((s, x) => s + n(x), 0)),
  sub: (a: unknown, b: unknown) => (nil(a) || nil(b) ? null : n(a) - n(b)),
  mul: (a: unknown, b: unknown) => (nil(a) || nil(b) ? null : n(a) * n(b)),
  div: (a: unknown, b: unknown) => (nil(a) || nil(b) || n(b) === 0 ? null : n(a) / n(b)),
  mod: (a: unknown, b: unknown) => {
    if (nil(a) || nil(b) || n(b) === 0) return null;
    const m = n(a) % n(b);
    return m < 0 ? m + Math.abs(n(b)) : m;
  },
  neg: (a: unknown) => (nil(a) ? null : -n(a)),
  abs: (a: unknown) => (nil(a) ? null : Math.abs(n(a))),
  round: (a: unknown, places: unknown = 0) => {
    if (nil(a)) return null;
    const k = 10 ** n(places ?? 0);
    const x = n(a) * k;
    return (Math.sign(x) * Math.round(Math.abs(x) + Number.EPSILON)) / k;
  },
  floor: (a: unknown) => (nil(a) ? null : Math.floor(n(a))),
  ceil: (a: unknown) => (nil(a) ? null : Math.ceil(n(a))),
  min: (...xs: unknown[]) => (xs.some(nil) ? null : Math.min(...xs.map(n))),
  max: (...xs: unknown[]) => (xs.some(nil) ? null : Math.max(...xs.map(n))),
  coalesce: (...xs: unknown[]) => xs.find((x) => !nil(x)) ?? null,
  mulDiv: (a: unknown, b: unknown, c: unknown, how: 'halfUp' | 'floor' = 'halfUp') => {
    if (nil(a) || nil(b) || nil(c) || n(c) === 0) return null;
    const x = (n(a) * n(b)) / n(c);
    return how === 'floor' ? Math.floor(x) : Math.sign(x) * Math.round(Math.abs(x));
  },
  upper: (v: unknown) => (nil(v) ? null : String(v).toLocaleUpperCase(locale())),
  lower: (v: unknown) => (nil(v) ? null : String(v).toLocaleLowerCase(locale())),
  trim: (v: unknown) => (nil(v) ? null : String(v).trim()),
  len: (v: unknown) => (v === null || v === undefined ? 0 : Array.isArray(v) ? v.length : [...String(v)].length),
  slugify: (v: unknown) =>
    nil(v)
      ? null
      : String(v)
          .normalize('NFKD')
          .replace(/[̀-ͯ]/g, '')
          .toLowerCase()
          .replace(/&/g, ' and ')
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-+|-+$/g, ''),
  concat: (...xs: unknown[]) => xs.map((x) => (x === null || x === undefined ? '' : String(x))).join(''),
  slice: (v: unknown, start: unknown, end?: unknown) => (nil(v) ? null : [...String(v)].slice(n(start ?? 0), end === undefined || end === null ? undefined : n(end)).join('')),
  replace: (v: unknown, find: unknown, by: unknown) => (nil(v) ? null : String(v).split(String(find ?? '')).join(String(by ?? ''))),
  pad: (v: unknown, length: unknown, ch?: unknown) => (nil(v) ? null : String(v).padStart(n(length ?? 0), nil(ch) ? (typeof v === 'number' ? '0' : ' ') : String(ch))),
  days: (a: unknown, b: unknown) => {
    const x = at(a);
    const y = at(b);
    if (!x || !y) return null;
    const day = (d: Date) => Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());
    return Math.round((day(y) - day(x)) / 86_400_000);
  },
  startOf: (v: unknown, unit: Unit) => {
    const d = at(v);
    if (!d) return null;
    const y = d.getFullYear();
    const m = d.getMonth();
    if (unit === 'day') return new Date(y, m, d.getDate());
    if (unit === 'week') return new Date(y, m, d.getDate() - ((d.getDay() + 6) % 7));
    if (unit === 'month') return new Date(y, m, 1);
    if (unit === 'quarter') return new Date(y, Math.floor(m / 3) * 3, 1);
    return new Date(y, 0, 1);
  },
  endOf: (v: unknown, unit: Unit) => {
    const s = vx.startOf(v, unit);
    if (!s) return null;
    const next =
      unit === 'day'
        ? new Date(s.getFullYear(), s.getMonth(), s.getDate() + 1)
        : unit === 'week'
          ? new Date(s.getFullYear(), s.getMonth(), s.getDate() + 7)
          : unit === 'month'
            ? new Date(s.getFullYear(), s.getMonth() + 1, 1)
            : unit === 'quarter'
              ? new Date(s.getFullYear(), s.getMonth() + 3, 1)
              : new Date(s.getFullYear() + 1, 0, 1);
    return new Date(next.getTime() - 1);
  },
  part: (v: unknown, p: 'year' | 'month' | 'day' | 'weekday' | 'hour' | 'minute') => {
    const d = at(v);
    if (!d) return null;
    return p === 'year' ? d.getFullYear() : p === 'month' ? d.getMonth() + 1 : p === 'day' ? d.getDate() : p === 'hour' ? d.getHours() : p === 'minute' ? d.getMinutes() : ((d.getDay() + 6) % 7) + 1;
  },
  diff: (a: unknown, b: unknown, unit: 'minutes' | 'hours' | 'days' | 'weeks' | 'months' | 'years') => {
    const x = at(a);
    const y = at(b);
    if (!x || !y) return null;
    const ms = y.getTime() - x.getTime();
    const whole = (k: number) => (k < 0 ? -Math.floor(-k) : Math.floor(k));
    if (unit === 'minutes') return whole(ms / 60_000);
    if (unit === 'hours') return whole(ms / 3_600_000);
    if (unit === 'days') return whole(ms / 86_400_000);
    if (unit === 'weeks') return whole(ms / (7 * 86_400_000));
    let months = (y.getFullYear() - x.getFullYear()) * 12 + (y.getMonth() - x.getMonth());
    const later = y.getDate() * 1440 + y.getHours() * 60 + y.getMinutes() < x.getDate() * 1440 + x.getHours() * 60 + x.getMinutes();
    if (months > 0 && later) months--;
    if (months < 0 && !later && (y.getDate() !== x.getDate() || y.getHours() !== x.getHours() || y.getMinutes() !== x.getMinutes())) months++;
    return unit === 'months' ? months : whole(months / 12);
  },
  shift: (v: unknown, iso: string) => {
    const d = at(v);
    const m = /^(-)?P(?:(\d+)Y)?(?:(\d+)M)?(?:(\d+)W)?(?:(\d+)D)?(?:T(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?)?$/.exec(iso);
    if (!d || !m) return null;
    const s = m[1] ? -1 : 1;
    const out = new Date(d);
    const months = s * (Number(m[2] ?? 0) * 12 + Number(m[3] ?? 0));
    if (months) {
      const day = out.getDate();
      out.setDate(1);
      out.setMonth(out.getMonth() + months);
      out.setDate(Math.min(day, new Date(out.getFullYear(), out.getMonth() + 1, 0).getDate()));
    }
    out.setTime(out.getTime() + s * (((Number(m[4] ?? 0) * 7 + Number(m[5] ?? 0)) * 24 + Number(m[6] ?? 0)) * 3_600_000 + Number(m[7] ?? 0) * 60_000 + Number(m[8] ?? 0) * 1000));
    return out;
  },
  count: (xs: unknown) => (Array.isArray(xs) ? xs.length : 0),
  exists: (xs: unknown) => Array.isArray(xs) && xs.length > 0,
  sum: (xs: unknown, field: string) => (Array.isArray(xs) ? xs.reduce<number>((s, x) => s + (nil((x as ViewRow)?.[field]) ? 0 : n((x as ViewRow)[field])), 0) : 0),
  avg: (xs: unknown, field: string) => {
    const vals = Array.isArray(xs) ? xs.map((x) => (x as ViewRow)?.[field]).filter((x) => !nil(x)).map(n) : [];
    return vals.length ? vals.reduce((s, x) => s + x, 0) / vals.length : null;
  },
  least: (xs: unknown, field: string) => {
    const vals = Array.isArray(xs) ? xs.map((x) => (x as ViewRow)?.[field]).filter((x) => !nil(x)) : [];
    return vals.length ? vals.reduce((a, b) => (a < b ? a : b)) : null;
  },
  most: (xs: unknown, field: string) => {
    const vals = Array.isArray(xs) ? xs.map((x) => (x as ViewRow)?.[field]).filter((x) => !nil(x)) : [];
    return vals.length ? vals.reduce((a, b) => (a > b ? a : b)) : null;
  },
};

const date = (v: unknown) => (v ? new Date(v as string) : null);
const ZONED: Intl.DateTimeFormatOptions = APP_ZONE ? { timeZone: APP_ZONE } : {};

export const fmt = {
  text: (v: unknown): string => (v === null || v === undefined ? '' : String(v)),
  number: (v: unknown): string => (v === null || v === undefined || v === '' ? '' : Number(v).toLocaleString(locale())),
  money: (v: unknown): string => (v === null || v === undefined || v === '' ? '' : formatMoney(Number(v))),
  date: (v: unknown): string => date(v)?.toLocaleDateString(locale(), { dateStyle: 'medium', ...ZONED }) ?? '',
  dateOnly: (v: unknown): string => (v ? formatDate(v) : ''),
  datetime: (v: unknown): string => (v ? formatDateTime(v) : ''),
  time: (v: unknown): string => date(v)?.toLocaleTimeString(locale(), { hour: '2-digit', minute: '2-digit', ...ZONED }) ?? '',
  weekday: (v: unknown): string => date(v)?.toLocaleDateString(locale(), { weekday: 'long', ...ZONED }) ?? '',
  day: (v: unknown): string => date(v)?.toLocaleDateString(locale(), { day: 'numeric', ...ZONED }) ?? '',
  month: (v: unknown): string => date(v)?.toLocaleDateString(locale(), { month: 'short', ...ZONED }) ?? '',
  relative: (v: unknown): string => (v ? timeAgo(v as string) : ''),
  bool: (v: unknown): string => (v === null || v === undefined ? '' : v ? t('common.yes') : t('common.no')),
  decimal: (v: unknown, scale = 2): string => (v === null || v === undefined || v === '' ? '' : formatDecimal(v, scale)),
  percent: (v: unknown): string => (v === null || v === undefined || v === '' ? '' : formatPercent(v)),
  duration: (v: unknown): string => (v === null || v === undefined || v === '' ? '' : formatDuration(v)),
  clock: (v: unknown): string => (v ? formatClock(v) : ''),
  plain: (v: unknown): string => (v ? String(v).replace(/<[^>]+>/g, ' ').replace(/[*_#>`]+/g, '').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim() : ''),
  list: (v: unknown, each: (x: unknown) => string = (x) => String(x)): string =>
    Array.isArray(v) && v.length ? new Intl.ListFormat(locale(), { style: 'long', type: 'conjunction' }).format(v.map(each).filter(Boolean)) : '',
  label: (v: unknown, entityName: string): string =>
    v && typeof v === 'object' ? recordLabel(v as ViewRow, entity(entityName).labelFields) : v === null || v === undefined ? '' : String(v),
  enum: (entityName: string, field: string, v: unknown): string => (v ? enumLabel(entityName, field, String(v)).text : ''),
  state: (workflow: string, v: unknown, audience: ViewCtx['audience']): string => (v ? stateLabel(workflow, String(v), audience).text : ''),
  plural: (v: unknown, forms: Partial<Record<Intl.LDMLPluralRule, string>> & { other: string }): string => {
    if (v === null || v === undefined || v === '') return '';
    const n = Number(v);
    const exact = n === 0 && forms.zero !== undefined ? 'zero' : new Intl.PluralRules(locale()).select(n);
    return (forms[exact] ?? forms.other).replace(/#/g, n.toLocaleString(locale()));
  },
};

export function num(x: unknown): number {
  return x === null || x === undefined || x === '' ? Number.NaN : Number(x);
}

export function ts(x: unknown): number {
  return x ? new Date(x as string).getTime() : Number.NaN;
}
