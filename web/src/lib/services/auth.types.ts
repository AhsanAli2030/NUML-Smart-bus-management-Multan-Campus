import { User } from '@/lib/stores/auth.store';

export interface LoginPayload {
    email: string;
    password: string;
}

export interface RegisterPayload {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
}

export interface BackendUser {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    fullName?: string;
    roles: string[];
}

export interface BackendLoginResponse {
    user: BackendUser;
    expiresAt: number;
}

export interface BackendMeResponse {
    user: BackendUser;
}

export interface LoginResponse {
    user: User;
    expiresAt: number;
}

export function transformUser(backendUser: BackendUser): User {
    return {
        id: backendUser.id,
        email: backendUser.email,
        firstName: backendUser.firstName,
        lastName: backendUser.lastName,
        fullName: backendUser.fullName || `${backendUser.firstName} ${backendUser.lastName}`.trim(),
        avatar: undefined,
        roles: backendUser.roles,
    };
}
