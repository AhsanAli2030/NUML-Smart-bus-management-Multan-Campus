import type { Metadata } from 'next';
import { Suspense } from 'react';
import { Gate } from '@/appkit';
import { HeadPerformanceView } from '@/app-gen/views/pages/head-performance';

export const metadata: Metadata = { title: "Performance" };

export default async function Page({ params }: { params: Promise<Record<string, string>> }) {
  return (
    <Suspense>
      <Gate roles={["TRANSPORT_HEAD"]}>
        <HeadPerformanceView params={await params} />
      </Gate>
    </Suspense>
  );
}
