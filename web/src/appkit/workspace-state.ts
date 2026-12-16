import { create } from 'zustand';
import { useAuthStore } from '@/lib/stores';
import { SPEC } from './spec';

interface WorkspaceState {
  synced: boolean;
  id: string | null;
  name: string | null;
  role: string | null;
  manage: boolean;
  owner: boolean;
  set: (s: Partial<Omit<WorkspaceState, 'set'>>) => void;
}

export const useWorkspace = create<WorkspaceState>((set) => ({ synced: false, id: null, name: null, role: null, manage: false, owner: false, set: (s) => set(s) }));

const WORKSPACE_ROLES = new Set(SPEC.tenancy?.roles.map((r) => r.name) ?? []);

export function withWorkspaceRole(roles: readonly string[], role: string | null): string[] {
  const own = roles.filter((r) => !WORKSPACE_ROLES.has(r));
  return role ? [role, ...own] : own;
}

export function useWorkspaceReady(): boolean {
  const synced = useWorkspace((s) => s.synced);
  const signedIn = useAuthStore((s) => s.isAuthenticated);
  return !SPEC.tenancy || !signedIn || synced;
}

