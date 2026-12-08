import type { AuthResponse } from '@/types/api.types';
import { api } from './api';

export const authService = {
  login: (email: string, password: string) =>
    api.post<AuthResponse>('/auth/login', { email, password }).then((r) => r.data),
  register: (name: string, email: string, password: string) =>
    api.post<AuthResponse>('/auth/register', { name, email, password }).then((r) => r.data),
  logout: (refreshToken: string | null) =>
    api.post('/auth/logout', { refreshToken }).catch(() => undefined),
};
