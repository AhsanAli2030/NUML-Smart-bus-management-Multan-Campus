import { Suspense } from 'react';
import { StudentApplicationView } from '@/app-gen/views/pages/student-application';

export default async function Page({ params }: { params: Promise<Record<string, string>> }) {
  return (
    <Suspense>
      <StudentApplicationView params={await params} />
    </Suspense>
  );
}
