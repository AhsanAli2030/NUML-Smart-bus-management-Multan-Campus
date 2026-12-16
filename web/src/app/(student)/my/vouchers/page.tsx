import type { Metadata } from 'next';
import { Suspense } from 'react';
import { StudentVouchersView } from '@/app-gen/views/pages/student-vouchers';

export const metadata: Metadata = { title: "My fee vouchers" };

export default async function Page({ params }: { params: Promise<Record<string, string>> }) {
  return (
    <Suspense>
      <StudentVouchersView params={await params} />
    </Suspense>
  );
}
