import * as React from 'react';
import { ViewLink } from '@/appkit/view-runtime';
import { Crest } from '@/portal/brand';

export function NotFoundView() {
  return (
    <section className="mx-auto grid max-w-xl justify-items-center gap-4 px-4 py-20 text-center sm:px-6 sm:py-28">
      <Crest size={72} priority />
      <h1 className="text-2xl font-semibold tracking-tight">Page not found</h1>
      <p className="text-[0.9375rem] leading-relaxed text-muted-foreground">The address may be mistyped, or the page has moved.</p>
      <ViewLink href="/" className="pt-btn mt-2">
        Go to the portal
      </ViewLink>
    </section>
  );
}
