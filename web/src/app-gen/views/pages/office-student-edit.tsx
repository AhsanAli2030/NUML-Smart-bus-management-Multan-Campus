'use client';

import * as React from 'react';
import { BlockView, PageLoading, PageProblem, usePage } from '@/appkit/view-runtime';
import { ElPageHeader } from '@/appkit/el-header';

export function OfficeStudentEditView({ params }: { params: Record<string, string> }) {
  const v = usePage('office-student-edit', params);
  if (v.loading) return <PageLoading />;
  if (v.error) return <PageProblem error={v.error} />;
  return (
    <div className="pt-page">
      <ElPageHeader
        v={v}
        title={'Edit student'}
        lead={"Correct a student's details."}
        back={{ to: '/office/students', label: 'Students' }}
        size={'sm'}
        variant="standard"
        studio="pages/office-student-edit/view/0"
      />
      <div className="pt-form">
        <div data-studio="pages/office-student-edit/view/1/children/1" className="min-w-0">
          <BlockView v={v} index={0} />
        </div>
        <aside className="pt-help">{'Once saved it is in Students, and can be changed there at any time.'}</aside>
      </div>
    </div>
  );
}
