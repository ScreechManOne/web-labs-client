import { Popover, PopoverButton, PopoverPanel } from '@headlessui/react';
import { notificationsService } from '@/services/misc.service';
import { selectUnreadCount, useNotificationStore } from '@/stores/notificationStore';
import { formatDate } from '@/utils/format';

export function NotificationBell() {
  const items = useNotificationStore((s) => s.items);
  const unread = useNotificationStore(selectUnreadCount);
  const markRead = useNotificationStore((s) => s.markRead);
  const markAllRead = useNotificationStore((s) => s.markAllRead);

  return (
    <Popover className="relative">
      <PopoverButton
        aria-label={`Сповіщення: ${unread} непрочитаних`}
        className="relative rounded-lg p-2 hover:bg-gray-100 dark:hover:bg-gray-800"
      >
        <span aria-hidden>🔔</span>
        {unread > 0 && (
          <span
            data-testid="unread-count"
            className="absolute -top-0.5 -right-0.5 min-w-5 rounded-full bg-red-600 px-1 text-center text-xs font-bold text-white"
          >
            {unread}
          </span>
        )}
      </PopoverButton>
      <PopoverPanel
        anchor="bottom end"
        className="z-50 w-80 rounded-xl border border-gray-200 bg-white p-2 shadow-xl dark:border-gray-800 dark:bg-gray-900"
      >
        <div className="flex items-center justify-between px-2 py-1">
          <span className="font-semibold">Сповіщення</span>
          {unread > 0 && (
            <button
              className="text-xs text-primary-600"
              onClick={() => {
                markAllRead();
                notificationsService.markAllRead().catch(() => undefined);
              }}
            >
              Прочитати всі
            </button>
          )}
        </div>
        <ul className="max-h-96 overflow-y-auto">
          {items.length === 0 && (
            <li className="px-2 py-6 text-center text-sm text-gray-500">Немає сповіщень</li>
          )}
          {items.map((n) => (
            <li key={n.id}>
              <button
                className={`w-full rounded-lg px-2 py-2 text-left text-sm hover:bg-gray-50 dark:hover:bg-gray-800 ${n.readAt ? 'opacity-60' : ''}`}
                onClick={() => {
                  markRead(n.id);
                  notificationsService.markRead(n.id).catch(() => undefined);
                }}
              >
                <span className="font-medium">
                  {n.priority === 'HIGH' && '❗ '}
                  {n.title}
                </span>
                {n.body && <span className="block text-gray-500">{n.body}</span>}
                <span className="block text-xs text-gray-400">{formatDate(n.createdAt)}</span>
              </button>
            </li>
          ))}
        </ul>
      </PopoverPanel>
    </Popover>
  );
}
