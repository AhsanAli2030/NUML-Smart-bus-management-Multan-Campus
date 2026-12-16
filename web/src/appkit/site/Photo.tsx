'use client';

import Image, { type ImageLoaderProps } from 'next/image';
import { useEffect, useState, type CSSProperties } from 'react';
import { assets } from '@/appkit/site-config';
import { cn } from './cn';
import { aspectRatio } from './internal/aspect';

function unsplashLoader({ src, width }: ImageLoaderProps) {
  return `${src}?auto=format&fit=crop&w=${width}&q=72`;
}

const FIT_THE_BOX = 'auto, 100vw';

interface Source {
  url: string;
  isUnsplash?: boolean;
  unoptimized?: boolean;
  alt?: string;
  width?: number;
  height?: number;
  isLogo?: boolean;
}

function fromPath(path: string): Source | null {
  if (path.startsWith('/') && !path.startsWith('//')) {
    const isSvg = /\.svg($|[?#])/i.test(path);
    return { url: path, unoptimized: isSvg, isLogo: isSvg };
  }
  if (/^https?:\/\//.test(path)) return { url: path, unoptimized: true };
  return null;
}

function resolveSource(src: unknown): Source | null {
  if (typeof src !== 'string' || !src) return null;
  if (src.startsWith('unsplash:')) {
    const id = src.slice('unsplash:'.length).replace(/^photo-/, '');
    return /^[A-Za-z0-9_-]{6,}$/.test(id) ? { url: `https://images.unsplash.com/photo-${id}`, isUnsplash: true } : null;
  }
  if (src.startsWith('asset:')) {
    const key = src.slice('asset:'.length);
    const asset = Object.hasOwn(assets, key) ? assets[key] : undefined;
    const source = asset?.src ? fromPath(asset.src) : null;
    return source && asset ? { ...source, alt: asset.alt, width: asset.width, height: asset.height, isLogo: source.isLogo || asset.kind === 'logo' } : null;
  }
  return fromPath(src);
}

export interface PhotoProps {
  src: string;
  alt?: string;
  aspect?: string;
  fill?: boolean;
  width?: number;
  height?: number;
  sizes?: string;
  priority?: boolean;
  position?: string;
  className?: string;
  imgClassName?: string;
}

export function Photo({ src, alt, aspect, fill, width, height, sizes, priority, position, className, imgClassName }: PhotoProps) {
  const [failed, setFailed] = useState(false);
  const source = resolveSource(src);
  const label = alt ?? source?.alt ?? '';

  useEffect(() => setFailed(false), [src]);

  const w = width ?? (aspect ? undefined : source?.width);
  const h = height ?? (aspect ? undefined : source?.height);
  const sized = !fill && !aspect && Boolean(w && h);
  const box = (fill ? {} : sized ? { aspectRatio: `${w} / ${h}`, '--photo-width': `${w}px` } : { aspectRatio: aspectRatio(aspect) }) as CSSProperties;

  const boxClass = cn(
    'block',
    fill ? 'absolute inset-0' : 'relative w-full',
    sized && 'max-w-[var(--photo-width)]',
    source?.isLogo ? '' : 'overflow-hidden bg-card',
    className,
  );

  if (!source || failed) {
    return (
      <span
        role={label ? 'img' : undefined}
        aria-label={label || undefined}
        aria-hidden={label ? undefined : true}
        className={cn(boxClass, 'flex items-center justify-center overflow-hidden bg-card p-4 text-center text-sm text-muted-foreground')}
        style={box}
      >
        {label}
      </span>
    );
  }

  const shared = {
    src: source.url,
    alt: label,
    loader: source.isUnsplash ? unsplashLoader : undefined,
    unoptimized: source.unoptimized,
    preload: priority || undefined,
    fetchPriority: priority ? ('high' as const) : undefined,
    onError: () => setFailed(true),
    style: position ? { objectPosition: position } : undefined,
  };

  return (
    <span className={boxClass} style={box}>
      {sized ? (
        <Image {...shared} width={w} height={h} sizes={sizes} className={cn('block h-auto w-full', imgClassName)} />
      ) : (
        <Image {...shared} fill sizes={sizes ?? (priority ? '100vw' : FIT_THE_BOX)} className={cn(source.isLogo ? 'object-contain' : 'object-cover', imgClassName)} />
      )}
    </span>
  );
}
