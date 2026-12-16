import type { Metadata } from 'next';
import { Suspense } from 'react';
import { NotFoundView } from '@/app-gen/views/pages/_not-found';
import { EntryChrome } from '@/app-gen/views/chrome/entry';

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <Suspense>
      <EntryChrome><NotFoundView /></EntryChrome>
    </Suspense>
  );
}
