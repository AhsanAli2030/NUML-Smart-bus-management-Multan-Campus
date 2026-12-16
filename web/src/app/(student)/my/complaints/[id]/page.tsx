import { Suspense } from 'react';
import { StudentComplaintView } from '@/app-gen/views/pages/student-complaint';

export default async function Page({ params }: { params: Promise<Record<string, string>> }) {
  return (
    <Suspense>
      <StudentComplaintView params={await params} />
    </Suspense>
  );
}
