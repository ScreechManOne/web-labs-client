import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { lazy, Suspense, useState } from 'react';
import toast from 'react-hot-toast';
import { useParams } from 'react-router';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { Button } from '@/components/common/Button';
import { Card } from '@/components/common/Card';
import { DatePicker } from '@/components/common/DatePicker';
import { ErrorMessage } from '@/components/common/ErrorMessage';
import { Skeleton } from '@/components/common/Skeleton';
import { TASK_STATUSES } from '@/constants';
import { tasksService } from '@/services/projects.service';
import { getErrorMessage } from '@/utils/errors';
import { formatDate } from '@/utils/format';

// Tiptap — важка залежність, тому редактор завантажується лише на цій сторінці
const RichTextEditor = lazy(() => import('@/components/common/RichTextEditor'));

export default function TaskDetailPage() {
  const id = Number(useParams().id);
  const queryClient = useQueryClient();
  const {
    data: task,
    isLoading,
    isError,
    error,
  } = useQuery({ queryKey: ['task', id], queryFn: () => tasksService.getById(id) });
  const [description, setDescription] = useState('');
  const [due, setDue] = useState<Date | undefined>();

  // Синхронізуємо локальний стан форми з даними сервера під час рендеру,
  // коли прийшла нова версія задачі (без setState в useEffect)
  const [syncedTask, setSyncedTask] = useState<typeof task>();
  if (task && task !== syncedTask) {
    setSyncedTask(task);
    setDescription(task.description ?? '');
    setDue(task.dueDate ? new Date(task.dueDate) : undefined);
  }

  const save = useMutation({
    mutationFn: () =>
      tasksService.update(id, { description, dueDate: due ? due.toISOString() : null }),
    onSuccess: () => {
      toast.success('Задачу збережено');
      queryClient.invalidateQueries({ queryKey: ['task', id] });
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
    },
    onError: (err) => toast.error(getErrorMessage(err)),
  });

  if (isLoading) return <Skeleton className="h-96" />;
  if (isError || !task) return <ErrorMessage message={getErrorMessage(error)} />;

  return (
    <div className="space-y-4">
      <Breadcrumbs
        items={[
          { label: 'Дашборд', to: '/dashboard' },
          { label: 'Задачі', to: '/tasks' },
          { label: task.title },
        ]}
      />
      <h1 className="text-2xl font-bold">{task.title}</h1>
      <p className="text-sm text-gray-500">
        Статус: {TASK_STATUSES.find((s) => s.id === task.status)?.title} · Створено{' '}
        {formatDate(task.createdAt)}
      </p>
      <div className="grid gap-4 lg:grid-cols-[1fr_auto]">
        <Card>
          <h2 className="mb-2 font-semibold">Опис</h2>
          <Suspense fallback={<Skeleton className="h-40" />}>
            <RichTextEditor value={description} onChange={setDescription} />
          </Suspense>
        </Card>
        <Card>
          <h2 className="mb-2 font-semibold">Термін виконання</h2>
          <DatePicker value={due} onChange={setDue} />
          <p className="mt-2 text-sm">{due ? formatDate(due) : 'Не задано'}</p>
        </Card>
      </div>
      <Button onClick={() => save.mutate()} isLoading={save.isPending}>
        Зберегти
      </Button>
    </div>
  );
}
