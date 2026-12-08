import { Link } from 'react-router';
import { Button } from '@/components/common/Button';
import { Card } from '@/components/common/Card';
import { PageTransition } from '@/components/common/PageTransition';
import { APP_NAME } from '@/constants';

const features = [
  { title: 'Канбан-дошка', text: 'Перетягуйте задачі між статусами мишею або клавіатурою.' },
  {
    title: 'Реальний час',
    text: 'Зміни колег, сповіщення й онлайн-статус — миттєво через WebSocket.',
  },
  { title: 'Працює офлайн', text: 'PWA: застосунок відкривається навіть без мережі.' },
];

export default function HomePage() {
  return (
    <PageTransition>
      <section className="py-10 text-center">
        <h1 className="text-3xl font-bold sm:text-5xl">{APP_NAME}</h1>
        <p className="mx-auto mt-4 max-w-2xl text-gray-600 dark:text-gray-400">
          Система управління проєктами та задачами для невеликих команд.
        </p>
        <Link to="/dashboard" className="mt-6 inline-block">
          <Button size="lg">Перейти до дашборду</Button>
        </Link>
      </section>
      <div className="grid gap-4 md:grid-cols-3">
        {features.map((f) => (
          <Card key={f.title}>
            <h2 className="font-semibold">{f.title}</h2>
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">{f.text}</p>
          </Card>
        ))}
      </div>
    </PageTransition>
  );
}
