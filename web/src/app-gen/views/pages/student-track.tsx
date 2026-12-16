'use client';

import * as React from 'react';
import { BusFront, IdCard, Route as RouteIcon } from 'lucide-react';
import { ListProblem, PageLoading, PageProblem, ViewLink, usePage, useViewList } from '@/appkit/view-runtime';
import { ElPageHeader } from '@/appkit/el-header';
import { TrackMap } from '@/portal/tracking/map';
import { useStops, useStudentBus } from '@/portal/tracking/data';
import { Arrival, LiveBand, LiveFacts, StopsNote, StopLine, useProgress } from '@/portal/tracking/panel';
import { Banner, Empty, Panel } from '@/portal/ui';

const MAP = 'h-[min(62svh,34rem)] min-h-[21rem] rounded-xl border border-border shadow-sm lg:h-[calc(100svh-15rem)] lg:min-h-[32rem]';

export function StudentTrackView({ params }: { params: Record<string, string> }) {
  const v = usePage('student-track', params);
  const { card, mine, loading, error } = useStudentBus();
  const { stops, loading: stopsLoading } = useStops(card?.routeId ? String(card.routeId) : undefined);
  const applications = useViewList(card ? { entity: 'TransportApplication', limit: 50 } : null);
  const myStop = applications.rows.find((a) => a.id === card?.applicationId)?.pickupStopId ?? undefined;
  const progress = useProgress(mine, stops);
  if (v.loading || loading) return <PageLoading />;
  if (v.error) return <PageProblem error={v.error} />;
  const busName = card?.bus?.busNumber as string | undefined;
  const buses = mine ? [mine] : [];
  return (
    <div className="pt-page">
      <ElPageHeader
        v={v}
        title="Track my bus"
        lead={card ? `${card.route?.name ?? 'Your route'}, bus ${busName ?? ''}` : 'See where the buses are right now.'}
        size="sm"
        actions={card ? [{ label: 'Open my bus card', to: '/my/card', icon: IdCard, variant: 'outline' }] : undefined}
      />
      {error ? <ListProblem error={error} /> : null}
      {!card ? (
        <Banner
          icon={IdCard}
          title="You do not have a bus card yet"
          action={
            <ViewLink href="/my/applications/new" className="pt-btn pt-btn-sm">
              Apply for transport
            </ViewLink>
          }
        >
          Once your card is issued, this page follows the bus you are assigned to.
        </Banner>
      ) : !mine ? (
        <Banner tone="warning" icon={BusFront} title={`Bus ${busName ?? ''} is not sharing its location yet`}>
          Your route is shown below. The live location appears here as soon as a phone or GPS device is connected to your bus.
        </Banner>
      ) : null}
      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <TrackMap
          className={MAP}
          label={`Map of ${card?.route?.name ?? 'the bus routes'}`}
          buses={buses}
          chosen={mine?.id}
          stops={stops}
          nextStop={progress?.next.id}
          myStop={myStop}
          empty={{ title: 'Nothing to show on the map yet', text: 'Bus positions and route stops appear here once they are available.' }}
        />
        <div className="grid gap-5">
          {mine ? (
            <Panel title={`Bus ${mine.name}`} note={mine.plate ? `Registration ${mine.plate}` : undefined}>
              <div className="grid gap-4">
                <LiveBand bus={mine} />
                <Arrival bus={mine} stops={stops} progress={progress} myStop={myStop} />
                <LiveFacts bus={mine} />
              </div>
            </Panel>
          ) : null}
          {card ? (
            <Panel title="Route information" note={card.route?.name} action={{ label: 'Route details', href: `/my/routes/${card.routeId}` }}>
              {stopsLoading ? (
                <div className="pt-skeleton h-40" />
              ) : stops.length ? (
                <div className="grid gap-4">
                  <StopLine stops={stops} progress={progress} myStop={myStop} />
                  <StopsNote stops={stops} />
                </div>
              ) : (
                <Empty icon={RouteIcon} title="No stops listed yet">
                  The office has not added stops to this route.
                </Empty>
              )}
            </Panel>
          ) : null}
        </div>
      </div>
    </div>
  );
}
