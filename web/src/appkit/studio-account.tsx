'use client';

import * as React from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { authService } from '@/lib/services/auth.service';
import { transformUser } from '@/lib/services/auth.types';
import { useAuthStore } from '@/lib/stores';
import { account, errorMessage } from './api';
import { landingFor } from './spec';
import { StudioBridge as Bridge, type StudioAccount } from './studio-bridge';

export function StudioBridge() {
  const qc = useQueryClient();
  const studio = React.useMemo<StudioAccount>(
    () => ({
      who: () => useAuthStore.getState().user?.email ?? '',
      watch: (changed) => useAuthStore.subscribe((s, before) => { if (s.user?.email !== before.user?.email) changed(); }),
      signIn: async (email, password, to) => {
        try {
          const a = await account.signIn(email, password);
          if (a.twoFactor) return { ok: false, error: 'This person signs in with a code as well (two-factor)' };
          if (!a.user) return { ok: false, error: a.verify ? 'This person has not confirmed their email yet' : 'The app gave no session' };
          const user = transformUser(a.user);
          qc.clear();
          useAuthStore.getState().login(user);
          const next = to ?? landingFor(user.roles);
          return { ok: true, to: a.twoFactorSetup ? `/two-factor/setup?next=${encodeURIComponent(next)}` : next };
        } catch (err) {
          return { ok: false, error: errorMessage(err, 'Signing in did not work') };
        }
      },
      signOut: async (to) => {
        await authService.logout();
        useAuthStore.getState().logout();
        qc.clear();
        return { ok: true, to: to ?? '/' };
      },
    }),
    [qc],
  );
  return <Bridge account={studio} />;
}
