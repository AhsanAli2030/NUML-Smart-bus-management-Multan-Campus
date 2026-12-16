const REF = /^unsplash:([A-Za-z0-9_-]+)$/;

export function srcOf(v: unknown): string {
  if (typeof v === 'string') return v;
  if (Array.isArray(v)) return srcOf(v[0]);
  if (v && typeof v === 'object' && typeof (v as { url?: unknown }).url === 'string') return (v as { url: string }).url;
  return '';
}
const CDN = /^https:\/\/images\.unsplash\.com\//;

const DEFAULT_WIDTH = 1600;

export function sizable(value: unknown): boolean {
  const src = srcOf(value);
  return !!src && (REF.test(src) || CDN.test(src));
}

export function imageUrl(value: unknown, width?: number): string {
  const src = srcOf(value);
  if (!src) return '';
  if (src.startsWith('/apis/v1/')) return `${process.env.NEXT_PUBLIC_API_URL ?? ''}${src}`;
  const ref = REF.exec(src);
  if (!ref && (width === undefined || !CDN.test(src))) return src;
  const u = new URL(ref ? `https://images.unsplash.com/photo-${ref[1]}` : src);
  u.searchParams.set('w', String(width ?? DEFAULT_WIDTH));
  u.searchParams.set('auto', 'format');
  u.searchParams.set('fit', 'crop');
  if (!u.searchParams.has('q')) u.searchParams.set('q', '80');
  return u.toString();
}

export function imageSet(value: unknown, width: number): string | undefined {
  const src = srcOf(value);
  if (!sizable(src)) return undefined;
  return [0.5, 1, 1.5, 2].map((k) => `${imageUrl(src, Math.round(width * k))} ${Math.round(width * k)}w`).join(', ');
}
