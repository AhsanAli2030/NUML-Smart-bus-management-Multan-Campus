'use client';

import * as React from 'react';
import { Printer } from 'lucide-react';
import { ElPageHeader } from '@/appkit/el-header';
import { ElStatus } from '@/appkit/el-status';
import { BlockView, PageLoading, PageProblem, usePage, useViewList, fmt } from '@/appkit/view-runtime';
import { CardBack, CardFront } from '@/portal/card/bus-card';

export function OfficeCardView({ params }: { params: Record<string, string> }) {
  const v = usePage('office-card', params);
  const card = v.page.r;
  const students = useViewList(card?.studentId ? { entity: 'Student', limit: 100, query: { q: card.student?.firstName } } : null);
  const apps = useViewList(card?.applicationId ? { entity: 'TransportApplication', limit: 100, query: { q: card.application?.reference } } : null);
  if (v.loading) return <PageLoading />;
  if (v.error) return <PageProblem error={v.error} />;
  const data = {
    card,
    student: students.rows.find((s) => s.id === card?.studentId),
    pickup: apps.rows.find((a) => a.id === card?.applicationId)?.pickupStop?.stopName as string | undefined,
  };
  return (
    <div className="pt-page">
      <div data-no-print>
        <ElPageHeader v={v} title={fmt.text(card?.reference)} lead="Check the card, then suspend, reactivate or revoke it." back={{ to: '/office/cards', label: 'Bus cards' }} size="sm">
          <ElStatus v={v} value={card?.state} size="md" workflow="busCardFlow" />
          <button type="button" onClick={() => window.print()} className="pt-btn pt-btn-line">
            <Printer aria-hidden />
            Print card
          </button>
        </ElPageHeader>
      </div>
      <div className="pt-record">
        <div className="pt-record-main">
          <section data-print-card aria-label="Bus card" className="grid gap-5 xl:grid-cols-2">
            <CardFront {...data} />
            <CardBack {...data} />
          </section>
          <div data-no-print>
            <BlockView v={v} index={1} />
          </div>
          <div data-no-print className="pt-record-late">
            <BlockView v={v} index={2} />
          </div>
        </div>
        <aside data-no-print className="pt-record-side">
          <BlockView v={v} index={0} />
          <BlockView v={v} index={2} />
        </aside>
      </div>
    </div>
  );
}
