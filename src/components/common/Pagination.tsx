import type { Pagination as P } from '@/types/api.types';
import { Button } from './Button';

export function Pagination({
  pagination,
  onChange,
}: {
  pagination: P;
  onChange: (page: number) => void;
}) {
  return (
    <nav aria-label="Пагінація" className="flex items-center justify-between gap-3 text-sm">
      <span className="text-gray-500">
        Сторінка {pagination.page} з {pagination.totalPages} · всього {pagination.total}
      </span>
      <div className="flex gap-2">
        <Button
          variant="secondary"
          size="sm"
          disabled={pagination.page <= 1}
          onClick={() => onChange(pagination.page - 1)}
        >
          ← Назад
        </Button>
        <Button
          variant="secondary"
          size="sm"
          disabled={!pagination.hasMore}
          onClick={() => onChange(pagination.page + 1)}
        >
          Далі →
        </Button>
      </div>
    </nav>
  );
}
