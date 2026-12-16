'use client';

import * as React from 'react';
import { RefreshCw } from 'lucide-react';
import { ElFormFields } from '@/appkit/el-field';
import { ElPageHeader } from '@/appkit/el-header';
import { PageLoading, PageProblem, ViewLink, qv, usePage, useSave, useViewForm, useViewList, type ViewCtx } from '@/appkit/view-runtime';
import { Banner } from '@/portal/ui';

export function StudentApplicationNewView({ params }: { params: Record<string, string> }) {
  const v = usePage('student-application-new', params);
  const past = useViewList({ entity: 'TransportApplication', limit: 100 });
  if (v.loading || past.loading) return <PageLoading />;
  if (v.error) return <PageProblem error={v.error} />;
  const renewing = qv(v, 'renew', 'string') as string | undefined;
  return (
    <div className="pt-page">
      <ElPageHeader
        v={v}
        title={renewing ? 'Renew my bus card' : 'Apply for transport'}
        lead={renewing ? 'Request a seat for the next semester on your current route, or choose another one.' : 'Choose your route, semester and stops.'}
        back={renewing ? { to: '/my/card', label: 'My bus card' } : { to: '/my/applications', label: 'My applications' }}
        size="sm"
      />
      {renewing ? (
        <Banner icon={RefreshCw} title={`Renewal of card ${renewing}`}>
          The office reviews this request and then extends the expiry date on your card.
        </Banner>
      ) : null}
      <div className="pt-form">
        <section className="pt-card pt-pad">
          <ApplicationForm v={v} renewing={renewing} taken={past.rows.map((a) => String(a.semester))} />
        </section>
        <aside className="pt-help">
          <h2 className="pt-h2">What happens next</h2>
          <ol className="grid list-decimal gap-2 pl-4">
            <li>The office reviews your application.</li>
            <li>You pay the challan and upload the paid copy.</li>
            <li>{renewing ? 'The office extends your bus card.' : 'The office issues your bus card.'}</li>
          </ol>
          <ViewLink href="/my/routes" className="pt-link">
            Compare routes and fares
          </ViewLink>
        </aside>
      </div>
    </div>
  );
}

function terms(now: Date): { semester: string; academicYear: string }[] {
  const out: { semester: string; academicYear: string }[] = [];
  let year = now.getFullYear();
  let fall = now.getMonth() >= 7;
  for (let i = 0; i < 8; i++) {
    const start = fall ? year : year - 1;
    out.push({ semester: `${fall ? 'Fall' : 'Spring'} ${year}`, academicYear: `${start}-${start + 1}` });
    if (fall) year += 1;
    fall = !fall;
  }
  return out;
}

function ApplicationForm({ v, renewing, taken }: { v: ViewCtx; renewing?: string; taken: string[] }) {
  const save = useSave('TransportApplication');
  const [options] = React.useState(() =>
    terms(new Date())
      .slice(renewing ? 1 : 0)
      .filter((o) => !taken.includes(o.semester))
      .slice(0, 3),
  );
  const f = useViewForm({
    required: { route: 'Route', semester: 'Semester' },
    submit: (x) =>
      save.save(null, {
        route: x.route?.id ?? x.route,
        academicYear: options.find((o) => o.semester === x.semester)?.academicYear,
        semester: x.semester,
        pickupStop: x.pickupStop?.id ?? x.pickupStop,
        dropoffStop: x.dropoffStop?.id ?? x.dropoffStop,
        remarks: x.remarks ?? (renewing ? `Renewal of bus card ${renewing}` : undefined),
      }),
    say: save.wording,
    done: { href: renewing ? '/my/card' : '/my/applications', toast: renewing ? 'Renewal request sent to the transport office' : 'Application sent to the transport office' },
    initial: { route: qv(v, 'route', 'string'), semester: options[0]?.semester },
  });
  const chosen = f.values.route;
  const routeId = String(chosen?.id ?? chosen ?? '');
  const held = React.useRef(routeId);
  React.useEffect(() => {
    if (held.current === routeId) return;
    held.current = routeId;
    f.set('pickupStop', undefined);
    f.set('dropoffStop', undefined);
  }, [routeId, f]);
  return (
    <form onSubmit={f.submit} noValidate data-cc-create="TransportApplication">
      <ElFormFields
        v={v}
        form={f}
        columns={2}
        submit={f.pending ? 'Sending' : renewing ? 'Send renewal request' : 'Send application'}
        fields={[
          { name: 'route', kind: 'ref', label: 'Route', required: true, field: { name: 'route', label: 'Route', type: 'relation', target: 'Route' } },
          { name: 'semester', kind: 'enum', label: 'Semester', required: true, hint: taken.length ? 'Semesters you have already applied for are not listed.' : undefined, options: options.map((o) => ({ value: o.semester, label: `${o.semester} (${o.academicYear})` })) },
          { name: 'pickupStop', kind: 'ref', label: 'Pickup stop', hint: routeId ? undefined : 'Choose a route first.', field: { name: 'pickupStop', label: 'Pickup stop', type: 'relation', target: 'RouteStop', where: { route: routeId } } },
          { name: 'dropoffStop', kind: 'ref', label: 'Drop-off stop', hint: routeId ? undefined : 'Choose a route first.', field: { name: 'dropoffStop', label: 'Drop-off stop', type: 'relation', target: 'RouteStop', where: { route: routeId } } },
          { name: 'remarks', kind: 'text', label: 'Remarks', type: 'textarea', rows: 3 },
        ]}
      />
    </form>
  );
}
