'use client';

import * as React from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { studioPoint } from './studio-point';

export type StudioAnswer = { ok: true; to: string } | { ok: false; error: string };

export type StudioAccount = {
  who: () => string;
  watch: (changed: () => void) => () => void;
  signIn: (email: string, password: string, to?: string) => Promise<StudioAnswer>;
  signOut: (to?: string) => Promise<StudioAnswer>;
};

const ALLOWED = process.env.NEXT_PUBLIC_STUDIO_ORIGIN;

function trusted(origin: string): boolean {
  if (ALLOWED) return origin === ALLOWED;
  try {
    const { hostname } = new URL(origin);
    return hostname === 'localhost' || hostname === '127.0.0.1';
  } catch {
    return false;
  }
}

function parentOrigin(): string | null {
  const ancestors = (window.location as Location & { ancestorOrigins?: DOMStringList }).ancestorOrigins;
  const fromAncestors = ancestors?.length ? ancestors[0] : null;
  if (fromAncestors && trusted(fromAncestors)) return fromAncestors;
  try {
    const ref = document.referrer ? new URL(document.referrer).origin : null;
    if (ref && ref !== window.location.origin && trusted(ref)) return ref;
  } catch {
  }
  return null;
}

const here = () => `${window.location.pathname}${window.location.search}`;

function pageOf(to: unknown): string | undefined {
  if (typeof to !== 'string' || !to.startsWith('/') || to.startsWith('//') || to.length > 2048) return undefined;
  try {
    const u = new URL(to, window.location.origin);
    return u.origin === window.location.origin ? `${u.pathname}${u.search}${u.hash}` : undefined;
  } catch {
    return undefined;
  }
}

const PART_STYLE_ID = 'studio-part-style';
function applyPart(inStudio: boolean, asked?: string | null) {
  document.getElementById(PART_STYLE_ID)?.remove();
  if (!inStudio) return;
  const part = asked !== undefined ? asked : new URLSearchParams(window.location.search).get('studio-part');
  const card = asked !== undefined || new URLSearchParams(window.location.search).has('studio-part');
  const quiet = card ? 'nextjs-portal{display:none!important}' : '';
  if (!part || !/^[a-z0-9-]{1,64}$/.test(part)) {
    if (quiet) { const q = document.createElement('style'); q.id = PART_STYLE_ID; q.textContent = quiet; document.head.appendChild(q); }
    return;
  }
  const before = ':has(~ #main)', after = '#main ~ *';
  const hide = (sel: string) => `${sel}{display:none!important}`;
  const css = part === 'header' ? hide(`#main, ${after}`)
    : part === 'footer' ? hide(`${before}, #main`)
    : part === 'chrome' ? hide('#main')
    : `${hide(`${before}, ${after}`)}${hide(`[data-section]:not([data-section="${part}"])`)}`;
  const el = document.createElement('style');
  el.id = PART_STYLE_ID;
  el.textContent = `${css}${quiet}html{scroll-behavior:auto!important}`;
  document.head.appendChild(el);
  window.scrollTo(0, 0);
}

let cardWatch: (() => void) | null = null;
function watchCard(origin: string) {
  cardWatch?.();
  let queued = 0;
  const report = () => {
    queued = 0;
    const sections = [...document.querySelectorAll<HTMLElement>('[data-section]')].map((el) => {
      const kids = [...el.children] as HTMLElement[];
      const boxes = (kids.length ? kids : [el]).map((k) => k.getBoundingClientRect()).filter((r) => r.height > 0);
      if (!boxes.length) return null;
      const top = Math.min(...boxes.map((r) => r.top)) + window.scrollY, bottom = Math.max(...boxes.map((r) => r.bottom)) + window.scrollY;
      return { id: el.getAttribute('data-section') ?? '', top: Math.round(top), height: Math.round(bottom - top) };
    }).filter(Boolean);
    window.parent.postMessage({ source: 'studio-app', type: 'sections', sections, scrollY: Math.round(window.scrollY), docH: document.documentElement.scrollHeight, viewH: window.innerHeight }, origin);
  };
  const soon = () => { if (!queued) queued = window.setTimeout(report, 150); };
  const ro = new ResizeObserver(soon);
  ro.observe(document.body);
  const mo = new MutationObserver(soon);
  mo.observe(document.body, { childList: true, subtree: true });
  window.addEventListener('scroll', soon, { passive: true });
  if (!document.getElementById('studio-card-style')) { const st = document.createElement('style'); st.id = 'studio-card-style'; st.textContent = 'nextjs-portal{display:none!important}'; document.head.appendChild(st); }
  report();
  cardWatch = () => { ro.disconnect(); mo.disconnect(); window.removeEventListener('scroll', soon); clearTimeout(queued); cardWatch = null; };
}

const LOADING = '[aria-busy="true"], .animate-pulse, .animate-spin';
const SMALL = 200;
const PAINT_EVERY_MS = 200;
const PAINT_STILL = 3;
const PAINT_PATIENCE_MS = 12_000;
const PAINT_GIVE_UP_MS = 90_000;

function seen(el: Element, least = 1): boolean {
  const r = el.getBoundingClientRect();
  if (r.width * r.height < least || r.bottom <= 0 || r.right <= 0 || r.top >= window.innerHeight || r.left >= window.innerWidth) return false;
  const css = window.getComputedStyle(el);
  return css.visibility !== 'hidden' && css.display !== 'none';
}

function drawn(patient: boolean): string | null {
  const root = document.querySelector('main') ?? document.body;
  const words = root.innerText.trim().length;
  const shapes = root.querySelectorAll('img, svg, canvas, input, button').length;
  if (words < 20 && !shapes) return null;
  if (!patient) {
    if (Array.from(document.querySelectorAll(LOADING)).some((el) => seen(el, SMALL))) return null;
    if (Array.from(document.images).some((i) => !i.complete && seen(i))) return null;
    if (document.fonts && document.fonts.status !== 'loaded') return null;
  }
  return `${words}:${shapes}:${document.body.scrollHeight}`;
}

function whenPainted(done: () => void): () => void {
  const from = Date.now();
  let before: string | null = null;
  let alike = 0;
  const timer = window.setInterval(() => {
    const waited = Date.now() - from;
    const now = drawn(waited >= PAINT_PATIENCE_MS);
    alike = now && now === before ? alike + 1 : 0;
    before = now;
    if (alike + 1 >= PAINT_STILL && now) {
      window.clearInterval(timer);
      done();
    } else if (waited >= PAINT_GIVE_UP_MS) window.clearInterval(timer);
  }, PAINT_EVERY_MS);
  return () => window.clearInterval(timer);
}

const NO_SIGN_IN: StudioAnswer = { ok: false, error: 'There is no sign-in here' };

export function StudioBridge({ account }: { account?: StudioAccount } = {}) {
  const pathname = usePathname();
  const router = useRouter();
  const parent = React.useRef<string | null>(null);
  const whoNow = React.useRef<() => string>(() => '');
  const painting = React.useRef<() => void>(() => {});
  const paint = React.useCallback(() => {
    painting.current();
    painting.current = whenPainted(() => {
      if (parent.current) window.parent.postMessage({ source: 'studio-app', type: 'painted', path: here() }, parent.current);
    });
  }, []);

  React.useEffect(() => {
    if (window.parent === window) return;
    let held = false;
    const quiet = (e: Event) => { if (held) e.stopImmediatePropagation(); };
    window.addEventListener('storage', quiet, true);
    const who = () => {
      try {
        return account?.who() ?? '';
      } catch {
        return '';
      }
    };
    whoNow.current = who;
    const say = (msg: Record<string, unknown>) => {
      if (parent.current) window.parent.postMessage({ source: 'studio-app', ...msg }, parent.current);
    };
    const tell = (type: 'ready' | 'route') => say({ type, path: here(), who: who(), ...(type === 'ready' ? { v: 4, paints: true } : {}) });
    const act = (run: () => void, tries = 20): void => {
      try {
        run();
      } catch (err) {
        if (tries > 0 && /before initialization/.test(String((err as { message?: unknown } | null)?.message ?? ''))) window.setTimeout(() => act(run, tries - 1), 50);
        else throw err;
      }
    };
    const point = studioPoint((type, fields) => say({ type, ...fields }));
    let busy = false;
    const settle = async (type: 'signedIn' | 'signedOut', n: unknown, run: () => Promise<StudioAnswer>) => {
      const asked = typeof n === 'number' && Number.isFinite(n) ? { n } : {};
      if (busy) return say({ type, ...asked, ok: false, error: 'Still signing in' });
      busy = true;
      let r: StudioAnswer;
      try {
        r = await run();
      } catch (err) {
        r = { ok: false, error: String((err as { message?: unknown } | null)?.message ?? '') || 'It did not work' };
      }
      busy = false;
      const to = r.ok ? pageOf(r.to) ?? '/' : undefined;
      say({ type, ...asked, ...(to ? { ok: true, path: to } : { ok: false, error: String((r as { error?: unknown }).error ?? '').slice(0, 300) || 'It did not work' }) });
      if (to) window.location.replace(to);
    };
    const onMessage = (e: MessageEvent) => {
      if (e.source !== window.parent || !trusted(e.origin)) return;
      const m = e.data as { source?: unknown; type?: unknown; path?: unknown; email?: unknown; password?: unknown; to?: unknown; n?: unknown } | null;
      if (!m || m.source !== 'studio') return;
      if (m.type === 'card') { watchCard(e.origin); return; }
      if (m.type === 'scroll') { const y = Number((m as { y?: unknown }).y); if (Number.isFinite(y)) window.scrollTo({ top: Math.max(0, y), behavior: (m as { smooth?: unknown }).smooth ? 'smooth' : 'auto' }); return; }
      if (m.type === 'part') { applyPart(true, typeof (m as { part?: unknown }).part === 'string' ? (m as { part: string }).part : null); return; }
      if (m.type === 'hello') {
        parent.current = e.origin;
        tell('ready');
        paint();
      } else if (e.origin !== parent.current) {
        return;
      } else if (m.type === 'navigate' && typeof m.path === 'string' && m.path.startsWith('/') && !m.path.startsWith('//')) {
        const to = m.path;
        if (to !== here()) act(() => router.push(to));
      } else if (m.type === 'hold') {
        held = true;
      } else if (m.type === 'refresh') {
        act(() => router.refresh());
      } else if (m.type === 'signIn') {
        const { email, password, to } = m;
        void settle('signedIn', m.n, async () =>
          !account ? NO_SIGN_IN
          : typeof email !== 'string' || !email || typeof password !== 'string' || !password ? { ok: false, error: 'An email and a password are needed' }
          : account.signIn(email, password, pageOf(to)),
        );
      } else if (m.type === 'signOut') {
        void settle('signedOut', m.n, async () => (account ? account.signOut(pageOf(m.to)) : NO_SIGN_IN));
      } else {
        point.handle(m);
      }
    };
    window.addEventListener('message', onMessage);
    parent.current = parentOrigin();
    tell('ready');
    paint();
    let was = who();
    const unwatch = account?.watch(() => {
      const now = who();
      if (now === was) return;
      was = now;
      say({ type: 'who', who: now });
    });
    return () => {
      window.removeEventListener('message', onMessage);
      window.removeEventListener('storage', quiet, true);
      point.stop();
      unwatch?.();
      painting.current();
    };
  }, [router, account, paint]);

  React.useEffect(() => {
    if (window.parent !== window && parent.current) {
      window.parent.postMessage({ source: 'studio-app', type: 'route', path: here(), who: whoNow.current() }, parent.current);
      paint();
    }
  }, [pathname, paint]);

  React.useEffect(() => { applyPart(window.parent !== window && !!parentOrigin()); }, [pathname]);

  return null;
}
