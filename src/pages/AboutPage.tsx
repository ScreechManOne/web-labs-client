import { Card } from '@/components/common/Card';
import { PageTransition } from '@/components/common/PageTransition';

export default function AboutPage() {
  return (
    <PageTransition>
      <h1 className="mb-4 text-2xl font-bold">Про проєкт</h1>
      <Card className="space-y-2 text-sm">
        <p>
          Клієнтська частина системи TaskFlow, виконана в межах лабораторних робіт 4–6 з ОК
          «Вебпрограмування».
        </p>
        <p>
          Стек: React 19, TypeScript, Vite, Tailwind CSS 4, React Router, TanStack Query, Zustand,
          Socket.io.
        </p>
        <p>Автор: Подзюбанчук Тимур Артемович, група ІПЗ-41.</p>
      </Card>
    </PageTransition>
  );
}
