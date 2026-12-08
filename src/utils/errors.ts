import { isAxiosError } from 'axios';
import type { ApiError } from '@/types/api.types';

/** Єдине місце, де помилка запиту перетворюється на текст для користувача */
export function getErrorMessage(error: unknown): string {
  if (isAxiosError<ApiError>(error)) {
    if (!error.response) return 'Сервер недоступний. Перевірте з’єднання.';
    return error.response.data?.error ?? `Помилка ${error.response.status}`;
  }
  if (error instanceof Error) return error.message;
  return 'Невідома помилка';
}
