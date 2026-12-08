import { APP_NAME } from '@/constants';

export function Footer() {
  return (
    <footer className="border-t border-gray-200 py-6 text-center text-sm text-gray-500 dark:border-gray-800">
      © {new Date().getFullYear()} {APP_NAME} · Подзюбанчук Тимур, гр. ІПЗ-41 ·{' '}
      <a href="mailto:timur.podziubanchuk@example.com" className="underline">
        timur.podziubanchuk@example.com
      </a>
    </footer>
  );
}
