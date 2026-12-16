'use client';

import * as React from 'react';
import { SurfaceGuard, useBare } from '@/appkit/view-runtime';
import { SiteFooter, SiteHeader } from '@/portal/site';

export function EntryChrome({ children }: { children: React.ReactNode }) {
  const bare = useBare();
  return (
    <SurfaceGuard surface="entry">
      {bare ? (
        children
      ) : (
        <div className="flex min-h-svh flex-col bg-background">
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </div>
      )}
    </SurfaceGuard>
  );
}
