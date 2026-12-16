'use client';

import * as React from 'react';
import { PageLoading, PageProblem, usePage, useSave, useViewForm, type ViewCtx } from '@/appkit/view-runtime';
import { ElFormFields } from '@/appkit/el-field';
import { ElPageHeader } from '@/appkit/el-header';

export function StudentContactNewView({ params }: { params: Record<string, string> }) {
  const v = usePage('student-contact-new', params);
  if (v.loading) return <PageLoading />;
  if (v.error) return <PageProblem error={v.error} />;
  return (
    <div className="pt-page">
      <ElPageHeader v={v} title={'Add an emergency contact'} back={{ to: '/my/contacts', label: 'Emergency contacts' }} size={'sm'} variant="standard" studio="pages/student-contact-new/view/0" />
      <div data-studio="pages/student-contact-new/view/2" className="pt-form">
        <NewEmergencyContact_1 v={v} />
        <aside data-studio="pages/student-contact-new/view/2/children/1" className="pt-help">
          <p data-studio="pages/student-contact-new/view/2/children/1/children/0" className="pt-h2">
            {'What happens next'}
          </p>
          <p data-studio="pages/student-contact-new/view/2/children/1/children/1">{'The office sees this contact on your profile and calls them if there is an emergency on your route.'}</p>
          <p data-studio="pages/student-contact-new/view/2/children/1/children/2">{"Have the person's mobile number ready; an alternate number is optional."}</p>
        </aside>
      </div>
    </div>
  );
}

function NewEmergencyContact_1({ v }: { v: ViewCtx }) {
  const save = useSave('EmergencyContact');
  const f = useViewForm({
    required: { name: 'Name', relationship: 'Relationship', phone: 'Phone' },
    submit: (x) => save.save(null, { name: x.name, relationship: x.relationship, phone: x.phone, altPhone: x.altPhone }),
    say: save.wording,
    done: { href: '/my/contacts', toast: 'Contact saved' },
  });
  return (
    <form className="pt-card pt-pad" onSubmit={f.submit} noValidate data-cc-create="EmergencyContact" data-studio="pages/student-contact-new/view/2/children/0">
      <ElFormFields
        v={v}
        form={f}
        fields={[
          { name: 'name', kind: 'string', label: 'Name', required: true },
          { name: 'relationship', kind: 'string', label: 'Relationship', required: true },
          { name: 'phone', kind: 'string', label: 'Phone', required: true, field: { name: 'phone', type: 'string', kind: 'phone', entity: 'EmergencyContact', label: 'Phone' } },
          { name: 'altPhone', kind: 'string', label: 'Other phone', field: { name: 'altPhone', type: 'string', kind: 'phone', entity: 'EmergencyContact', label: 'Other phone' } },
        ]}
        submit={'Save contact'}
      />
    </form>
  );
}
