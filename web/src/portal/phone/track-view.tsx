'use client';

import * as React from 'react';
import { QrCode, RotateCw } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { BrandLoader, Crest, CAMPUS, SYSTEM } from '../brand';
import { tracking, TrackingError } from '../tracking/api';
import { Banner } from '../ui';
import { PhoneShare } from './share';

const KEY = 'numl-track-token';

export function TrackView() {
  const [token, setToken] = React.useState<string | null>();
  React.useEffect(() => {
    const take = () => {
      const given = window.location.hash.slice(1);
      if (given.startsWith('trk_')) {
        window.localStorage.setItem(KEY, given);
        window.history.replaceState(null, '', window.location.pathname);
      }
      setToken(window.localStorage.getItem(KEY));
    };
    take();
    window.addEventListener('hashchange', take);
    return () => window.removeEventListener('hashchange', take);
  }, []);
  const session = useQuery({
    queryKey: ['tracking', 'session', token],
    queryFn: () => tracking.session(token!),
    enabled: !!token,
    retry: (n, err) => !(err instanceof TrackingError && err.status === 401) && n < 5,
    staleTime: 60_000,
  });
  return (
    <div className="min-h-svh bg-background">
      <header className="flex items-center gap-3 border-b-[3px] border-[#c19100] bg-[#092a4b] px-4 py-3 text-white sm:px-6">
        <Crest size={44} priority />
        <div className="leading-tight">
          <h1 className="text-[0.9375rem] font-semibold">Share bus location</h1>
          <p className="text-xs text-[#cfdbe8]">
            {SYSTEM}, {CAMPUS}
          </p>
        </div>
      </header>
      <main className="mx-auto max-w-[76rem] px-4 py-5 sm:px-6">
        {token === undefined || (token && session.isLoading) ? (
          <BrandLoader label="Connecting to your bus" />
        ) : !token ? (
          <Banner icon={QrCode} title="Scan the QR code from the office">
            Ask the transport office to open Connect phones and show the code for your bus. Scan it with this phone&apos;s camera.
          </Banner>
        ) : session.data ? (
          <PhoneShare id={token.slice(-8)} token={token} session={session.data} />
        ) : (
          <Banner
            tone="danger"
            icon={QrCode}
            title={session.error instanceof TrackingError && session.error.status === 401 ? 'This link has ended' : 'The server could not be reached'}
            action={
              <button type="button" onClick={() => void session.refetch()} className="pt-btn pt-btn-line">
                <RotateCw aria-hidden />
                Try again
              </button>
            }
          >
            {session.error instanceof TrackingError && session.error.status === 401 ? session.error.message : 'Check the internet on this phone. The office computer must also be on.'}
          </Banner>
        )}
      </main>
    </div>
  );
}
