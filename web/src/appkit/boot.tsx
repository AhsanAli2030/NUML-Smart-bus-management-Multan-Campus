'use client';

import * as React from 'react';
import { QueryCache, QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { toast } from 'sonner';
import { ThemeProvider as NextThemesProvider, useTheme } from 'next-themes';
import '@/lib/suppress-next-themes-warning';
import { useLayoutStore } from '@/lib/stores';
import { errorStatus } from './api';
import { CallProvider } from './el-call';
import { LiveProvider } from './live';
import { SPEC } from './spec';
import { t } from './text';

export function AppQueryProvider({ children }: { children: React.ReactNode }) {
  const [client] = React.useState(
    () =>
      new QueryClient({
        queryCache: new QueryCache({
          onError: (err, query) => {
            const s = errorStatus(err);
            if (query.queryKey[0] === 'view' && (s === undefined || s >= 500)) toast.error(t('error.list'), { id: 'list-load-failed' });
          },
        }),
        defaultOptions: {
          queries: {
            staleTime: 30_000,
            refetchOnWindowFocus: false,
            retry: (count, err) => {
              const s = errorStatus(err);
              return (s === undefined || s >= 500) && count < 2;
            },
          },
        },
      }),
  );
  return (
    <QueryClientProvider client={client}>
      <LiveProvider>
        <CallProvider>{children}</CallProvider>
      </LiveProvider>
    </QueryClientProvider>
  );
}

const RADIUS: Record<string, string> = { sm: '0.375rem', md: '0.625rem', lg: '0.875rem', xl: '1.125rem' };

export function AppThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <NextThemesProvider attribute="class" defaultTheme={SPEC.theme.mode ?? 'system'} enableSystem disableTransitionOnChange>
      {children}
    </NextThemesProvider>
  );
}

export function AppBoot() {
  const { setTheme } = useTheme();
  React.useEffect(() => {
    const st = useLayoutStore.getState();
    st.setColorTheme((SPEC.design.palette ? 'default' : SPEC.theme.preset) as never);
    const root = document.documentElement;
    root.setAttribute('data-hydrated', '');
    if (getComputedStyle(root).getPropertyValue('--font-app').trim()) {
      root.style.setProperty('--font-primary', 'var(--font-app)');
      st.setFontTheme('design-system' as never);
    } else {
      st.setFontTheme(SPEC.theme.font as never);
    }
    const mode = SPEC.theme.mode;
    if (mode) {
      const key = `appkit-mode-${SPEC.app.name}`;
      try {
        if (localStorage.getItem(key) !== mode) {
          localStorage.setItem(key, mode);
          setTheme(mode);
        }
      } catch {
      }
    }
  }, [setTheme]);
  const radius = SPEC.theme.radius ? RADIUS[SPEC.theme.radius] : undefined;
  return radius ? (
    <style href="appkit-radius" precedence="default">{`:root{--radius:${radius} !important}`}</style>
  ) : null;
}
