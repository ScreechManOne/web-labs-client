export const APP_NAME = import.meta.env.VITE_APP_NAME ?? 'TaskFlow';
export const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3000/api';
export const SOCKET_URL = import.meta.env.VITE_SOCKET_URL ?? 'http://localhost:3000';

export const TASK_STATUSES = [
  { id: 'TODO', title: 'До виконання' },
  { id: 'IN_PROGRESS', title: 'В роботі' },
  { id: 'REVIEW', title: 'На перевірці' },
  { id: 'DONE', title: 'Готово' },
] as const;

export const PRIORITY_LABELS = {
  LOW: 'Низький',
  MEDIUM: 'Середній',
  HIGH: 'Високий',
  URGENT: 'Терміновий',
} as const;
export const ROLE_LABELS = {
  USER: 'Користувач',
  MODERATOR: 'Модератор',
  ADMIN: 'Адміністратор',
} as const;
