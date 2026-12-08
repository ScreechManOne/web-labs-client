import { z } from 'zod';

export const loginSchema = z.object({
  email: z.email({ error: 'Введіть коректний email' }),
  password: z.string().min(1, { error: 'Введіть пароль' }),
});

export const registerSchema = z
  .object({
    name: z.string().trim().min(2, { error: 'Мінімум 2 символи' }).max(80),
    email: z.email({ error: 'Введіть коректний email' }),
    password: z.string().min(8, { error: 'Пароль має містити щонайменше 8 символів' }),
    confirmPassword: z.string(),
  })
  .refine((d) => d.password === d.confirmPassword, {
    error: 'Паролі не збігаються',
    path: ['confirmPassword'],
  });

export type LoginForm = z.infer<typeof loginSchema>;
export type RegisterForm = z.infer<typeof registerSchema>;
