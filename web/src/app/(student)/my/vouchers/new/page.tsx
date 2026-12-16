import type { Metadata } from 'next';
import { Suspense } from 'react';
import { StudentVoucherNewView } from '@/app-gen/views/pages/student-voucher-new';

export const metadata: Metadata = { title: "Upload a voucher" };

export default async function Page({ params }: { params: Promise<Record<string, string>> }) {
  return (
    <Suspense>
      <StudentVoucherNewView params={await params} />
    </Suspense>
  );
}
