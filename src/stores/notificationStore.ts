import { create } from 'zustand';
import type { AppNotification } from '@/types/api.types';

const MAX_ITEMS = 50;

interface NotificationState {
  items: AppNotification[];
  set: (items: AppNotification[]) => void;
  add: (n: AppNotification) => void;
  markRead: (id: number) => void;
  markAllRead: () => void;
  clear: () => void;
}

export const useNotificationStore = create<NotificationState>()((set) => ({
  items: [],
  set: (items) => set({ items: items.slice(0, MAX_ITEMS) }),
  add: (n) =>
    set((s) => ({ items: [n, ...s.items.filter((i) => i.id !== n.id)].slice(0, MAX_ITEMS) })),
  markRead: (id) =>
    set((s) => ({
      items: s.items.map((i) => (i.id === id ? { ...i, readAt: new Date().toISOString() } : i)),
    })),
  markAllRead: () =>
    set((s) => ({
      items: s.items.map((i) => (i.readAt ? i : { ...i, readAt: new Date().toISOString() })),
    })),
  clear: () => set({ items: [] }),
}));

/** Селектор кількості непрочитаних */
export const selectUnreadCount = (s: NotificationState) => s.items.filter((i) => !i.readAt).length;
