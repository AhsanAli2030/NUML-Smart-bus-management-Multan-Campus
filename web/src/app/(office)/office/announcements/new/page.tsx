import type { Metadata } from 'next';
import { Suspense } from 'react';
import { OfficeAnnouncementFormView } from '@/app-gen/views/pages/office-announcement-form';

export const metadata: Metadata = { title: "New announcement" };

export default async function Page({ params }: { params: Promise<Record<string, string>> }) {
  return (
    <Suspense>
      <OfficeAnnouncementFormView params={await params} />
    </Suspense>
  );
}
