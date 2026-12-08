export type Role = 'USER' | 'ADMIN' | 'MODERATOR';

export interface User {
  id: number;
  name: string;
  email: string;
  role: Role;
  age?: number | null;
  phone?: string | null;
  createdAt: string;
}

export interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasMore: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: Pagination;
}

export interface CursorResponse<T> {
  data: T[];
  nextCursor: number | null;
}

export interface ApiError {
  error: string;
  details?: Record<string, string>;
}

export interface AuthResponse {
  user: User;
  accessToken: string;
  refreshToken: string;
}

export type TaskStatus = 'TODO' | 'IN_PROGRESS' | 'REVIEW' | 'DONE';
export type Priority = 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';

export interface Project {
  id: number;
  name: string;
  description?: string | null;
  createdAt: string;
  owner?: { id: number; name: string };
  _count?: { tasks: number; members: number };
}

export interface Task {
  id: number;
  title: string;
  description?: string | null;
  status: TaskStatus;
  priority: Priority;
  position: number;
  dueDate?: string | null;
  projectId: number;
  assigneeId?: number | null;
  assignee?: { id: number; name: string } | null;
  createdAt: string;
}

export interface AppNotification {
  id: number;
  type: 'TASK_ASSIGNED' | 'TASK_UPDATED' | 'COMMENT_ADDED' | 'PROJECT_INVITE' | 'SYSTEM';
  priority: 'LOW' | 'NORMAL' | 'HIGH';
  title: string;
  body?: string | null;
  readAt?: string | null;
  createdAt: string;
}

export interface StatsOverview {
  byStatus: { status: TaskStatus; count: number }[];
  byPriority: { priority: Priority; count: number }[];
  users: number;
  projects: number;
}

export interface UploadedFile {
  id: number;
  originalName: string;
  mimeType: string;
  size: number;
}
