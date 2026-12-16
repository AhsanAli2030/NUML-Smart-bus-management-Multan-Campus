import { API_BASE } from '@/appkit/api';
import { apiClient } from '@/lib/services/api-client';

export type Source = 'PHONE' | 'TRACKER' | 'SIMULATED';

export interface LiveRow {
  id: string;
  deviceId: string;
  deviceName: string;
  busId: string;
  busNumber: string;
  plate: string;
  position: { lat: number; lng: number } | null;
  speed: number | null;
  accuracy: number | null;
  recordedAt: string | null;
  source: Source;
  routeId: string | null;
  routeName: string | null;
  trip: { id: string; reference: string; state: string; delayMinutes: number | null; driver: { firstName: string; lastName: string; phone: string | null } | null } | null;
}

export interface PhoneRow {
  busId: string;
  busNumber: string;
  plate: string;
  routeName: string | null;
  onTrip: boolean;
  phone: { id: string; label: string; createdAt: string; lastSeenAt: string | null } | null;
  recordedAt: string | null;
  accuracy: number | null;
}

export interface PhoneSession {
  busNumber: string;
  plate: string;
  label: string | null;
  routeName: string | null;
  tripReference: string | null;
}

export interface PointOut {
  lat: number;
  lng: number;
  accuracy: number;
  speed: number | null;
  at: number;
}

export class TrackingError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message);
  }
}

async function phoneCall<T>(token: string, path: string, body?: unknown): Promise<T> {
  const res = await fetch(`${API_BASE}/tracking/${path}`, {
    method: body ? 'POST' : 'GET',
    credentials: 'omit',
    headers: { authorization: `Bearer ${token}`, 'ngrok-skip-browser-warning': '1', ...(body ? { 'content-type': 'application/json' } : {}) },
    body: body ? JSON.stringify(body) : undefined,
    signal: AbortSignal.timeout(15_000),
  });
  const data = await res.json().catch(() => undefined);
  if (!res.ok) throw new TrackingError(typeof data?.message === 'string' ? data.message : 'The server could not be reached.', res.status);
  return data as T;
}

const signedIn = async <T>(run: () => Promise<T>): Promise<T> => {
  try {
    return await run();
  } catch (err) {
    const e = err as { message?: unknown; status?: number; statusCode?: number };
    throw new TrackingError(typeof e?.message === 'string' ? e.message : 'The server could not be reached.', e?.status ?? e?.statusCode ?? 0);
  }
};

export const tracking = {
  live: () => apiClient.get<{ now: string; data: LiveRow[] }>('/tracking/live'),
  setup: () => apiClient.get<{ publicUrl: string | null }>('/tracking/setup'),
  phones: () => apiClient.get<{ data: PhoneRow[] }>('/tracking/phones'),
  connect: (busId: string, label?: string) => apiClient.post<{ id: string; token: string; busNumber: string; label: string }>('/tracking/phones', { busId, label: label || undefined }),
  disconnect: (id: string) => apiClient.delete('/tracking/phones/' + id),
  session: (token?: string) => (token ? phoneCall<PhoneSession>(token, 'session') : signedIn(() => apiClient.get<PhoneSession>('/tracking/session'))),
  send: (points: PointOut[], token?: string) => {
    const body = { sentAt: Date.now(), points };
    return token ? phoneCall<{ accepted: number }>(token, 'positions', body) : signedIn(() => apiClient.post<{ accepted: number }>('/tracking/positions', body));
  },
};
