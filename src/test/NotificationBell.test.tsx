import { act, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { NotificationBell } from '@/components/common/NotificationBell';
import { useSocketEvent } from '@/hooks/useSocket';
import { useNotificationStore } from '@/stores/notificationStore';
import type { AppNotification } from '@/types/api.types';

// Мок сокета: зберігаємо обробники, щоб імітувати подію сервера
const handlers = new Map<string, Set<(p: unknown) => void>>();
vi.mock('@/services/socket', () => ({
  socket: {
    on: vi.fn((event: string, fn: (p: unknown) => void) => {
      if (!handlers.has(event)) handlers.set(event, new Set());
      handlers.get(event)!.add(fn);
    }),
    off: vi.fn((event: string, fn: (p: unknown) => void) => handlers.get(event)?.delete(fn)),
  },
  connectSocket: vi.fn(),
  disconnectSocket: vi.fn(),
}));

function Listener() {
  const add = useNotificationStore((s) => s.add);
  useSocketEvent<AppNotification>('notification', add);
  return null;
}

const notification: AppNotification = {
  id: 1,
  type: 'SYSTEM',
  priority: 'NORMAL',
  title: 'Привіт',
  createdAt: new Date().toISOString(),
};

describe('NotificationBell', () => {
  beforeEach(() => {
    handlers.clear();
    useNotificationStore.getState().clear();
  });

  it('оновлює лічильник при отриманні події notification', () => {
    render(
      <>
        <Listener />
        <NotificationBell />
      </>
    );
    expect(screen.queryByTestId('unread-count')).not.toBeInTheDocument();
    act(() => handlers.get('notification')!.forEach((fn) => fn(notification)));
    expect(screen.getByTestId('unread-count')).toHaveTextContent('1');
  });

  it('знімає власний обробник при розмонтуванні', () => {
    const { unmount } = render(<Listener />);
    expect(handlers.get('notification')?.size).toBe(1);
    unmount();
    expect(handlers.get('notification')?.size).toBe(0);
  });
});
