import { SPEC } from './spec';

export const site = {
  name: SPEC.app.name,
  motion: { personality: 'editorial' as const, smoothScroll: false },
};

export const assets: Record<string, { src: string; kind?: string; alt?: string; width?: number; height?: number }> = {};
