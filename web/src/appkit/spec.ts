import { SPEC } from '@/app-gen/spec';
import type { EntitySpec, FlowSpec, PageCtx, PageLink, PageSpec, ProcedureSpec, WorkflowSpec } from './types';

export { SPEC };

export function entity(name: string): EntitySpec {
  const e = SPEC.entities[name];
  if (!e) throw new Error(`appkit: unknown entity ${name}`);
  return e;
}

export function recordEntity(ctx: PageCtx, alias: string): EntitySpec | undefined {
  const load = SPEC.pages[ctx.pageId]?.load?.[alias];
  const name = load?.entity ?? load?.principal;
  return name ? SPEC.entities[name] : undefined;
}

export function childEntity(parent: EntitySpec | undefined, include: string): EntitySpec | undefined {
  return parent ? SPEC.entities[SPEC.includes[parent.name]?.[include] ?? ''] : undefined;
}

export function relatedLabel(e: EntitySpec | undefined, field: string, obj: any): string {
  if (!obj || typeof obj !== 'object') return '';
  const target = e?.fields[field]?.target;
  const fields = target ? SPEC.entities[target]?.labelFields : undefined;
  const text = (fields ?? []).map((f) => obj[f]).filter((v) => v !== null && v !== undefined && v !== '').join(' ');
  return text || String(obj.name ?? obj.title ?? '');
}

export function workflowOf(entityName: string): WorkflowSpec | undefined {
  const name = SPEC.entities[entityName]?.workflow;
  return name ? SPEC.workflows[name] : undefined;
}

export function proceduresFor(entityName: string): ProcedureSpec[] {
  return Object.values(SPEC.procedures).filter((p) => p.entity === entityName);
}

export function hasAny(userRoles: readonly string[], allowed: readonly string[] | undefined): boolean {
  if (!allowed || allowed.length === 0) return true;
  return userRoles.some((r) => allowed.includes(r));
}

const urlValue = (x: unknown): string => {
  const v = x && typeof x === 'object' && !Array.isArray(x) && !(x instanceof Date) ? (x as { id?: unknown; slug?: unknown }).id ?? '' : x;
  return v instanceof Date ? v.toISOString() : String(v ?? '');
};

export function pathFor(pageId: string, params: Record<string, unknown> = {}, query?: Record<string, unknown>): string {
  if (pageId === '@console') return '/console';
  const page = SPEC.pages[pageId] ?? SPEC.flows[pageId];
  if (!page) return '/';
  let path = page.path.replace(/\[([a-zA-Z0-9]+)\]/g, (_, k: string) => encodeURIComponent(urlValue(params[k])));
  const given = Object.entries(query ?? {}).filter(([, x]) => x !== undefined && x !== null && x !== '');
  if (given.length) path += `?${new URLSearchParams(given.map(([k, x]) => [k, urlValue(x)])).toString()}`;
  return path;
}

export function linkFor(link: PageLink | undefined, row: Record<string, any> | null | undefined, ctx: Record<string, any> = {}): string | undefined {
  if (!link) return undefined;
  const page = SPEC.pages[link.page] ?? SPEC.flows[link.page];
  if (!page) return undefined;
  const names = [...page.path.matchAll(/\[([a-zA-Z0-9]+)\]/g)].map((m) => m[1]);
  const params: Record<string, string> = {};
  for (const name of names) {
    const src = link.param?.[name] ?? (name in (ctx.params ?? {}) && !row ? `$params.${name}` : name);
    const value = src.startsWith('$') ? readPath({ ...ctx, row }, src.slice(1)) : row?.[src];
    const text = value === undefined || value === null ? '' : urlValue(value);
    if (text === '') return undefined;
    params[name] = text;
  }
  return pathFor(link.page, params);
}

export function readPath(obj: any, path: string): any {
  let cur = obj;
  for (const seg of path.split('.')) {
    if (cur == null) return undefined;
    cur = cur[seg];
  }
  return cur;
}

export function publicHome(): string {
  const s = Object.values(SPEC.surfaces).find((x) => x.access === 'public' && x.layout === 'storefront');
  return s ? pathFor(s.home) : '/';
}

export function canOpen(page: PageSpec, roles: readonly string[]): boolean {
  const access = SPEC.surfaces[page.surface]?.access;
  if (access && access !== 'public' && !hasAny(roles, access)) return false;
  return !page.roles?.length || hasAny(roles, page.roles);
}

export function landingFor(roles: readonly string[]): string {
  for (const rule of SPEC.auth.landing) {
    if (rule.roles.length && !roles.some((r) => rule.roles.includes(r))) continue;
    const page = SPEC.pages[rule.page];
    if (page && !canOpen(page, roles)) continue;
    return pathFor(rule.page);
  }
  const area = Object.values(SPEC.surfaces).find((s) => s.access !== 'public' && hasAny(roles, s.access as string[]) && SPEC.pages[s.home]);
  return area ? pathFor(area.home) : '/';
}

const ACCOUNT_PATHS = /^\/(login|forgot|sign-in-link|signup|two-factor|reset\/|verify\/|magic\/|invite\/)/;

export function afterSignIn(next: string | undefined, roles: readonly string[], href?: string): string {
  if (next && next.startsWith('/') && !next.startsWith('//')) {
    const path = next.split(/[?#]/)[0].replace(/(.)\/$/, '$1') || '/';
    const { page, flow } = pageForPath(path);
    const publicHome = !!page && SPEC.surfaces[page.surface]?.access === 'public' && SPEC.surfaces[page.surface]?.home === page.id;
    const useful = flow ? true : page ? page.layout !== 'auth' && !publicHome && canOpen(page, roles) : !ACCOUNT_PATHS.test(path) && path !== '/';
    if (useful) return next;
  }
  return href ?? landingFor(roles);
}

export function roleLabel(role: string): string {
  return SPEC.roles.find((r) => r.name === role)?.label ?? role;
}

export const apiPrefix = `/${SPEC.app.name}`;

const ROUTES: { re: RegExp; id: string; flow: boolean }[] = [
  ...Object.values(SPEC.pages).map((p) => ({ id: p.id, flow: false, path: p.path })),
  ...Object.values(SPEC.flows).map((f) => ({ id: f.id, flow: true, path: f.path })),
]
  .sort((a, b) => (a.path.match(/\[/g)?.length ?? 0) - (b.path.match(/\[/g)?.length ?? 0))
  .map((r) => ({ id: r.id, flow: r.flow, re: new RegExp(`^${r.path.replace(/\[[^\]]+\]/g, '[^/]+').replace(/\/$/, '')}/?$`) }));

export function pageForPath(pathname: string): { page?: PageSpec; flow?: FlowSpec } {
  const hit = ROUTES.find((r) => r.re.test(pathname));
  if (!hit) return {};
  return hit.flow ? { flow: SPEC.flows[hit.id] } : { page: SPEC.pages[hit.id] };
}

export const house = (): NonNullable<typeof SPEC.design.house> => SPEC.design.house ?? {};

export const copyrightLine = (words: { standard: string; plain: string }, note?: string): string | undefined => {
  const how = house().smallPrint ?? 'standard';
  if (how === 'plain') return words.plain;
  if (how === 'bare') return note ? undefined : SPEC.brand.name;
  return words.standard;
};

export const footerNote = (note: string | undefined): string | undefined => {
  if (!note || /^\s*(©|\(c\)|copyright\b)/i.test(note)) return undefined;
  const bare = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '');
  return bare(note) === bare(SPEC.brand.name) ? undefined : note;
};
