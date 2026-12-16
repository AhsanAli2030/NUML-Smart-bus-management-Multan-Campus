import type { Metadata } from 'next';
import { Suspense } from 'react';
import { StudentTrackView } from '@/app-gen/views/pages/student-track';

export const metadata: Metadata = { title: "Track my bus" };

export default async function Page({ params }: { params: Promise<Record<string, string>> }) {
  return (
    <Suspense>
      <StudentTrackView params={await params} />
    </Suspense>
  );
}
