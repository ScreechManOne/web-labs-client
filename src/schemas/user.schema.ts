import { z } from 'zod';

// Порожній рядок з інпуту → undefined, щоб необов'язкові поля не валідувались
const emptyToUndefined = (v: unknown) => (v === '' || v === null ? undefined : v);

export const userSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, { error: 'Мінімум 2 символи' })
    .max(80, { error: 'Максимум 80 символів' }),
  email: z.email({ error: 'Некоректний email' }),
  age: z.preprocess(
    emptyToUndefined,
    z.coerce
      .number({ error: 'Вік має бути числом' })
      .int({ error: 'Вік — ціле число' })
      .min(18, { error: 'Мінімальний вік — 18' })
      .optional()
  ),
  phone: z.preprocess(
    emptyToUndefined,
    z
      .string()
      .regex(/^\+380\d{9}$/, { error: 'Формат: +380XXXXXXXXX' })
      .optional()
  ),
});

export type UserFormInput = z.input<typeof userSchema>;
export type UserFormOutput = z.output<typeof userSchema>;
