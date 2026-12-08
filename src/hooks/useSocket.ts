import { useQueryClient } from '@tanstack/react-query';
import { useEffect, useRef } from 'react';
import toast from 'react-hot-toast';
import { notificationsService } from '@/services/misc.service';
import { connectSocket, disconnectSocket, socket } from '@/services/socket';
import { useAuthStore } from '@/stores/authStore';
import { useNotificationStore } from '@/stores/notificationStore';
import { useOnlineStore } from '@/stores/onlineStore';
import type { AppNotification } from '@/types/api.types';

/** Підписка на подію сокета; при розмонтуванні знімає лише СВІЙ обробник (за посиланням). */
export function useSocketEvent<T>(event: string, handler: (payload: T) => void) {
  const ref = useRef(handler);
  useEffect(() => {
    ref.current = handler;
  });
  useEffect(() => {
    const listener = (payload: T) => ref.current(payload);
    socket.on(event, listener);
    return () => {
      socket.off(event, listener);
    };
  }, [event]);
}

/** Викликається один раз у Layout: підключення за токеном, глобальні події, відключення при виході. */
export function useSocketConnection() {
  const token = useAuthStore((s) => s.accessToken);
  const queryClient = useQueryClient();
  const addNotification = useNotificationStore((s) => s.add);
  const setNotifications = useNotificationStore((s) => s.set);
  const online = useOnlineStore();
  const lastSeq = useRef(0);

  useEffect(() => {
    if (!token) {
      disconnectSocket();
      return;
    }
    connectSocket(token);
    notificationsService
      .list()
      .then((r) => setNotifications(r.data))
      .catch(() => undefined);
    return () => disconnectSocket();
  }, [token, setNotifications]);

  useSocketEvent<AppNotification>('notification', (n) => {
    addNotification(n);
    toast(n.title, { icon: n.priority === 'HIGH' ? '❗' : '🔔' });
  });
  useSocketEvent<{ action: string; _seq?: number }>('users:changed', (p) => {
    if (p._seq) lastSeq.current = p._seq;
    queryClient.invalidateQueries({ queryKey: ['users'] });
  });
  useSocketEvent<number[]>('users:online', (ids) => online.setAll(ids));
  useSocketEvent<{ userId: number }>('user:online', ({ userId }) => online.add(userId));
  useSocketEvent<{ userId: number }>('user:offline', ({ userId }) => online.remove(userId));
  useSocketEvent<{ message: string }>('error:event', (e) => toast.error(e.message));
  useSocketEvent<Error>('connect_error', (err) => {
    if (err.message === 'unauthorized')
      toast.error('Сесія реального часу: потрібен повторний вхід');
  });
  // Після перепідключення — запит пропущених подій і оновлення кешу
  useSocketEvent<void>('connect', () => {
    if (lastSeq.current > 0) {
      socket.emit('events:sync', { lastSeq: lastSeq.current }, () => {
        queryClient.invalidateQueries();
      });
    }
  });
}
