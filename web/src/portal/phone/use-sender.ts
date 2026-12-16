'use client';

import * as React from 'react';
import { tracking, TrackingError, type PointOut } from '../tracking/api';
import { usePhoneLocation, type Fix } from '../use-phone-location';

const EVERY = 5_000;
const KEEP = 3_000;
const BATCH = 100;

export type SendState = 'idle' | 'sending' | 'waiting' | 'refused';

function read(key: string): PointOut[] {
  try {
    const kept = JSON.parse(window.localStorage.getItem(key) ?? '[]');
    return Array.isArray(kept) ? kept : [];
  } catch {
    return [];
  }
}

function write(key: string, points: PointOut[]) {
  try {
    if (points.length) window.localStorage.setItem(key, JSON.stringify(points));
    else window.localStorage.removeItem(key);
  } catch {
    return;
  }
}

/** Reads this phone's GPS and sends it every few seconds. What cannot be sent yet is kept on the phone and sent later. */
export function usePhoneSender({ id, token }: { id: string; token?: string }) {
  const queueKey = `numl-track-queue-${id}`;
  const onKey = `numl-track-on-${id}`;
  const queue = React.useRef<PointOut[]>([]);
  const busy = React.useRef(false);
  const lock = React.useRef<WakeLockSentinel | null>(null);
  const [state, setState] = React.useState<SendState>('idle');
  const [waiting, setWaiting] = React.useState(0);
  const [sentAt, setSentAt] = React.useState<number>();
  const [reason, setReason] = React.useState<string>();
  const [awake, setAwake] = React.useState(false);
  const [paused, setPaused] = React.useState(false);

  const take = React.useCallback(
    (fix: Fix) => {
      const last = queue.current.at(-1);
      if (last && fix.recordedAt - last.at < 2_000) return;
      queue.current.push({ lat: fix.at.lat, lng: fix.at.lng, accuracy: Math.round(fix.accuracy), speed: fix.speed === undefined ? null : Math.round(fix.speed * 10) / 10, at: Math.round(fix.recordedAt) });
      if (queue.current.length > KEEP) queue.current.splice(0, queue.current.length - KEEP);
      setWaiting(queue.current.length);
      write(queueKey, queue.current);
    },
    [queueKey],
  );
  const phone = usePhoneLocation(take);
  const { on, stop: stopReading, start: startReading, support, permission } = phone;

  const flush = React.useCallback(async () => {
    if (busy.current || !queue.current.length) return;
    busy.current = true;
    try {
      while (queue.current.length) {
        const part = queue.current.slice(0, BATCH);
        await tracking.send(part, token);
        queue.current.splice(0, part.length);
        write(queueKey, queue.current);
        setWaiting(queue.current.length);
        setSentAt(Date.now());
        setState('sending');
        setReason(undefined);
      }
    } catch (err) {
      const status = err instanceof TrackingError ? err.status : 0;
      if ([401, 403, 409].includes(status)) {
        setState('refused');
        setReason((err as Error).message);
        stopReading();
        window.localStorage.removeItem(onKey);
      } else if (status === 400) {
        queue.current.splice(0, Math.min(BATCH, queue.current.length));
        write(queueKey, queue.current);
      } else setState('waiting');
    } finally {
      busy.current = false;
    }
  }, [token, queueKey, onKey, stopReading]);

  const wake = React.useCallback(async () => {
    if (!('wakeLock' in navigator) || document.visibilityState !== 'visible') return;
    try {
      lock.current = await navigator.wakeLock.request('screen');
      setAwake(true);
      lock.current.addEventListener('release', () => setAwake(false));
    } catch {
      setAwake(false);
    }
  }, []);

  React.useEffect(() => {
    queue.current = read(queueKey);
    setWaiting(queue.current.length);
  }, [queueKey]);

  React.useEffect(() => {
    if (!on) return;
    const timer = setInterval(() => void flush(), EVERY);
    const soon = setTimeout(() => void flush(), 1_200);
    const back = () => void flush();
    const seen = () => {
      if (document.visibilityState === 'hidden') return setPaused(true);
      void wake();
      void flush();
    };
    void wake();
    window.addEventListener('online', back);
    document.addEventListener('visibilitychange', seen);
    return () => {
      clearInterval(timer);
      clearTimeout(soon);
      window.removeEventListener('online', back);
      document.removeEventListener('visibilitychange', seen);
      void lock.current?.release().catch(() => undefined);
      lock.current = null;
    };
  }, [on, flush, wake]);

  const start = React.useCallback(() => {
    setState('idle');
    setReason(undefined);
    setPaused(false);
    try {
      window.localStorage.setItem(onKey, '1');
    } catch {
      setPaused(false);
    }
    startReading();
  }, [onKey, startReading]);

  const stop = React.useCallback(() => {
    stopReading();
    void flush();
    window.localStorage.removeItem(onKey);
    setState('idle');
    setPaused(false);
  }, [stopReading, flush, onKey]);

  React.useEffect(() => {
    if (on || support !== 'ready' || permission !== 'granted' || state === 'refused') return;
    if (window.localStorage.getItem(onKey) === '1') startReading();
  }, [on, support, permission, state, onKey, startReading]);

  return { ...phone, start, stop, state, waiting, sentAt, reason, awake, paused };
}
