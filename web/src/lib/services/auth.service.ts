import { apiClient } from './api-client';
import {
    BackendLoginResponse,
    BackendMeResponse,
    LoginPayload,
    LoginResponse,
    transformUser,
} from './auth.types';

class AuthService {
    async login(payload: LoginPayload): Promise<LoginResponse> {
        const response = await apiClient.post<BackendLoginResponse>('/auth/login', payload, { skipAuth: true, noRedirect: true });
        return { user: transformUser(response.user), expiresAt: response.expiresAt };
    }

    async getProfile() {
        const response = await apiClient.get<BackendMeResponse>('/auth/me', { noRedirect: true });
        return transformUser(response.user);
    }

    async logout(): Promise<void> {
        try {
            await apiClient.post('/auth/logout', undefined, { skipAuth: true });
        } catch {
        }
    }
}

export const authService = new AuthService();
