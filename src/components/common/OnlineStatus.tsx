import { useOnlineStore } from '@/stores/onlineStore';

export function OnlineStatus({ userId }: { userId: number }) {
  const online = useOnlineStore((s) => s.ids.has(userId));
  return (
    <span className="inline-flex items-center gap-1.5 text-xs">
      <span
        className={`size-2 rounded-full ${online ? 'bg-green-500' : 'bg-gray-400'}`}
        aria-hidden
      />
      {online ? 'онлайн' : 'офлайн'}
    </span>
  );
}
