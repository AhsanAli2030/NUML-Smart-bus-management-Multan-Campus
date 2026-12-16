'use client';

import * as React from 'react';
import { useQueryClient, type QueryClient } from '@tanstack/react-query';
import { useAuthStore } from '@/lib/stores';

export interface LiveMessage {
  type: string;
  topic: string;
  data: any;
}
export type LiveStatus = 'off' | 'connecting' | 'open' | 'down';
type Handler = (m: LiveMessage) => void;

const API = () => `${process.env.NEXT_PUBLIC_API_URL ?? ''}/apis/v1`;
const BACKOFF = [1, 2, 5, 10, 30];
const QUIET_MS = 45_000;

let current: LiveStatus = 'off';
let currentConn: string | null = null;
const statusListeners = new Set<() => void>();
const handlers = new Map<string, Set<Handler>>();

function setStatus(s: LiveStatus, conn?: string | null): void {
  current = s;
  if (conn !== undefined) currentConn = conn;
  for (const l of statusListeners) l();
}

export function liveStatus(): LiveStatus {
  return current;
}

export function liveConnId(): string | null {
  return currentConn;
}

export function useLiveStatus(): LiveStatus {
  return React.useSyncExternalStore(
    (fn) => {
      statusListeners.add(fn);
      return () => statusListeners.delete(fn);
    },
    () => current,
    () => 'off',
  );
}

export function useLive(topic: string | null | undefined, handler: Handler): void {
  const ref = React.useRef(handler);
  ref.current = handler;
  React.useEffect(() => {
    if (!topic) return;
    const fn: Handler = (m) => ref.current(m);
    const set = handlers.get(topic) ?? new Set<Handler>();
    set.add(fn);
    handlers.set(topic, set);
    return () => {
      set.delete(fn);
      if (!set.size) handlers.delete(topic);
    };
  }, [topic]);
}

function dispatch(m: LiveMessage): void {
  const call = (key: string) => handlers.get(key)?.forEach((h) => h(m));
  call(m.topic);
  const colon = m.topic.indexOf(':');
  if (colon > 0) call(`${m.topic.slice(0, colon)}:*`);
  call('*');
}

function defaults(qc: QueryClient, m: LiveMessage): void {
  if (m.type === 'resync') {
    void qc.invalidateQueries();
    return;
  }
  if (m.topic === 'notifications') {
    void qc.invalidateQueries({ queryKey: ['unread'] });
    void qc.invalidateQueries({ queryKey: ['notifications'] });
  }
  if (m.type === 'record.changed' && m.data?.entity) {
    void qc.invalidateQueries({ queryKey: ['view', m.data.entity] });
    void qc.invalidateQueries({ queryKey: ['view-stat', m.data.entity] });
    void qc.invalidateQueries({ queryKey: ['attachments', m.data.entity] });
  }
  if (m.topic.startsWith('chat:') || m.type.startsWith('chat.')) void qc.invalidateQueries({ queryKey: ['chat-unread'] });
}

export function LiveProvider({ children }: { children: React.ReactNode }) {
  const signedIn = useAuthStore((s) => s.isAuthenticated);
  const qc = useQueryClient();
  React.useEffect(() => {
    if (!signedIn || typeof window === 'undefined' || typeof EventSource === 'undefined') return;
    let es: EventSource | null = null;
    let last: string | null = null;
    let tries = 0;
    let stopped = false;
    let retry: ReturnType<typeof setTimeout> | undefined;
    let quiet: ReturnType<typeof setTimeout> | undefined;

    const heard = () => {
      if (quiet) clearTimeout(quiet);
      quiet = setTimeout(() => reopen(true), QUIET_MS);
    };
    const connect = () => {
      if (stopped) return;
      setStatus('connecting');
      es = new EventSource(`${API()}/live${last ? `?lastEventId=${encodeURIComponent(last)}` : ''}`, { withCredentials: true });
      heard();
      es.onmessage = (ev) => {
        heard();
        if (ev.lastEventId) last = ev.lastEventId;
        let m: LiveMessage;
        try {
          m = JSON.parse(ev.data);
        } catch {
          return;
        }
        if (m.type === 'ping') return;
        if (m.type === 'hello') {
          tries = 0;
          setStatus('open', m.data?.connId ?? null);
        }
        defaults(qc, m);
        dispatch(m);
      };
      es.onerror = () => reopen(false);
    };
    const reopen = (now: boolean) => {
      es?.close();
      es = null;
      if (stopped) return;
      setStatus('down', null);
      if (retry) clearTimeout(retry);
      const wait = now ? 0 : BACKOFF[Math.min(tries, BACKOFF.length - 1)] * 1000 + Math.random() * 500;
      tries++;
      retry = setTimeout(async () => {
        await fetch(`${API()}/auth/refresh`, { method: 'POST', credentials: 'include', headers: { 'Content-Type': 'application/json' } }).catch(() => undefined);
        connect();
      }, wait);
    };
    const onVisible = () => {
      if (document.visibilityState === 'visible' && current === 'down') reopen(true);
    };
    document.addEventListener('visibilitychange', onVisible);
    let settle: ReturnType<typeof setTimeout> | undefined;
    let observer: PerformanceObserver | undefined;
    const started = Date.now();
    const arm = () => {
      if (settle) clearTimeout(settle);
      settle = setTimeout(() => {
        observer?.disconnect();
        connect();
      }, Date.now() - started > 15_000 ? 0 : 1500);
    };
    const begin = () => {
      try {
        observer = new PerformanceObserver(() => arm());
        observer.observe({ type: 'resource', buffered: false });
      } catch {
      }
      arm();
    };
    if (document.readyState === 'complete') begin();
    else window.addEventListener('load', begin, { once: true });
    return () => {
      if (settle) clearTimeout(settle);
      observer?.disconnect();
      window.removeEventListener('load', begin);
      stopped = true;
      document.removeEventListener('visibilitychange', onVisible);
      if (retry) clearTimeout(retry);
      if (quiet) clearTimeout(quiet);
      es?.close();
      setStatus('off', null);
    };
  }, [signedIn, qc]);
  return <>{children}</>;
}

export function pollEvery(seconds: number | undefined): number | false | (() => number) {
  if (!seconds) return false;
  return () => (current === 'open' ? Math.max(seconds, 60) : seconds) * 1000;
}
