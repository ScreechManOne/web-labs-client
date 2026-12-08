import type { PaginatedResponse, User } from '@/types/api.types';
import { api } from './api';

export interface UsersQuery {
  page?: number;
  limit?: number;
  search?: string;
  sortBy?: 'name' | 'email' | 'createdAt' | 'role';
  order?: 'asc' | 'desc';
  role?: string;
}

export type UserInput = { name: string; email: string; age?: number; phone?: string };

/** Лише HTTP-запити — без стану */
export const usersService = {
  getAll: (params: UsersQuery) =>
    api.get<PaginatedResponse<User>>('/users', { params }).then((r) => r.data),
  getById: (id: number) => api.get<User>(`/users/${id}`).then((r) => r.data),
  create: (data: UserInput) =>
    api.post<User & { tempPassword: string }>('/users', data).then((r) => r.data),
  update: (id: number, data: Partial<UserInput>) =>
    api.put<User>(`/users/${id}`, data).then((r) => r.data),
  remove: (id: number) => api.delete(`/users/${id}`).then(() => undefined),
};
