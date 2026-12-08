import type {
  CursorResponse,
  PaginatedResponse,
  Project,
  Task,
  TaskStatus,
} from '@/types/api.types';
import { api } from './api';

export const projectsService = {
  getAll: (search = '') =>
    api
      .get<PaginatedResponse<Project>>('/projects', { params: { search, limit: 100 } })
      .then((r) => r.data),
  create: (name: string, description?: string) =>
    api.post<Project>('/projects', { name, description }).then((r) => r.data),
};

export const tasksService = {
  byProject: (projectId: number, params: Record<string, string | number | undefined> = {}) =>
    api
      .get<PaginatedResponse<Task>>(`/projects/${projectId}/tasks`, {
        params: { limit: 100, ...params },
      })
      .then((r) => r.data),
  page: (projectId: number, cursor: number | null, search = '') =>
    api
      .get<CursorResponse<Task> | PaginatedResponse<Task>>(`/projects/${projectId}/tasks`, {
        params: {
          limit: 20,
          sortBy: 'createdAt',
          order: 'desc',
          search,
          ...(cursor ? { cursor } : {}),
        },
      })
      .then((r) => r.data),
  getById: (id: number) => api.get<Task>(`/tasks/${id}`).then((r) => r.data),
  create: (projectId: number, data: Partial<Task>) =>
    api.post<Task>(`/projects/${projectId}/tasks`, data).then((r) => r.data),
  update: (id: number, data: Partial<Task>) =>
    api.put<Task>(`/tasks/${id}`, data).then((r) => r.data),
  move: (id: number, status: TaskStatus, position: number) =>
    api.patch<Task>(`/tasks/${id}/move`, { status, position }).then((r) => r.data),
};
