import Image from 'next/image';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export const UNIVERSITY = 'National University of Modern Languages';
export const SYSTEM = 'Smart Bus Management System';
export const CAMPUS = 'Multan Campus';
export const UNIVERSITY_SITE = 'https://www.numl.edu.pk/';
export const CAMPUS_SITE = 'https://www.numl.edu.pk/multan';

export function Crest({ size = 44, className, priority }: { size?: number; className?: string; priority?: boolean }) {
  return (
    <Image
      src="/brand/numl-crest.png"
      alt="NUML crest"
      width={size}
      height={size}
      priority={priority}
      unoptimized
      className={cn('shrink-0 rounded-full bg-white', className)}
      style={{ width: size, height: size }}
    />
  );
}

export function BrandLockup({ href = '/', tone = 'ink', size = 'md', compact, className }: { href?: string; tone?: 'ink' | 'light'; size?: 'md' | 'lg'; compact?: boolean; className?: string }) {
  const light = tone === 'light';
  return (
    <Link href={href} aria-label={`NUML ${SYSTEM}, ${CAMPUS}`} className={cn('flex min-w-0 items-center gap-3 rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring', className)}>
      <Crest size={size === 'lg' ? 56 : 42} priority />
      {compact ? null : (
        <span className="grid min-w-0 leading-tight">
          <span className={cn('truncate font-[family-name:var(--font-heading)] font-semibold', size === 'lg' ? 'text-base sm:text-lg' : 'text-[0.9375rem]', light ? 'text-white' : 'text-foreground')}>
            {size === 'lg' ? (
              <>
                <span className="max-sm:hidden">{UNIVERSITY}</span>
                <span className="sm:hidden">NUML {CAMPUS}</span>
              </>
            ) : (
              'NUML Multan'
            )}
          </span>
          <span className={cn('truncate', size === 'lg' ? 'text-[0.8125rem] sm:text-sm' : 'text-xs', light ? 'text-[#cfdbe8]' : 'text-muted-foreground')}>
            {size === 'lg' ? (
              <>
                <span className="max-sm:hidden">{`${SYSTEM}, ${CAMPUS}`}</span>
                <span className="sm:hidden">{SYSTEM}</span>
              </>
            ) : (
              'Smart Bus System'
            )}
          </span>
        </span>
      )}
    </Link>
  );
}

export function BrandLoader({ label = 'Loading', className }: { label?: string; className?: string }) {
  return (
    <div role="status" aria-live="polite" className={cn('grid place-items-center gap-4 py-16', className)}>
      <Crest size={60} />
      <span className="pt-loader-bar" aria-hidden />
      <span className="text-sm text-muted-foreground">{label}</span>
    </div>
  );
}
