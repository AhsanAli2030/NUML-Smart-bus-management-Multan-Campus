import { apiClient } from '@/lib/services/api-client';
import { apiPrefix, entity } from './spec';
import { t } from './text';

export interface StaffUser {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: string;
  isActive: boolean;
  createdAt: string;
}

export interface Mail {
  id: string;
  to: string;
  subject: string;
  text: string;
  html?: string;
  status: 'queued' | 'sent' | 'failed';
  template?: string | null;
  createdAt: string;
  sentAt?: string | null;
  error?: string | null;
}

export interface Page<T = any> {
  data: T[];
  total: number;
  page: number;
  limit: number;
}

const qs = (params: Record<string, unknown> = {}) => {
  const out: Record<string, string> = {};
  for (const [k, v] of Object.entries(params)) {
    if (v === undefined || v === null || v === '') continue;
    out[k] = Array.isArray(v) ? v.join(',') : String(v);
  }
  return out;
};

export const api = {
  list: (e: string, params: Record<string, unknown> = {}) => apiClient.get<Page>(`${apiPrefix}/${entity(e).path}`, { params: qs(params) }),
  summary: (e: string, params: Record<string, unknown> = {}) =>
    apiClient.get<{
      total: number;
      by: Record<string, Record<string, number>>;
      sum: Record<string, number>;
      avg: Record<string, number>;
      previous?: { total: number; sum: Record<string, number> };
    }>(
      `${apiPrefix}/${entity(e).path}/summary`,
      { params: qs(params), noRedirect: true },
    ),
  detail: (e: string, id: string) => apiClient.get<any>(`${apiPrefix}/${entity(e).path}/${encodeURIComponent(id)}`),
  create: (e: string, body: unknown) => apiClient.post<any>(`${apiPrefix}/${entity(e).path}`, body),
  update: (e: string, id: string, body: unknown) => apiClient.patch<any>(`${apiPrefix}/${entity(e).path}/${id}`, body),
  remove: (e: string, id: string) => apiClient.delete<void>(`${apiPrefix}/${entity(e).path}/${id}`),
  options: (e: string, params: Record<string, unknown>) =>
    apiClient.get<{ value: string; label: string }[]>(`${apiPrefix}/${entity(e).path}/options`, { params: qs(params) }),
  publicList: (e: string, params: Record<string, unknown> = {}) =>
    apiClient.get<Page>(`${apiPrefix}/shop/${entity(e).path}`, { params: qs(params), skipAuth: true, noRedirect: true }),
  publicDetail: (e: string, key: string) =>
    apiClient.get<any>(`${apiPrefix}/shop/${entity(e).path}/${encodeURIComponent(key)}`, { skipAuth: true, noRedirect: true }),
  move: (e: string, id: string, body: { after?: string; before?: string; transition?: { action: string; note?: string | null; input?: unknown }; set?: Record<string, unknown> }) =>
    apiClient.post<any>(`${apiPrefix}/${entity(e).path}/${encodeURIComponent(id)}/move`, body),
  available: (e: string, id: string) =>
    apiClient.get<{ kind: 'transition' | 'procedure'; name: string; enabled: boolean; reason?: string }[]>(`${apiPrefix}/${entity(e).path}/${id}/actions`),
  history: (e: string, id: string) => apiClient.get<any[]>(`${apiPrefix}/${entity(e).path}/${id}/history`),
  transition: (e: string, id: string, action: string, body: { note?: string | null; input?: unknown }) =>
    apiClient.post<any>(`${apiPrefix}/${entity(e).path}/${id}/transition/${action}`, body),
  runRow: (e: string, id: string, kebab: string, body: unknown) => apiClient.post<any>(`${apiPrefix}/${entity(e).path}/${id}/actions/${kebab}`, body),
  runCollection: (kebab: string, body: unknown) => apiClient.post<any>(`${apiPrefix}/actions/${kebab}`, body),
  staff: () => apiClient.get<StaffUser[]>(`${apiPrefix}/staff`),
  me: (principal: string) => apiClient.get<any>(`${apiPrefix}/me/${principal}`, { noRedirect: true }),
  settings: () => apiClient.get<Record<string, unknown>>(`${apiPrefix}/settings`, { skipAuth: true, noRedirect: true }),
  quote: (body: unknown) => apiClient.post<any>(`${apiPrefix}/checkout/quote`, body),
  place: (body: unknown) => apiClient.post<any>(`${apiPrefix}/checkout/place`, body),
  read: (name: string, params: Record<string, unknown>, isPublic: boolean) =>
    apiClient.get<Page>(`${apiPrefix}/reads/${encodeURIComponent(name)}`, { params: qs(params), skipAuth: isPublic, noRedirect: isPublic }),
  serverTime: () => apiClient.get<{ now: string }>(`${apiPrefix}/time`, { skipAuth: true, noRedirect: true }),
  upload: async (file: File, kind?: 'image'): Promise<{ key: string; filename: string; size: number; mime: string }> => {
    const body = new FormData();
    body.append('file', file);
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/apis/v1/uploads${kind ? `?kind=${kind}` : ''}`, { method: 'POST', body, credentials: 'include' });
    if (!res.ok) throw new Error(String(res.status));
    return res.json();
  },
  uploadField: (entity: string, field: string, file: File, opts: { recordId?: string; onProgress?: (p: number) => void; signal?: AbortSignal } = {}) =>
    new Promise<{ id: string; name: string; size: number; mime: string; kind: string; url: string; width?: number; height?: number }>((resolve, reject) => {
      const body = new FormData();
      body.append('file', file);
      const xhr = new XMLHttpRequest();
      const q = new URLSearchParams({ entity, field, ...(opts.recordId ? { recordId: opts.recordId } : {}) });
      xhr.open('POST', `${process.env.NEXT_PUBLIC_API_URL}/apis/v1/attachments?${q}`);
      xhr.withCredentials = true;
      xhr.responseType = 'json';
      xhr.upload.onprogress = (e) => e.lengthComputable && opts.onProgress?.(e.loaded / e.total);
      xhr.onload = () => (xhr.status >= 200 && xhr.status < 300 ? resolve(xhr.response) : reject(Object.assign(new Error((xhr.response as { message?: string } | null)?.message ?? String(xhr.status)), { status: xhr.status })));
      xhr.onerror = () => reject(new Error('network'));
      opts.signal?.addEventListener('abort', () => xhr.abort());
      xhr.onabort = () => reject(Object.assign(new Error('aborted'), { aborted: true }));
      xhr.send(body);
    }),
  aggregate: (e: string, params: Record<string, unknown>) =>
    apiClient.get<{ by: string | null; measures: string[]; groups: { key: string | number | boolean | null; label?: string; count: number; [m: string]: unknown }[]; total: Record<string, unknown> }>(`${apiPrefix}/${entity(e).path}/aggregate`, { params: qs(params) }),
  report: (name: string, params: Record<string, unknown> = {}) => apiClient.get<any>(`${apiPrefix}/reports/${encodeURIComponent(name)}`, { params: qs(params) }),
  dispatchPosition: (body: { lat: number; lng: number; heading?: number }) => apiClient.post<{ ok: true }>(`${apiPrefix}/dispatch/position`, body, { noRedirect: true }),
  stayQuote: (body: { listing: string; checkIn?: string; checkOut?: string; guests?: number }) =>
    apiClient.post<StayQuote>(`${apiPrefix}/stay/quote`, body, { skipAuth: true, noRedirect: true }),
  stayAvailability: (params: { listing: string; from?: string; to?: string }) =>
    apiClient.get<StayDays>(`${apiPrefix}/stay/availability`, { params: qs(params), skipAuth: true, noRedirect: true }),
  stayCalendar: (params: { listing: string; from?: string; to?: string }) => apiClient.get<StayDays>(`${apiPrefix}/stay/calendar`, { params: qs(params) }),
  autoSignIn: () => apiClient.post<any>(`${apiPrefix}/auto-sign-in`, {}, { skipAuth: true, noRedirect: true }),
  register: (body: unknown, route?: string) =>
    apiClient.post<any>(`${apiPrefix}/account/register${route ? `/${route}` : ''}`, body, { skipAuth: true, noRedirect: true }),
  notifications: (params: Record<string, unknown> = {}) => apiClient.get<Page>('/notifications', { params: qs(params), noRedirect: true }),
  mailbox: (params: { limit?: number; before?: string } = {}) => apiClient.get<{ data: Mail[] }>('/outbox', { params: qs(params), noRedirect: true }),
  mail: (id: string) => apiClient.get<Mail>(`/outbox/${encodeURIComponent(id)}`, { noRedirect: true }),
  unreadCount: () => apiClient.get<{ count: number }>('/notifications/unread-count', { noRedirect: true }),
  markRead: (id: string) => apiClient.post(`/notifications/${id}/read`, {}, { noRedirect: true }),
  markAllRead: (kind?: string) => apiClient.post('/notifications/read-all', {}, { noRedirect: true, params: qs({ kind }) }),
  notificationsPage: (params: { limit?: number; unread?: number; kind?: string; before?: string } = {}) =>
    apiClient.get<{ data: any[]; total: number; limit: number; next: string | null }>('/notifications', { params: qs(params), noRedirect: true }),
  notificationKinds: () => apiClient.get<{ kind: string | null; total: number; unread: number }[]>('/notifications/kinds', { noRedirect: true }),
  attachments: (params: { entity?: string; recordId?: string; stage?: string; messageId?: string }) => apiClient.get<any[]>('/attachments', { params: qs(params), noRedirect: true }),
  removeAttachment: (id: string) => apiClient.delete<void>(`/attachments/${encodeURIComponent(id)}`, { noRedirect: true }),
  chatUnread: () => apiClient.get<{ total: number; byConversation: Record<string, number> }>('/chat/unread', { noRedirect: true }),
  chatList: (params: { q?: string; before?: string; limit?: number } = {}) => apiClient.get<{ data: any[]; next: string | null }>('/chat/conversations', { params: qs(params), noRedirect: true }),
  chatStart: (body: { kind: 'direct'; userId: string } | { kind: 'group'; userIds: string[]; title?: string }) => apiClient.post<{ id: string }>('/chat/conversations', body),
  chatForRecord: (entity: string, id: string) => apiClient.post<{ id: string }>(`/chat/records/${encodeURIComponent(entity)}/${encodeURIComponent(id)}`, {}),
  chatDetail: (id: string) => apiClient.get<any>(`/chat/conversations/${encodeURIComponent(id)}`, { noRedirect: true }),
  chatMessages: (id: string, params: { before?: string; after?: string; limit?: number } = {}) =>
    apiClient.get<{ data: any[]; more: boolean; cursor: string | null }>(`/chat/conversations/${encodeURIComponent(id)}/messages`, { params: qs(params), noRedirect: true }),
  chatSend: (id: string, body: { body?: string; replyTo?: string; clientId: string; attachmentIds?: string[] }) => apiClient.post<{ id: string; createdAt: string }>(`/chat/conversations/${encodeURIComponent(id)}/messages`, body),
  chatRead: (id: string, messageId?: string) => apiClient.post(`/chat/conversations/${encodeURIComponent(id)}/read`, { messageId }, { noRedirect: true }),
  chatTyping: (id: string) => apiClient.post(`/chat/conversations/${encodeURIComponent(id)}/typing`, {}, { noRedirect: true }),
  chatMembers: (id: string, body: { add?: string[]; remove?: string[]; leave?: boolean; title?: string }) => apiClient.post(`/chat/conversations/${encodeURIComponent(id)}/members`, body),
  chatFiles: (id: string) => apiClient.get<any[]>(`/chat/conversations/${encodeURIComponent(id)}/files`, { noRedirect: true }),
  chatEdit: (messageId: string, body: string) => apiClient.patch(`/chat/messages/${encodeURIComponent(messageId)}`, { body }),
  chatDelete: (messageId: string) => apiClient.delete<void>(`/chat/messages/${encodeURIComponent(messageId)}`),
  chatReact: (messageId: string, emoji: string, on: boolean) =>
    on ? apiClient.put(`/chat/messages/${encodeURIComponent(messageId)}/reactions/${encodeURIComponent(emoji)}`, {}) : apiClient.delete(`/chat/messages/${encodeURIComponent(messageId)}/reactions/${encodeURIComponent(emoji)}`),
  callStart: (conversationId: string, body: { video: boolean; connId: string | null }) => apiClient.post<any>(`/chat/conversations/${encodeURIComponent(conversationId)}/call`, body),
  callJoin: (callId: string, body: { connId: string | null }) => apiClient.post<any>(`/chat/calls/${encodeURIComponent(callId)}/join`, body),
  callLeave: (callId: string, body: { connId: string | null }) => apiClient.post(`/chat/calls/${encodeURIComponent(callId)}/leave`, body, { noRedirect: true }),
  callDecline: (callId: string) => apiClient.post(`/chat/calls/${encodeURIComponent(callId)}/decline`, {}, { noRedirect: true }),
  callSignal: (callId: string, body: { from: string | null; to: string; description?: unknown; candidates?: unknown[] }) => apiClient.post(`/chat/calls/${encodeURIComponent(callId)}/signal`, body, { noRedirect: true }),
  callMedia: (callId: string, body: { connId: string | null; mic?: boolean; cam?: boolean; screen?: boolean }) => apiClient.post(`/chat/calls/${encodeURIComponent(callId)}/media`, body, { noRedirect: true }),
  callsMine: () => apiClient.get<any[]>('/chat/calls', { noRedirect: true }),
  chatPeople: (q?: string) => apiClient.get<{ id: string; name: string; role: string }[]>('/chat/people', { params: qs({ q }), noRedirect: true }),
  markUnread: (id: string) => apiClient.post(`/notifications/${id}/unread`, {}, { noRedirect: true }),
  removeNotification: (id: string) => apiClient.delete<void>(`/notifications/${id}`, { noRedirect: true }),
};

export interface StayQuote {
  ok: boolean;
  problem?: string;
  nights: number;
  checkIn: string;
  checkOut: string;
  guests: number;
  nightly: { date: string; priceCents: number }[];
  nightlyCents: number;
  subtotalCents: number;
  discountCents: number;
  discountKind: 'weekly' | 'monthly' | null;
  discountPct: number;
  cleaningCents: number;
  extraGuestCents: number;
  baseCents: number;
  guestFeeCents: number;
  taxCents: number;
  totalCents: number;
  hostFeeCents: number;
  payoutCents: number;
  instant: boolean;
}

export interface StayDay {
  date: string;
  priceCents: number;
  custom: boolean;
  available: boolean;
  past: boolean;
  hold?: 'NIGHT' | 'BLOCKED' | null;
  booking?: string | null;
}

export interface StayDays {
  listing: string;
  from: string;
  to: string;
  today: string;
  minNights: number;
  maxNights: number | null;
  maxGuests: number | null;
  instant: boolean;
  days: StayDay[];
  bookings?: StayBooking[];
}

export interface StayBooking {
  id: string;
  from: string;
  to: string;
  label: string | null;
  image: string | null;
}

export interface SignInAnswer {
  user?: any;
  expiresAt?: number;
  twoFactor?: { ticket: string; expiresAt: string };
  twoFactorSetup?: boolean;
  verify?: boolean;
  email?: string;
}

export interface MyAccount {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: string;
  roleLabel: string;
  verified: boolean;
  pendingEmail: string | null;
  twoFactor: { enabled: boolean; required: boolean; offered: boolean; recoveryLeft: number };
  preferences: { locale: string | null; timeZone: string | null; theme: string | null; [k: string]: unknown };
  features: { magicLink: boolean; deleteAccount: boolean; reset: boolean };
  viewAs?: boolean;
}

export interface DeviceSession {
  id: string;
  userAgent: string | null;
  ip: string | null;
  createdAt: string;
  lastSeenAt: string;
  current: boolean;
}

export interface SecurityEvent {
  id: string;
  kind: string;
  at: string;
  ip: string | null;
  by: string | null;
  data: unknown;
}

export interface AdminUser {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: string;
  roleLabel: string;
  isActive: boolean;
  verified: boolean;
  twoFactor: boolean;
  lastSeenAt: string | null;
  createdAt: string;
  canChangeRole: boolean;
}

export interface LinkInfo {
  kind: 'reset' | 'verify' | 'email' | 'invite' | 'magic';
  email: string;
  expiresAt: string;
  role?: string;
  roleLabel?: string;
  invitedBy?: string | null;
  firstName?: string;
  lastName?: string;
  workspace?: string | null;
  hasAccount?: boolean;
}

const open = { skipAuth: true, noRedirect: true } as const;

export const account = {
  signIn: (email: string, password: string) => apiClient.post<SignInAnswer>('/auth/login', { email, password }, open),
  secondFactor: (ticket: string, answer: { code?: string; recoveryCode?: string }) => apiClient.post<SignInAnswer>('/auth/two-factor', { ticket, ...answer }, open),
  forgot: (email: string) => apiClient.post<{ ok: true }>('/auth/forgot', { email }, open),
  link: (token: string) => apiClient.get<LinkInfo>(`/auth/links/${encodeURIComponent(token)}`, open),
  reset: (token: string, password: string) => apiClient.post<SignInAnswer>('/auth/reset', { token, password }, open),
  verify: (token: string) => apiClient.post<{ ok: true; email: string; changed?: boolean }>('/auth/verify', { token }, open),
  resendVerify: (email: string) => apiClient.post<{ ok: true }>('/auth/verify/resend', { email }, open),
  magic: (email: string) => apiClient.post<{ ok: true }>('/auth/magic', { email }, open),
  magicSignIn: (token: string) => apiClient.post<SignInAnswer>('/auth/magic/sign-in', { token }, open),
  accept: (body: { token: string; password?: string; firstName?: string; lastName?: string }) => apiClient.post<SignInAnswer & { joined?: string }>('/auth/invites/accept', body, open),
  me: () => apiClient.get<MyAccount>('/auth/account', { noRedirect: true }),
  update: (body: Partial<{ firstName: string; lastName: string; locale: string | null; timeZone: string | null; theme: string | null; prefs: Record<string, unknown> }>) => apiClient.patch<{ ok: true }>('/auth/account', body),
  password: (current: string, password: string) => apiClient.post<SignInAnswer>('/auth/account/password', { current, password }),
  email: (email: string, password: string) => apiClient.post<{ ok: true; pendingEmail: string }>('/auth/account/email', { email, password }),
  exportData: () => apiClient.get<Record<string, unknown>>('/auth/account/export'),
  close: (password: string) => apiClient.post<{ ok: true }>('/auth/account/close', { password }),
  setupTwoFactor: () => apiClient.post<{ secret: string; uri: string }>('/auth/two-factor/setup', {}),
  enableTwoFactor: (code: string) => apiClient.post<{ recoveryCodes: string[] }>('/auth/two-factor/enable', { code }),
  disableTwoFactor: (password: string, code: string) => apiClient.post<{ ok: true }>('/auth/two-factor/disable', { password, code }),
  recoveryCodes: (password: string) => apiClient.post<{ recoveryCodes: string[] }>('/auth/two-factor/recovery', { password }),
  sessions: () => apiClient.get<{ data: DeviceSession[] }>('/auth/sessions'),
  endSession: (id: string) => apiClient.delete<{ ok: true }>(`/auth/sessions/${encodeURIComponent(id)}`),
  signOutOthers: () => apiClient.post<SignInAnswer>('/auth/sessions/sign-out-others', {}),
  events: () => apiClient.get<{ data: SecurityEvent[] }>('/auth/events'),
  invite: (body: { email: string; role: string; firstName?: string; lastName?: string }) => apiClient.post<{ ok: true }>('/auth/invites', body),
  invites: () => apiClient.get<{ data: { id: string; email: string; role: string; roleLabel: string; createdAt: string; expiresAt: string }[] }>('/auth/invites'),
  revokeInvite: (id: string) => apiClient.delete<{ ok: true }>(`/auth/invites/${encodeURIComponent(id)}`),
  endViewAs: () => apiClient.post<SignInAnswer>('/auth/view-as/end', {}, { noRedirect: true }),
  users: (q: Record<string, unknown>) =>
    apiClient.get<{ data: AdminUser[]; total: number; page: number; limit: number; roles: { value: string; label: string }[]; inviteRoles: { value: string; label: string }[] }>('/admin/users', { params: qs(q) }),
  updateUser: (id: string, body: Partial<{ role: string; isActive: boolean; firstName: string; lastName: string }>) => apiClient.patch<{ ok: true }>(`/admin/users/${encodeURIComponent(id)}`, body),
  resetUser: (id: string) => apiClient.post<{ ok: true }>(`/admin/users/${encodeURIComponent(id)}/reset`, {}),
  signOutUser: (id: string) => apiClient.post<{ ok: true }>(`/admin/users/${encodeURIComponent(id)}/sign-out`, {}),
  viewAs: (id: string) => apiClient.post<{ ok: true; user: any; expiresAt: number }>(`/admin/users/${encodeURIComponent(id)}/view-as`, {}),
  userEvents: (id: string) => apiClient.get<{ data: SecurityEvent[] }>(`/admin/users/${encodeURIComponent(id)}/events`),
};

export interface MyWorkspace {
  id: string;
  name: string;
  role: string;
  roleLabel: string;
  members: number;
  plan?: string | null;
  current: boolean;
}

export interface CurrentWorkspace {
  workspace: { id: string; name: string; plan?: string | null } | null;
  role: string | null;
  roleLabel?: string;
  customRole?: string | null;
  deny?: string[];
  manage?: boolean;
  owner?: boolean;
}

export interface WorkspaceMembers {
  data: { userId: string; name: string; email?: string; active: boolean; role: string; roleLabel: string; customRoleId: string | null; customRole: string | null; joinedAt: string; you: boolean }[];
  invites: { id: string; email: string; role: string; roleLabel: string; expiresAt: string; createdAt: string }[];
  seats: { used: number; limit: number | null; plan: string | null };
  roles: { value: string; label: string }[];
  customRoles: { value: string; label: string; base: string }[];
  you: { role: string; manage: boolean; owner: boolean };
}

export interface WorkspaceRole {
  id: string;
  name: string;
  base: string;
  deny: string[];
}

export const workspaces = {
  mine: () => apiClient.get<{ data: MyWorkspace[]; canCreate: boolean }>('/workspaces', { noRedirect: true }),
  current: () => apiClient.get<CurrentWorkspace>('/workspaces/current', { noRedirect: true }),
  create: (name: string) => apiClient.post<{ id: string; name: string; role: string }>('/workspaces', { name }),
  switchTo: (id: string) => apiClient.post<{ id: string; role: string }>(`/workspaces/${encodeURIComponent(id)}/switch`, {}),
  signUp: (body: { email: string; password: string; firstName: string; lastName?: string; workspace: string }) => apiClient.post<SignInAnswer & { workspace: string }>('/workspaces/sign-up', body, open),
  members: (id: string) => apiClient.get<WorkspaceMembers>(`/workspaces/${encodeURIComponent(id)}/members`),
  invite: (id: string, body: { email: string; role: string }) => apiClient.post<{ ok: true }>(`/workspaces/${encodeURIComponent(id)}/invites`, body),
  revokeInvite: (id: string, inviteId: string) => apiClient.delete<{ ok: true }>(`/workspaces/${encodeURIComponent(id)}/invites/${encodeURIComponent(inviteId)}`),
  changeMember: (id: string, userId: string, body: { role?: string; customRoleId?: string | null }) => apiClient.patch<{ ok: true }>(`/workspaces/${encodeURIComponent(id)}/members/${encodeURIComponent(userId)}`, body),
  removeMember: (id: string, userId: string) => apiClient.delete<{ ok: true }>(`/workspaces/${encodeURIComponent(id)}/members/${encodeURIComponent(userId)}`),
  roles: (id: string) => apiClient.get<{ data: WorkspaceRole[]; bases: { value: string; label: string; abilities: { ability: string; entity: string; verb: string }[] }[] }>(`/workspaces/${encodeURIComponent(id)}/roles`),
  addRole: (id: string, body: { name: string; base: string; deny: string[] }) => apiClient.post<WorkspaceRole>(`/workspaces/${encodeURIComponent(id)}/roles`, body),
  editRole: (id: string, roleId: string, body: Partial<{ name: string; base: string; deny: string[] }>) => apiClient.patch<WorkspaceRole>(`/workspaces/${encodeURIComponent(id)}/roles/${encodeURIComponent(roleId)}`, body),
  removeRole: (id: string, roleId: string) => apiClient.delete<{ ok: true }>(`/workspaces/${encodeURIComponent(id)}/roles/${encodeURIComponent(roleId)}`),
  close: (id: string) => apiClient.delete<{ ok: true }>(`/workspaces/${encodeURIComponent(id)}`),
};

export function errorCode(err: unknown): string | undefined {
  const c = (err as { code?: unknown } | undefined)?.code;
  return typeof c === 'string' ? c : undefined;
}

export interface BulkResult {
  done: number;
  failed: number;
  results: { id: string; ok: boolean; status: number; message?: string }[];
}

export interface SavedView {
  id: string;
  name: string;
  shared: boolean;
  query: { q?: string; sort?: string; filters?: Record<string, string> };
  mine: boolean;
  owner: string | null;
}

export const API_BASE = `${(process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001').replace(/\/$/, '')}/apis/v1`;

export const records = {
  bulk: (e: string, body: { ids: string[]; op: 'update' | 'delete' | 'transition'; data?: Record<string, unknown>; action?: string }) => apiClient.post<BulkResult>(`/bulk/${entity(e).path}`, body),
  exportUrl: (e: string, params: Record<string, unknown>) => {
    const q = new URLSearchParams(qs(params)).toString();
    return `${API_BASE}/export/${entity(e).path}${q ? `?${q}` : ''}`;
  },
  search: (q: string, limit = 5) => apiClient.get<{ data: { entity: string; path: string; id: string; label: string; sub?: string }[] }>('/search', { params: { q, limit: String(limit) } }),
  views: (e: string) => apiClient.get<{ data: SavedView[] }>('/views', { params: { entity: e } }),
  saveView: (body: { entity: string; name: string; query: SavedView['query']; shared: boolean }) => apiClient.post<SavedView>('/views', body),
  removeView: (id: string) => apiClient.delete<{ ok: true }>(`/views/${encodeURIComponent(id)}`),
  trash: (e: string) => apiClient.get<{ data: any[]; keepDays: number | null }>(`/trash/${entity(e).path}`),
  restore: (e: string, id: string) => apiClient.post<any>(`/trash/${entity(e).path}/${encodeURIComponent(id)}/restore`, {}),
  purge: (e: string, id: string) => apiClient.delete<{ ok: true }>(`/trash/${entity(e).path}/${encodeURIComponent(id)}`),
};

export type ReactionCounts = { counts: Record<string, number>; mine: string[] };
export const reactions = {
  one: (e: string, id: string) => apiClient.get<ReactionCounts>(`/reactions/${entity(e).path}/${encodeURIComponent(id)}`),
  many: (e: string, ids: string[]) => apiClient.get<Record<string, ReactionCounts>>(`/reactions/${entity(e).path}`, { params: { ids: ids.join(',') } }),
  toggle: (e: string, id: string, emoji: string) => apiClient.post<ReactionCounts>(`/reactions/${entity(e).path}/${encodeURIComponent(id)}`, { emoji }),
};

export interface CommentRow {
  id: string;
  parentId: string | null;
  authorId: string;
  author: string;
  body: string;
  removed: boolean;
  createdAt: string;
  editedAt: string | null;
  resolvedAt: string | null;
  mine: boolean;
  canEdit: boolean;
}

export const comments = {
  thread: (e: string, id: string) => apiClient.get<{ data: CommentRow[]; canWrite: boolean; canModerate: boolean }>(`/comments/${entity(e).path}/${encodeURIComponent(id)}`),
  people: (e: string, id: string, q: string) => apiClient.get<{ data: { id: string; name: string }[] }>(`/comments/${entity(e).path}/${encodeURIComponent(id)}/people`, { params: { q } }),
  add: (e: string, id: string, body: string, parentId?: string) => apiClient.post<CommentRow>(`/comments/${entity(e).path}/${encodeURIComponent(id)}`, { body, ...(parentId ? { parentId } : {}) }),
  edit: (id: string, body: string) => apiClient.patch<CommentRow>(`/comments/${encodeURIComponent(id)}`, { body }),
  remove: (id: string) => apiClient.delete<{ ok: true }>(`/comments/${encodeURIComponent(id)}`),
  resolve: (id: string, resolved: boolean) => apiClient.post<{ ok: true }>(`/comments/${encodeURIComponent(id)}/resolve`, { resolved }),
};

export interface ImportUpload {
  id: string;
  fileName: string;
  columns: string[];
  sample: string[][];
  total: number;
  truncated: boolean;
  fields: { name: string; label: string; type: string; required: boolean }[];
  mapping: Record<string, string>;
  key: string | null;
}

export interface ImportCheck {
  total: number;
  creates: number;
  updates: number;
  skipped: number;
  errors: { row: number; field: string; message: string }[];
  moreErrors: number;
}

export interface ImportStatus {
  id: string;
  status: 'uploaded' | 'checked' | 'running' | 'done' | 'failed';
  total: number;
  done: number;
  report?: { created: number; updated: number; failedCount: number; failed: { row: number; message: string }[]; error?: string } | null;
}

export interface AuditEntry {
  id: string;
  action: 'create' | 'update' | 'delete';
  actorId: string | null;
  actorName: string;
  at: string;
  cause: string | null;
  changes: Record<string, [unknown, unknown]>;
}

export const imports = {
  upload: async (e: string, file: File): Promise<ImportUpload> => {
    const body = new FormData();
    body.append('file', file);
    const res = await fetch(`${API_BASE}/imports/${entity(e).path}`, { method: 'POST', body, credentials: 'include' });
    const json = await res.json().catch(() => ({}));
    if (!res.ok) throw json;
    return json as ImportUpload;
  },
  check: (id: string, mapping: Record<string, string>, key?: string | null) => apiClient.post<ImportCheck>(`/imports/${encodeURIComponent(id)}/check`, { mapping, ...(key ? { key } : {}) }),
  run: (id: string) => apiClient.post<{ id: string; status: string }>(`/imports/${encodeURIComponent(id)}/run`, {}),
  status: (id: string) => apiClient.get<ImportStatus>(`/imports/${encodeURIComponent(id)}`),
};

export interface JobRun {
  id: string;
  name: string;
  label: string;
  status: 'queued' | 'running' | 'done' | 'failed' | 'paused';
  total: number | null;
  done: number;
  progress: number;
  error: string | null;
  createdAt: string;
  startedAt: string | null;
  finishedAt: string | null;
}

export const jobs = {
  mine: () => apiClient.get<{ data: JobRun[] }>('/jobs'),
  status: (id: string) => apiClient.get<JobRun>(`/jobs/${encodeURIComponent(id)}`),
  start: (name: string, input: Record<string, unknown> = {}) => apiClient.post<JobRun>(`/jobs/${encodeURIComponent(name)}`, input),
};

export const audit = {
  of: (e: string, id: string) => apiClient.get<AuditEntry[]>('/audit', { params: { entity: e, recordId: id, limit: '100' } }),
};

export function errorMessage(err: unknown, fallback = t('error.generic')): string {
  const e = err as { message?: unknown; status?: number } | undefined;
  if (err instanceof Error && e?.status === undefined) {
    console.error(err);
    const offline = (err instanceof TypeError && /fetch|network|load failed/i.test(err.message)) || err.message === 'network';
    return offline ? t('error.offline') : fallback;
  }
  const m = e?.message;
  if (Array.isArray(m)) return m.map((x) => (typeof x === 'string' ? x : (x as { message?: string })?.message ?? '')).filter(Boolean).join('; ') || fallback;
  if (typeof m === 'string' && m) return m;
  if (m && typeof m === 'object' && 'message' in (m as object)) return String((m as { message: unknown }).message);
  return fallback;
}

export function fieldErrors(err: unknown): Record<string, string> {
  const list = (err as { errors?: unknown } | undefined)?.errors;
  const out: Record<string, string> = {};
  if (!Array.isArray(list)) return out;
  for (const e of list as { path?: unknown[]; message?: string }[]) {
    const key = Array.isArray(e?.path) && e.path.length ? String(e.path[0]) : '';
    if (key && e.message && !out[key]) out[key] = e.message;
  }
  return out;
}

export function errorStatus(err: unknown): number | undefined {
  const e = err as { status?: number; statusCode?: number } | undefined;
  return e?.status ?? e?.statusCode;
}
