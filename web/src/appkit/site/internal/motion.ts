'use client';

import { useCallback, useEffect, useState, useSyncExternalStore, type AriaAttributes, type HTMLAttributes, type RefObject } from 'react';
import { site } from '@/appkit/site-config';

export const EASE = [0.2, 0.7, 0.2, 1] as const;

export const FOLLOW = { stiffness: 170, damping: 26, mass: 0.6 } as const;

const FEELS = {
  calm: { duration: 1.1, distance: 14, stagger: 0.1, split: 0.05 },
  editorial: { duration: 0.9, distance: 24, stagger: 0.08, split: 0.045 },
  kinetic: { duration: 0.7, distance: 40, stagger: 0.06, split: 0.03 },
} as const;

export const feel = FEELS[site.motion?.personality] ?? FEELS.editorial;

export function useMediaQuery(query: string): boolean {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const list = window.matchMedia(query);
      list.addEventListener('change', onChange);
      return () => list.removeEventListener('change', onChange);
    },
    [query],
  );
  return useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => false);
}

export const useReducedMotion = () => useMediaQuery('(prefers-reduced-motion: reduce)');

export function observeViewport(callback: IntersectionObserverCallback, options: IntersectionObserverInit = {}): IntersectionObserver {
  try {
    return new IntersectionObserver(callback, { root: document, ...options });
  } catch {
    return new IntersectionObserver(callback, options);
  }
}

export function useEntered(ref: RefObject<Element | null>, { once = true, amount = 0.2 }: { once?: boolean; amount?: number } = {}): boolean {
  const [entered, setEntered] = useState(false);
  const threshold = Math.min(Math.max(amount, 0), 1);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setEntered(true);
      return;
    }
    const seen = { amount: false, position: false };
    const observers: IntersectionObserver[] = [];
    const stop = () => observers.forEach((o) => o.disconnect());
    const update = () => {
      const inView = seen.amount || seen.position;
      setEntered(inView);
      if (inView && once) stop();
    };
    observers.push(
      observeViewport(
        ([entry]) => {
          seen.amount = entry.isIntersecting && entry.intersectionRatio >= threshold - 0.01;
          update();
        },
        { threshold },
      ),
      observeViewport(
        ([entry]) => {
          seen.position = entry.isIntersecting;
          update();
        },
        { rootMargin: '0px 0px -35% 0px' },
      ),
    );
    observers.forEach((o) => o.observe(el));
    return stop;
  }, [ref, once, threshold]);

  return entered;
}

export type KitTag =
  | 'div' | 'span' | 'section' | 'article' | 'aside' | 'header' | 'footer' | 'nav' | 'main' | 'address'
  | 'figure' | 'figcaption' | 'blockquote' | 'p' | 'ul' | 'ol' | 'li' | 'dl' | 'dt' | 'dd'
  | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'strong' | 'em' | 'time' | 'tbody' | 'tr';

export const inlineTags = new Set<KitTag>(['span', 'strong', 'em', 'time']);

export type PassThrough = Pick<HTMLAttributes<HTMLElement>, 'id' | 'style' | 'title' | 'role' | 'lang' | 'dir' | 'tabIndex'> & AriaAttributes;
