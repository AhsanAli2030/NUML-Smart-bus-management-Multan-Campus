'use client';

import * as React from 'react';
import { PageLoading, PageProblem, ViewLink, usePage, useSave, useViewForm, type ViewCtx } from '@/appkit/view-runtime';
import { ElFormFields } from '@/appkit/el-field';
import { ElFileInput } from '@/appkit/el-fileinput';
import { ElPageHeader } from '@/appkit/el-header';

export function StudentProfileEditView({ params }: { params: Record<string, string> }) {
  const v = usePage('student-profile-edit', params);
  if (v.loading) return <PageLoading />;
  if (v.error) return <PageProblem error={v.error} />;
  return (
    <div className="pt-page">
      <ElPageHeader
        v={v}
        title={'Edit my details'}
        lead={'Your student ID and course stay as the office recorded them.'}
        back={{ to: '/my/profile', label: 'My profile' }}
        size={'sm'}
        variant="standard"
        studio="pages/student-profile-edit/view/0"
      />
      <div data-studio="pages/student-profile-edit/view/2" className="pt-form">
        <div data-studio="pages/student-profile-edit/view/2/children/0" className="grid gap-5">
          <section data-studio="pages/student-profile-edit/view/2/children/0/children/0" className="pt-card pt-pad grid gap-4">
            <h2 data-studio="pages/student-profile-edit/view/2/children/0/children/0/children/0" className="pt-h2">
              {'Profile photo'}
            </h2>
            <ElFileInput
              v={v}
              record={v.page.me}
              field={'profilePhoto'}
              label={'Photo'}
              hint={'A clear face photo, saved as soon as you pick it.'}
              variant="avatar"
              entity="Student"
              info={{ name: 'profilePhoto', label: 'Profile photo', type: 'file', kind: 'image', entity: 'Student' }}
              studio="pages/student-profile-edit/view/2/children/0/children/0/children/1"
            />
          </section>
          <section data-studio="pages/student-profile-edit/view/2/children/0/children/1" className="pt-card pt-pad grid gap-4">
            <h2 data-studio="pages/student-profile-edit/view/2/children/0/children/1/children/0" className="pt-h2">
              {'Your details'}
            </h2>
            <EditStudent_1 v={v} />
            <ViewLink href={'/my/profile'} studio="pages/student-profile-edit/view/2/children/0/children/1/children/2" className="pt-link">
              {'Cancel'}
            </ViewLink>
          </section>
        </div>
        <aside data-studio="pages/student-profile-edit/view/2/children/1" className="pt-help">
          <p data-studio="pages/student-profile-edit/view/2/children/1/children/0" className="pt-h2">
            {'Good to know'}
          </p>
          <p data-studio="pages/student-profile-edit/view/2/children/1/children/1">{'Changes show on your profile straight away.'}</p>
          <p data-studio="pages/student-profile-edit/view/2/children/1/children/2">{'To change your name, student ID or programme, ask the transport office.'}</p>
        </aside>
      </div>
    </div>
  );
}

function EditStudent_1({ v }: { v: ViewCtx }) {
  const save = useSave('Student', { edit: true });
  const f = useViewForm({
    required: {},
    submit: (x) => save.save(v.page.me, { phone: x.phone, fatherName: x.fatherName, dateOfBirth: x.dateOfBirth, address: x.address }),
    say: save.wording,
    done: { href: '/my/profile', toast: 'Details saved.' },
    initial: { phone: v.page.me?.phone, fatherName: v.page.me?.fatherName, dateOfBirth: v.page.me?.dateOfBirth, address: v.page.me?.address },
    resetKey: v.page.me?.id,
  });
  return (
    <form onSubmit={f.submit} noValidate data-cc-edit="Student" data-studio="pages/student-profile-edit/view/2/children/0/children/1/children/1">
      <ElFormFields
        v={v}
        form={f}
        fields={[
          { name: 'phone', kind: 'string', label: 'Phone', field: { name: 'phone', type: 'string', kind: 'phone', entity: 'Student', label: 'Phone', recordId: v.page.me?.id } },
          { name: 'fatherName', kind: 'string', label: "Father's name" },
          { name: 'dateOfBirth', kind: 'date', label: 'Date of birth' },
          { name: 'address', kind: 'text', label: 'Address' },
        ]}
        submit={'Save details'}
        columns={2}
      />
    </form>
  );
}
