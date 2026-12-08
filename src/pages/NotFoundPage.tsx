import { Link } from 'react-router';

export default function NotFoundPage() {
  return (
    <div className="py-20 text-center">
      <h1 className="text-5xl font-bold">404</h1>
      <p className="mt-3 text-gray-500">Сторінку не знайдено</p>
      <Link to="/" className="mt-6 inline-block text-primary-600 underline">
        На головну
      </Link>
    </div>
  );
}
