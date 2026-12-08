import { useInfiniteQuery, useQuery } from '@tanstack/react-query';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { Badge } from '@/components/common/Badge';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { Input } from '@/components/common/Input';
import { Loading } from '@/components/common/Loading';
import { SearchSelect } from '@/components/common/SearchSelect';
import { Skeleton } from '@/components/common/Skeleton';
import { PRIORITY_LABELS, TASK_STATUSES } from '@/constants';
import { useDebounce } from '@/hooks/useDebounce';
import { projectsService, tasksService } from '@/services/projects.service';
import type { Task } from '@/types/api.types';
import { formatDate } from '@/utils/format';

/** Стрічка задач з нескінченною прокруткою (useInfiniteQuery + IntersectionObserver) */
export default function TasksPage() {
  const projects = useQuery({ queryKey: ['projects'], queryFn: () => projectsService.getAll() });
  const [project, setProject] = useState<{ id: number; label: string } | null>(null);
  const [search, setSearch] = useState('');
  const debounced = useDebounce(search);
  const projectId = project?.id ?? projects.data?.data[0]?.id;
  const sentinel = useRef<HTMLDivElement>(null);

  const query = useInfiniteQuery({
    queryKey: ['tasks', 'feed', projectId, debounced],
    enabled: !!projectId,
    initialPageParam: null as number | null,
    queryFn: ({ pageParam }) => tasksService.page(projectId!, pageParam, debounced),
    getNextPageParam: (last) => {
      if ('nextCursor' in last) return last.nextCursor ?? undefined;
      return last.pagination.hasMore ? last.data.at(-1)?.id : undefined;
    },
  });
  const { fetchNextPage, hasNextPage, isFetchingNextPage } = query;

  useEffect(() => {
    const el = sentinel.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && hasNextPage && !isFetchingNextPage) fetchNextPage();
      },
      { rootMargin: '200px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [fetchNextPage, hasNextPage, isFetchingNextPage]);

  const tasks: Task[] = query.data?.pages.flatMap((p) => p.data) ?? [];
  const options = projects.data?.data.map((p) => ({ id: p.id, label: p.name })) ?? [];

  return (
    <div className="space-y-4">
      <Breadcrumbs items={[{ label: 'Дашборд', to: '/dashboard' }, { label: 'Задачі' }]} />
      <h1 className="text-2xl font-bold">Задачі</h1>
      <div className="flex flex-wrap gap-3">
        <div className="w-64">
          <SearchSelect
            options={options}
            value={project ?? options[0] ?? null}
            onChange={setProject}
            placeholder="Проєкт"
          />
        </div>
        <Input
          className="max-w-xs"
          placeholder="Пошук задач…"
          aria-label="Пошук задач"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
      {query.isLoading && <Skeleton className="h-40" />}
      <ul className="space-y-2">
        {tasks.map((t) => (
          <li key={t.id}>
            <Link
              to={`/tasks/${t.id}`}
              className="flex items-center justify-between rounded-lg border border-gray-200 bg-white p-3 hover:border-primary-400 dark:border-gray-800 dark:bg-gray-900"
            >
              <span className="font-medium">{t.title}</span>
              <span className="flex items-center gap-2 text-xs">
                <Badge tone="blue">{TASK_STATUSES.find((s) => s.id === t.status)?.title}</Badge>
                <Badge tone={t.priority === 'URGENT' ? 'red' : 'gray'}>
                  {PRIORITY_LABELS[t.priority]}
                </Badge>
                {t.dueDate && <span className="text-gray-500">до {formatDate(t.dueDate)}</span>}
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <div ref={sentinel} />
      {isFetchingNextPage && <Loading label="Завантаження ще…" />}
      {!hasNextPage && tasks.length > 0 && (
        <p className="text-center text-sm text-gray-400">Це всі задачі</p>
      )}
    </div>
  );
}
