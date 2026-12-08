export function Loading({ label = 'Завантаження…' }: { label?: string }) {
  return (
    <div role="status" className="flex items-center justify-center gap-3 p-8 text-gray-500">
      <span
        className="size-6 animate-spin rounded-full border-2 border-primary-600 border-t-transparent"
        aria-hidden
      />
      <span>{label}</span>
    </div>
  );
}
