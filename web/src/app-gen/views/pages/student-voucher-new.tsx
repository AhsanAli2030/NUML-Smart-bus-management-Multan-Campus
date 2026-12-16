'use client';

import * as React from 'react';
import { PageLoading, PageProblem, usePage, useSave, useViewForm, type ViewCtx } from '@/appkit/view-runtime';
import { ElField } from '@/appkit/el-field';
import { ElPageHeader } from '@/appkit/el-header';
import { ElUpload } from '@/appkit/el-upload';

export function StudentVoucherNewView({ params }: { params: Record<string, string> }) {
  const v = usePage('student-voucher-new', params);
  if (v.loading) return <PageLoading />;
  if (v.error) return <PageProblem error={v.error} />;
  return (
    <div className="pt-page">
      <ElPageHeader
        v={v}
        title={'Upload a fee voucher'}
        lead={'Upload the paid challan against your application.'}
        back={{ to: '/my/vouchers', label: 'My vouchers' }}
        size={'sm'}
        variant="standard"
        studio="pages/student-voucher-new/view/0"
      />
      <div data-studio="pages/student-voucher-new/view/2" className="pt-form">
        <NewFeeVoucher_1 v={v} />
        <aside data-studio="pages/student-voucher-new/view/2/children/1" className="pt-help">
          <h2 data-studio="pages/student-voucher-new/view/2/children/1/children/0" className="pt-h2">
            {'What happens next'}
          </h2>
          <p data-studio="pages/student-voucher-new/view/2/children/1/children/1" className="pt-note">
            {'The transport office checks your challan and verifies the payment.'}
          </p>
          <p data-studio="pages/student-voucher-new/view/2/children/1/children/2" className="pt-note">
            {'If it is rejected, the reason shows on your vouchers list and you can upload a new one.'}
          </p>
          <p data-studio="pages/student-voucher-new/view/2/children/1/children/3" className="pt-note">
            {'Bring: the paid challan, with the bank stamp visible.'}
          </p>
        </aside>
      </div>
    </div>
  );
}

function NewFeeVoucher_1({ v }: { v: ViewCtx }) {
  const save = useSave('FeeVoucher');
  const f = useViewForm({
    required: { application: 'Application' },
    submit: (x) => save.save(null, { application: x.application?.id ?? x.application, file: x.file, bankName: x.bankName, transactionRef: x.transactionRef, paidDate: x.paidDate }),
    say: save.wording,
    done: { href: '/my/vouchers', toast: 'Voucher uploaded. The office will check it.' },
  });
  return (
    <form onSubmit={f.submit} noValidate data-cc-create="FeeVoucher" data-studio="pages/student-voucher-new/view/2/children/0" className="grid gap-5">
      <section data-studio="pages/student-voucher-new/view/2/children/0/children/0" className="pt-section">
        <div data-studio="pages/student-voucher-new/view/2/children/0/children/0/children/0">
          <h2 data-studio="pages/student-voucher-new/view/2/children/0/children/0/children/0/children/0" className="pt-h2">
            {'Application'}
          </h2>
          <p data-studio="pages/student-voucher-new/view/2/children/0/children/0/children/0/children/1" className="pt-note">
            {'Choose the application this payment is for.'}
          </p>
        </div>
        <ElField
          v={v}
          form={f}
          info={{ name: 'application', kind: 'ref', label: 'Application', required: true, field: { name: 'application', label: 'Application', type: 'relation', target: 'TransportApplication' } }}
          studio="pages/student-voucher-new/view/2/children/0/children/0/children/1"
        />
      </section>
      <section data-studio="pages/student-voucher-new/view/2/children/0/children/1" className="pt-section">
        <div data-studio="pages/student-voucher-new/view/2/children/0/children/1/children/0">
          <h2 data-studio="pages/student-voucher-new/view/2/children/0/children/1/children/0/children/0" className="pt-h2">
            {'Paid challan'}
          </h2>
          <p data-studio="pages/student-voucher-new/view/2/children/0/children/1/children/0/children/1" className="pt-note">
            {'PDF, JPG or PNG, up to 5 MB.'}
          </p>
        </div>
        <ElUpload v={v} entity="FeeVoucher" name={'file'} accept={'document'} label={'Challan file'} form={f} studio="pages/student-voucher-new/view/2/children/0/children/1/children/1" />
      </section>
      <section data-studio="pages/student-voucher-new/view/2/children/0/children/2" className="pt-section">
        <div data-studio="pages/student-voucher-new/view/2/children/0/children/2/children/0">
          <h2 data-studio="pages/student-voucher-new/view/2/children/0/children/2/children/0/children/0" className="pt-h2">
            {'Payment details'}
          </h2>
          <p data-studio="pages/student-voucher-new/view/2/children/0/children/2/children/0/children/1" className="pt-note">
            {'Bank, transaction reference and paid date.'}
          </p>
        </div>
        <div data-studio="pages/student-voucher-new/view/2/children/0/children/2/children/1" className="grid gap-4">
          <ElField v={v} form={f} info={{ name: 'bankName', kind: 'string', label: 'Bank name' }} studio="pages/student-voucher-new/view/2/children/0/children/2/children/1/children/0" />
          <ElField
            v={v}
            form={f}
            info={{ name: 'transactionRef', kind: 'string', label: 'Transaction reference' }}
            studio="pages/student-voucher-new/view/2/children/0/children/2/children/1/children/1"
          />
          <ElField v={v} form={f} info={{ name: 'paidDate', kind: 'date', label: 'Paid date' }} studio="pages/student-voucher-new/view/2/children/0/children/2/children/1/children/2" />
        </div>
      </section>
      {f.error ? (
        <p role="alert" data-studio="pages/student-voucher-new/view/2/children/0/children/3" className="rounded-lg border border-danger/30 bg-danger-soft px-4 py-3 text-sm font-medium text-danger">
          {f.error}
        </p>
      ) : null}
      <div data-studio="pages/student-voucher-new/view/2/children/0/children/4" className="flex justify-start">
        <button type="submit" disabled={f.pending} aria-busy={f.pending} data-studio="pages/student-voucher-new/view/2/children/0/children/4/children/0" className="pt-btn" data-slot="button">
          {f.pending ? 'Uploading' : <>{'Submit voucher'}</>}
        </button>
      </div>
    </form>
  );
}
