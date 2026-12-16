import type { Metadata } from 'next';
import { Suspense } from 'react';
import { OfficeTripReplayView } from '@/app-gen/views/pages/office-trip-replay';

export const metadata: Metadata = { title: "Trip replay" };

export default async function Page({ params }: { params: Promise<Record<string, string>> }) {
  return (
    <Suspense>
      <OfficeTripReplayView params={await params} />
    </Suspense>
  );
}
