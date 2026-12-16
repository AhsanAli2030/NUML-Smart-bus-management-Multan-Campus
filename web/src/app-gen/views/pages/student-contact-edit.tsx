'use client';

import * as React from 'react';
import { PageLoading, PageProblem, fmt, usePage, useSave, useViewForm, type ViewCtx } from '@/appkit/view-runtime';
import { ElFormFields } from '@/appkit/el-field';
import { ElPageHeader } from '@/appkit/el-header';

export function StudentContactEditView({ params }: { params: Record<string, string> }) {
  const v = usePage('student-contact-edit', params);
  if (v.loading) return <PageLoading />;
  if (v.error) return <PageProblem error={v.error} />;
  return (
    <div className="pt-page">
      <ElPageHeader
        v={v}
        title={'Edit ' + fmt.text(v.page.c?.name)}
        lead={'Correct the details or switch this contact off.'}
        back={{ to: '/my/contacts', label: 'Emergency contacts' }}
        size={'sm'}
        variant="standard"
        studio="pages/student-contact-edit/view/0"
      />
      <div data-studio="pages/student-contact-edit/view/2" className="pt-form">
        <EditEmergencyContact_1 v={v} />
        <aside data-studio="pages/student-contact-edit/view/2/children/1" className="pt-help">
          <p data-studio="pages/student-contact-edit/view/2/children/1/children/0" className="pt-label">
            {'What happens next'}
          </p>
          <p data-studio="pages/student-contact-edit/view/2/children/1/children/1">{'Changes apply straight away. An inactive contact is kept on file but is not used in an emergency.'}</p>
        </aside>
      </div>
    </div>
  );
}

function EditEmergencyContact_1({ v }: { v: ViewCtx }) {
  const save = useSave('EmergencyContact', { edit: true });
  const f = useViewForm({
    required: { name: 'Name', relationship: 'Relationship', phone: 'Phone' },
    submit: (x) => save.save(v.page.c, { name: x.name, relationship: x.relationship, phone: x.phone, altPhone: x.altPhone, isActive: x.isActive }),
    say: save.wording,
    done: { href: '/my/contacts', toast: 'Contact saved' },
    initial: { name: v.page.c?.name, relationship: v.page.c?.relationship, phone: v.page.c?.phone, altPhone: v.page.c?.altPhone, isActive: v.page.c?.isActive },
    resetKey: v.page.c?.id,
  });
  return (
    <form onSubmit={f.submit} noValidate data-cc-edit="EmergencyContact" data-studio="pages/student-contact-edit/view/2/children/0">
      <ElFormFields
        v={v}
        form={f}
        fields={[
          { name: 'name', kind: 'string', label: 'Name', required: true },
          { name: 'relationship', kind: 'string', label: 'Relationship', required: true },
          {
            name: 'phone',
            kind: 'string',
            label: 'Phone',
            required: true,
            field: { name: 'phone', type: 'string', kind: 'phone', entity: 'EmergencyContact', label: 'Phone', recordId: v.page.c?.id },
          },
          { name: 'altPhone', kind: 'string', label: 'Alt phone', field: { name: 'altPhone', type: 'string', kind: 'phone', entity: 'EmergencyContact', label: 'Alt phone', recordId: v.page.c?.id } },
          { name: 'isActive', kind: 'boolean', label: 'Active' },
        ]}
        submit={'Save changes'}
      />
    </form>
  );
}
