import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { Link } from 'react-router';
import { Badge } from '@/components/common/Badge';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { Button } from '@/components/common/Button';
import { ConfirmDialog } from '@/components/common/ConfirmDialog';
import { ErrorMessage } from '@/components/common/ErrorMessage';
import { Input } from '@/components/common/Input';
import { OnlineStatus } from '@/components/common/OnlineStatus';
import { Pagination } from '@/components/common/Pagination';
import { TableSkeleton } from '@/components/common/Skeleton';
import { Table, type Column } from '@/components/common/Table';
import { ROLE_LABELS } from '@/constants';
import { useDebounce } from '@/hooks/useDebounce';
import { usersService, type UsersQuery } from '@/services/users.service';
import type { User } from '@/types/api.types';
import { getErrorMessage } from '@/utils/errors';
import { formatDate } from '@/utils/format';

export default function UsersListPage() {
  const queryClient = useQueryClient();
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState<NonNullable<UsersQuery['sortBy']>>('createdAt');
  const [order, setOrder] = useState<'asc' | 'desc'>('desc');
  const [toDelete, setToDelete] = useState<User | null>(null);
  const debounced = useDebounce(search);

  const { data, isLoading, isError, error, refetch, isFetching } = useQuery({
    queryKey: ['users', page, debounced, sortBy, order],
    queryFn: () => usersService.getAll({ page, limit: 10, search: debounced, sortBy, order }),
    placeholderData: keepPreviousData,
  });

  const remove = useMutation({
    mutationFn: (id: number) => usersService.remove(id),
    onSuccess: () => {
      toast.success('Користувача видалено');
      queryClient.invalidateQueries({ queryKey: ['users'] });
      setToDelete(null);
    },
    onError: (err) => toast.error(getErrorMessage(err)),
  });

  const columns: Column<User>[] = [
    {
      key: 'name',
      header: "Ім'я",
      render: (u) => (
        <Link to={`/users/${u.id}`} className="font-medium text-primary-600 hover:underline">
          {u.name}
        </Link>
      ),
    },
    { key: 'email', header: 'Email', render: (u) => u.email },
    {
      key: 'role',
      header: 'Роль',
      render: (u) => (
        <Badge tone={u.role === 'ADMIN' ? 'red' : u.role === 'MODERATOR' ? 'yellow' : 'gray'}>
          {ROLE_LABELS[u.role]}
        </Badge>
      ),
    },
    { key: 'status', header: 'Статус', render: (u) => <OnlineStatus userId={u.id} /> },
    {
      key: 'createdAt',
      header: 'Створено',
      render: (u) => formatDate(u.createdAt),
      className: 'hidden md:table-cell',
    },
    {
      key: 'actions',
      header: 'Дії',
      render: (u) => (
        <div className="flex gap-2">
          <Link to={`/users/${u.id}/edit`}>
            <Button size="sm" variant="secondary">
              Редагувати
            </Button>
          </Link>
          <Button size="sm" variant="danger" onClick={() => setToDelete(u)}>
            Видалити
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      <Breadcrumbs items={[{ label: 'Дашборд', to: '/dashboard' }, { label: 'Користувачі' }]} />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold">Користувачі</h1>
        <Link to="/users/create">
          <Button>+ Додати</Button>
        </Link>
      </div>
      <div className="flex flex-wrap gap-3">
        <Input
          placeholder="Пошук за ім'ям або email…"
          aria-label="Пошук"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          className="max-w-xs"
        />
        <select
          aria-label="Сортувати за"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
          className="rounded-lg border border-gray-300 px-3 text-sm dark:border-gray-700 dark:bg-gray-900"
        >
          <option value="createdAt">Дата створення</option>
          <option value="name">Ім'я</option>
          <option value="email">Email</option>
          <option value="role">Роль</option>
        </select>
        <Button
          variant="secondary"
          onClick={() => setOrder((o) => (o === 'asc' ? 'desc' : 'asc'))}
          aria-label="Змінити напрям сортування"
        >
          {order === 'asc' ? '↑ За зростанням' : '↓ За спаданням'}
        </Button>
        {isFetching && !isLoading && (
          <span className="self-center text-xs text-gray-400">оновлення…</span>
        )}
      </div>
      {isError && <ErrorMessage message={getErrorMessage(error)} onRetry={() => refetch()} />}
      {isLoading ? (
        <TableSkeleton cols={5} />
      ) : (
        data && (
          <>
            <Table columns={columns} rows={data.data} empty="Користувачів не знайдено" />
            <Pagination pagination={data.pagination} onChange={setPage} />
          </>
        )
      )}
      <ConfirmDialog
        open={!!toDelete}
        title="Видалити користувача?"
        description={
          toDelete
            ? `Обліковий запис «${toDelete.name}» буде видалено без можливості відновлення.`
            : ''
        }
        confirmText="Видалити"
        isLoading={remove.isPending}
        onConfirm={() => toDelete && remove.mutate(toDelete.id)}
        onClose={() => setToDelete(null)}
      />
    </div>
  );
}
