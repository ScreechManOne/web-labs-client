import { useQuery } from '@tanstack/react-query';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { TASK_STATUSES } from '@/constants';
import { statsService } from '@/services/misc.service';
import { Skeleton } from './Skeleton';

/** Графік задач за статусами. Recharts потрапляє лише в чанк дашборду */
export default function StatsChart() {
  const { data, isLoading } = useQuery({ queryKey: ['stats'], queryFn: statsService.overview });
  if (isLoading || !data) return <Skeleton className="h-64" />;
  const chartData = TASK_STATUSES.map((s) => ({
    name: s.title,
    count: data.byStatus.find((b) => b.status === s.id)?.count ?? 0,
  }));
  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
          <XAxis dataKey="name" fontSize={12} />
          <YAxis allowDecimals={false} fontSize={12} />
          <Tooltip />
          <Bar dataKey="count" name="Задач" fill="#4f46e5" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
