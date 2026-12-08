import type {
  AppNotification,
  PaginatedResponse,
  StatsOverview,
  UploadedFile,
} from '@/types/api.types';
import { api } from './api';

export const statsService = {
  overview: () => api.get<StatsOverview>('/stats').then((r) => r.data),
};

export const notificationsService = {
  list: () =>
    api
      .get<PaginatedResponse<AppNotification> & { unread: number }>('/notifications', {
        params: { limit: 50 },
      })
      .then((r) => r.data),
  markRead: (id: number) => api.post(`/notifications/${id}/read`),
  markAllRead: () => api.post('/notifications/read-all'),
};

export const filesService = {
  upload: (file: Blob, filename: string) => {
    const form = new FormData();
    form.append('file', file, filename);
    return api
      .post<UploadedFile>('/files/upload', form, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
      .then((r) => r.data);
  },
  url: (id: number) => `${api.defaults.baseURL}/files/${id}`,
};
