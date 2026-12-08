import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { lazy, Suspense, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { Link } from 'react-router';
import { Card } from '@/components/common/Card';
import { ErrorMessage } from '@/components/common/ErrorMessage';
import { KanbanBoard } from '@/components/common/KanbanBoard';
import { PageTransition } from '@/components/common/PageTransition';
import { SearchSelect } from '@/components/common/SearchSelect';
import { Skeleton } from '@/components/common/Skeleton';
import { Tabs } from '@/components/common/Tabs';
import { useSocketEvent } from '@/hooks/useSocket';
import { projectsService, tasksService } from '@/services/projects.service';
import { socket } from '@/services/socket';
import { useAuthStore } from '@/stores/authStore';
import type { Task, TaskStatus } from '@/types/api.types';
import { getErrorMessage } from '@/utils/errors';

const StatsChart = lazy(() => import('@/components/common/StatsChart'));

const sections = [
  {
    to: '/users',
    title: 'Користувачі',
    text: 'Перегляд і керування обліковими записами',
    icon: '👥',
  },
  {
    to: '/tasks',
    title: 'Задачі',
    text: 'Стрічка задач з пошуком і нескінченною прокруткою',
    icon: '✅',
  },
  { to: '/profile', title: 'Профіль', text: 'Аватар і особисті дані', icon: '👤' },
];

function Board() {
  const queryClient = useQueryClient();
  const projects = useQuery({ queryKey: ['projects'], queryFn: () => projectsService.getAll() });
  const [project, setProject] = useState<{ id: number; label: string } | null>(null);
  const projectId = project?.id ?? projects.data?.data[0]?.id;

  const tasks = useQuery({
    queryKey: ['tasks', projectId],
    queryFn: () => tasksService.byProject(projectId!),
    enabled: !!projectId,
  });

  // Кімната проєкту для real-time оновлень дошки
  useEffect(() => {
    if (!projectId) return;
    socket.emit('room:join', { projectId });
    return () => {
      socket.emit('room:leave', { projectId });
    };
  }, [projectId]);
  const refresh = () => queryClient.invalidateQueries({ queryKey: ['tasks', projectId] });
  useSocketEvent<Task>('task:created', refresh);
  useSocketEvent<Task>('task:updated', refresh);
  useSocketEvent<Task>('task:moved', refresh);
  useSocketEvent<{ id: number }>('task:deleted', refresh);

  const move = useMutation({
    mutationFn: ({ id, status, position }: { id: number; status: TaskStatus; position: number }) =>
      tasksService.move(id, status, position),
    // Оптимістичне оновлення: картка переміщується одразу
    onMutate: async ({ id, status, position }) => {
      await queryClient.cancelQueries({ queryKey: ['tasks', projectId] });
      const prev = queryClient.getQueryData(['tasks', projectId]);
      queryClient.setQueryData(['tasks', projectId], (old: { data: Task[] } | undefined) =>
        old
          ? {
              ...old,
              data: old.data.map((t) =>
                t.id === id ? { ...t, status, position: position - 0.5 } : t
              ),
            }
          : old
      );
      return { prev };
    },
    onError: (err, _v, ctx) => {
      queryClient.setQueryData(['tasks', projectId], ctx?.prev);
      toast.error(getErrorMessage(err));
    },
    onSettled: refresh,
  });

  if (projects.isLoading) return <Skeleton className="h-64" />;
  if (!projects.data?.data.length)
    return (
      <p className="text-sm text-gray-500">Немає проєктів. Створіть проєкт через API або seed.</p>
    );
  const options = projects.data.data.map((p) => ({ id: p.id, label: p.name }));

  return (
    <div className="space-y-4">
      <div className="max-w-sm">
        <SearchSelect
          options={options}
          value={project ?? options[0]}
          onChange={setProject}
          placeholder="Оберіть проєкт"
        />
      </div>
      {tasks.isError && (
        <ErrorMessage message={getErrorMessage(tasks.error)} onRetry={() => tasks.refetch()} />
      )}
      {tasks.isLoading ? (
        <Skeleton className="h-64" />
      ) : (
        <KanbanBoard
          tasks={tasks.data?.data ?? []}
          onMove={(id, status, position) => move.mutate({ id, status, position })}
        />
      )}
    </div>
  );
}

export default function DashboardPage() {
  const user = useAuthStore((s) => s.user);
  return (
    <PageTransition>
      <h1 className="text-2xl font-bold">Вітаємо, {user?.name}!</h1>
      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        {sections.map((s) => (
          <Link key={s.to} to={s.to}>
            <Card className="h-full transition hover:border-primary-400 hover:shadow-md">
              <div className="text-2xl" aria-hidden>
                {s.icon}
              </div>
              <h2 className="mt-2 font-semibold">{s.title}</h2>
              <p className="text-sm text-gray-500">{s.text}</p>
            </Card>
          </Link>
        ))}
      </div>
      <div className="mt-6">
        <Tabs
          tabs={[
            {
              label: 'Дошка',
              content: <Board />,
            },
            {
              label: 'Статистика',
              content: (
                <Card>
                  <h2 className="mb-3 font-semibold">Задачі за статусами</h2>
                  <Suspense fallback={<Skeleton className="h-64" />}>
                    <StatsChart />
                  </Suspense>
                </Card>
              ),
            },
          ]}
        />
      </div>
    </PageTransition>
  );
}
