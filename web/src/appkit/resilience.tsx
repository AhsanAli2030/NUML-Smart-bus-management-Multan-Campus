'use client';

import * as React from 'react';
import Link from 'next/link';
import { RotateCcw, WifiOff } from 'lucide-react';
import { Crest } from '@/portal/brand';
import { t } from './text';

export function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  React.useEffect(() => {
    console.error('[page]', error);
  }, [error]);
  return (
    <main className="mx-auto flex min-h-[70vh] w-full max-w-xl flex-col items-start justify-center gap-4 px-6 py-16">
      <Crest size={64} />
      <p className="text-sm font-medium text-danger">{t('error.page.eyebrow')}</p>
      <h1 className="text-2xl font-semibold tracking-tight text-foreground">{t('error.page.title')}</h1>
      <p className="text-base text-muted-foreground">{t('error.page.text')}</p>
      {error.digest ? <p className="font-mono text-xs text-muted-foreground">{t('error.page.reference', { ref: error.digest })}</p> : null}
      <div className="mt-2 flex flex-wrap gap-3">
        <button type="button" onClick={reset} className="ds-shape inline-flex h-10 items-center gap-2 rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
          <RotateCcw aria-hidden className="size-4" />
          {t('error.page.retry')}
        </button>
        <Link href="/" className="ds-shape inline-flex h-10 items-center rounded-lg border border-border px-4 text-sm font-medium text-foreground transition hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          {t('error.page.home')}
        </Link>
      </div>
    </main>
  );
}

export function OfflineBanner() {
  const [offline, setOffline] = React.useState(false);
  React.useEffect(() => {
    const update = () => setOffline(!navigator.onLine);
    update();
    window.addEventListener('online', update);
    window.addEventListener('offline', update);
    return () => {
      window.removeEventListener('online', update);
      window.removeEventListener('offline', update);
    };
  }, []);
  if (!offline) return null;
  return (
    <div role="status" aria-live="polite" className="fixed inset-x-0 bottom-0 z-[60] flex justify-center p-3 print:hidden">
      <p className="inline-flex items-center gap-2 rounded-full border border-border bg-foreground px-4 py-2 text-sm font-medium text-background shadow-lg">
        <WifiOff aria-hidden className="size-4" />
        {t('offline.banner')}
      </p>
    </div>
  );
}

export function PageSkeleton() {
  return (
    <div aria-busy role="status" aria-label={t('page.loading')} className="relative"><div aria-hidden className="pt-page">
      <div className="grid gap-3">
        <div className="pt-skeleton h-3 w-24" />
        <div className="pt-skeleton h-9 w-2/3 max-w-md" />
        <div className="pt-skeleton h-4 w-1/2 max-w-sm" />
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="pt-skeleton h-28" />
        ))}
      </div>
      <div className="pt-skeleton h-72" />
      </div>
      <div className="absolute inset-x-0 top-0 grid h-[min(70svh,34rem)] place-items-center">
        <div className="pt-card grid justify-items-center gap-4 px-10 py-7">
          <Crest size={56} priority />
          <span className="pt-loader-bar" aria-hidden />
          <span className="text-sm text-muted-foreground">{t('page.loading')}</span>
        </div>
      </div>
    </div>
  );
}
