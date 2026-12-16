'use client';

import * as React from 'react';
import type { Point } from './tracking/geo';

export type Permission = 'unknown' | 'prompt' | 'granted' | 'denied';

export interface Fix {
  at: Point;
  accuracy: number;
  speed?: number;
  recordedAt: number;
}

const SAY: Record<number, string> = {
  1: 'Location permission is blocked. Allow it for this site in your browser settings, then try again.',
  2: 'This phone cannot find its position right now. Turn on Location or move outdoors.',
  3: 'The phone took too long to answer. Try again in an open area.',
};

const QUIET = 15_000;

export function usePhoneLocation(onFix?: (fix: Fix) => void) {
  const [support, setSupport] = React.useState<'checking' | 'ready' | 'insecure' | 'missing'>('checking');
  const [permission, setPermission] = React.useState<Permission>('unknown');
  const [on, setOn] = React.useState(false);
  const [fix, setFix] = React.useState<Fix>();
  const [problem, setProblem] = React.useState<string>();
  const watch = React.useRef<number | null>(null);
  const pulse = React.useRef<ReturnType<typeof setInterval> | null>(null);
  const heard = React.useRef(0);
  const tell = React.useRef(onFix);
  React.useEffect(() => {
    tell.current = onFix;
  }, [onFix]);

  React.useEffect(() => {
    setSupport(!window.isSecureContext ? 'insecure' : 'geolocation' in navigator ? 'ready' : 'missing');
    let status: PermissionStatus | undefined;
    const read = () => status && setPermission(status.state as Permission);
    void navigator.permissions
      ?.query({ name: 'geolocation' })
      .then((s) => {
        status = s;
        read();
        s.addEventListener('change', read);
      })
      .catch(() => undefined);
    return () => status?.removeEventListener('change', read);
  }, []);

  const clear = React.useCallback(() => {
    if (watch.current !== null) navigator.geolocation.clearWatch(watch.current);
    if (pulse.current) clearInterval(pulse.current);
    watch.current = null;
    pulse.current = null;
  }, []);

  const stop = React.useCallback(() => {
    clear();
    setOn(false);
  }, [clear]);

  const start = React.useCallback(() => {
    if (watch.current !== null) return;
    setProblem(undefined);
    setOn(true);
    heard.current = Date.now();
    const good = (p: GeolocationPosition) => {
      heard.current = Date.now();
      const next: Fix = {
        at: { lat: p.coords.latitude, lng: p.coords.longitude },
        accuracy: p.coords.accuracy,
        speed: p.coords.speed === null || Number.isNaN(p.coords.speed) || p.coords.speed < 0 ? undefined : p.coords.speed * 3.6,
        recordedAt: p.timestamp,
      };
      setProblem(undefined);
      setPermission('granted');
      setFix(next);
      tell.current?.(next);
    };
    const failed = (err: GeolocationPositionError) => {
      setProblem(SAY[err.code] ?? 'The location could not be read.');
      if (err.code !== 1) return;
      setPermission('denied');
      stop();
    };
    const options = { enableHighAccuracy: true, maximumAge: 0, timeout: 20_000 };
    watch.current = navigator.geolocation.watchPosition(good, failed, options);
    pulse.current = setInterval(() => {
      if (Date.now() - heard.current < QUIET) return;
      heard.current = Date.now();
      navigator.geolocation.getCurrentPosition(good, failed, options);
    }, 5_000);
  }, [stop]);

  React.useEffect(() => clear, [clear]);

  return { support, permission, on, fix, problem, start, stop };
}
