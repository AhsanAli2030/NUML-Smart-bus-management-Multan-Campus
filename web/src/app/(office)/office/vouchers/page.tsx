import type { Metadata } from 'next';
import { Suspense } from 'react';
import { OfficeVouchersView } from '@/app-gen/views/pages/office-vouchers';

export const metadata: Metadata = { title: "Fee vouchers" };

export default async function Page({ params }: { params: Promise<Record<string, string>> }) {
  return (
    <Suspense>
      <OfficeVouchersView params={await params} />
    </Suspense>
  );
}
