import type { Metadata } from 'next';
import { Suspense } from 'react';
import { OfficeVoucherView } from '@/app-gen/views/pages/office-voucher';

export const metadata: Metadata = { title: "Voucher" };

export default async function Page({ params }: { params: Promise<Record<string, string>> }) {
  return (
    <Suspense>
      <OfficeVoucherView params={await params} />
    </Suspense>
  );
}
