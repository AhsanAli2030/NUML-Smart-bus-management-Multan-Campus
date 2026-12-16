'use client';

import * as React from 'react';
import { PageLoading, PageProblem, ViewLink, usePage, useSave, useViewForm, type ViewCtx } from '@/appkit/view-runtime';
import { ElField } from '@/appkit/el-field';
import { ElPageHeader } from '@/appkit/el-header';
import { ElUpload } from '@/appkit/el-upload';

export function StudentComplaintNewView({ params }: { params: Record<string, string> }) {
  const v = usePage('student-complaint-new', params);
  if (v.loading) return <PageLoading />;
  if (v.error) return <PageProblem error={v.error} />;
  return (
    <div className="pt-page">
      <ElPageHeader
        v={v}
        title={'File a complaint'}
        lead={'Tell the transport office what went wrong.'}
        back={{ to: '/my/complaints', label: 'My complaints' }}
        size={'sm'}
        variant="standard"
        studio="pages/student-complaint-new/view/0"
      />
      <div data-studio="pages/student-complaint-new/view/2" className="pt-form">
        <NewComplaint_1 v={v} />
        <aside data-studio="pages/student-complaint-new/view/2/children/1" className="pt-help">
          <p data-studio="pages/student-complaint-new/view/2/children/1/children/0" className="pt-h2">
            {'What happens next'}
          </p>
          <p data-studio="pages/student-complaint-new/view/2/children/1/children/1">{'The office takes your complaint on and you get a notification.'}</p>
          <p data-studio="pages/student-complaint-new/view/2/children/1/children/2">{"When it is resolved you will see the office's note on the complaint."}</p>
          <p data-studio="pages/student-complaint-new/view/2/children/1/children/3">{'A photo of the problem helps the office act faster.'}</p>
        </aside>
      </div>
    </div>
  );
}

function NewComplaint_1({ v }: { v: ViewCtx }) {
  const save = useSave('Complaint');
  const f = useViewForm({
    required: { subject: 'Subject', description: 'Description' },
    submit: (x) => save.save(null, { subject: x.subject, description: x.description, attachment: x.attachment }),
    say: save.wording,
    done: { href: '/my/complaints', toast: 'Complaint filed. The office will take it from here.' },
  });
  return (
    <form onSubmit={f.submit} noValidate data-cc-create="Complaint" data-studio="pages/student-complaint-new/view/2/children/0" className="pt-card pt-pad grid gap-6">
      <section data-studio="pages/student-complaint-new/view/2/children/0/children/0" className="grid gap-4">
        <h2 data-studio="pages/student-complaint-new/view/2/children/0/children/0/children/0" className="pt-h2">
          {'What went wrong?'}
        </h2>
        <ElField
          v={v}
          form={f}
          info={{ name: 'subject', kind: 'string', label: 'Subject', required: true, placeholder: 'Bus 3 was 40 minutes late on Monday' }}
          studio="pages/student-complaint-new/view/2/children/0/children/0/children/1"
        />
        <ElField
          v={v}
          form={f}
          info={{ name: 'description', kind: 'text', label: 'What happened', required: true, type: 'textarea', rows: 6 }}
          studio="pages/student-complaint-new/view/2/children/0/children/0/children/2"
        />
      </section>
      <section data-studio="pages/student-complaint-new/view/2/children/0/children/1" className="grid gap-4 border-t border-border pt-6">
        <h2 data-studio="pages/student-complaint-new/view/2/children/0/children/1/children/0" className="pt-h2">
          {'Add evidence (optional)'}
        </h2>
        <ElUpload
          v={v}
              entity="Complaint"
          name={'attachment'}
          accept={'any'}
          label={'Photo or file'}
          hint={'A photo, screenshot or PDF helps the office look into it.'}
          form={f}
          studio="pages/student-complaint-new/view/2/children/0/children/1/children/1"
        />
      </section>
      {f.error ? (
        <p role="alert" data-studio="pages/student-complaint-new/view/2/children/0/children/2" className="rounded-lg border border-danger/30 bg-danger-soft px-4 py-3 text-sm font-medium text-danger">
          {f.error}
        </p>
      ) : null}
      <div data-studio="pages/student-complaint-new/view/2/children/0/children/3" className="flex items-center gap-4">
        <button type="submit" disabled={f.pending} aria-busy={f.pending} data-studio="pages/student-complaint-new/view/2/children/0/children/3/children/0" className="pt-btn" data-slot="button">
          {f.pending ? 'Sending' : <>{'Send complaint'}</>}
        </button>
        <ViewLink href={'/my/complaints'} studio="pages/student-complaint-new/view/2/children/0/children/3/children/1" className="pt-link">
          {'Cancel'}
        </ViewLink>
      </div>
    </form>
  );
}
