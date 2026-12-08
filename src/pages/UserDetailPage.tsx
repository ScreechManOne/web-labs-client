import { useQuery } from '@tanstack/react-query';
import { Link, useParams } from 'react-router';
import { Badge } from '@/components/common/Badge';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { Button } from '@/components/common/Button';
import { Card } from '@/components/common/Card';
import { ErrorMessage } from '@/components/common/ErrorMessage';
import { OnlineStatus } from '@/components/common/OnlineStatus';
import { Skeleton } from '@/components/common/Skeleton';
import { ROLE_LABELS } from '@/constants';
import { usersService } from '@/services/users.service';
import { getErrorMessage } from '@/utils/errors';
import { formatDate } from '@/utils/format';

export default function UserDetailPage() {
  const id = Number(useParams().id);
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['users', 'detail', id],
    queryFn: () => usersService.getById(id),
  });
  if (isLoading) return <Skeleton className="h-48 max-w-lg" />;
  if (isError || !data) return <ErrorMessage message={getErrorMessage(error)} />;
  return (
    <div className="max-w-lg">
      <Breadcrumbs
        items={[
          { label: 'Дашборд', to: '/dashboard' },
          { label: 'Користувачі', to: '/users' },
          { label: data.name },
        ]}
      />
      <Card className="space-y-2">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-bold">{data.name}</h1>
          <OnlineStatus userId={data.id} />
        </div>
        <p className="text-sm">Email: {data.email}</p>
        <p className="text-sm">
          Роль: <Badge>{ROLE_LABELS[data.role]}</Badge>
        </p>
        {data.age && <p className="text-sm">Вік: {data.age}</p>}
        {data.phone && <p className="text-sm">Телефон: {data.phone}</p>}
        <p className="text-sm text-gray-500">Зареєстровано: {formatDate(data.createdAt)}</p>
        <Link to={`/users/${data.id}/edit`}>
          <Button className="mt-2">Редагувати</Button>
        </Link>
      </Card>
    </div>
  );
}
