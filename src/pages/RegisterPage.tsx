import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { Link, useNavigate } from 'react-router';
import { Button } from '@/components/common/Button';
import { Card } from '@/components/common/Card';
import { FormField } from '@/components/common/FormField';
import { Input } from '@/components/common/Input';
import { registerSchema, type RegisterForm } from '@/schemas/auth.schema';
import { authService } from '@/services/auth.service';
import { useAuthStore } from '@/stores/authStore';
import { getErrorMessage } from '@/utils/errors';

export default function RegisterPage() {
  const login = useAuthStore((s) => s.login);
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<RegisterForm>({ resolver: zodResolver(registerSchema) });

  async function onSubmit({ name, email, password }: RegisterForm) {
    // confirmPassword на сервер не надсилається
    try {
      const res = await authService.register(name, email, password);
      login(res.user, res.accessToken, res.refreshToken);
      toast.success('Реєстрація успішна');
      navigate('/dashboard');
    } catch (err) {
      setError('root', { message: getErrorMessage(err) });
    }
  }

  return (
    <div className="mx-auto max-w-md py-10">
      <h1 className="mb-6 text-center text-2xl font-bold">Реєстрація</h1>
      <Card>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
          {errors.root && (
            <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
              {errors.root.message}
            </p>
          )}
          <FormField label="Ім'я" htmlFor="name" error={errors.name?.message}>
            <Input id="name" hasError={!!errors.name} {...register('name')} />
          </FormField>
          <FormField label="Email" htmlFor="email" error={errors.email?.message}>
            <Input id="email" type="email" hasError={!!errors.email} {...register('email')} />
          </FormField>
          <FormField label="Пароль" htmlFor="password" error={errors.password?.message}>
            <Input
              id="password"
              type="password"
              autoComplete="new-password"
              hasError={!!errors.password}
              {...register('password')}
            />
          </FormField>
          <FormField
            label="Підтвердження пароля"
            htmlFor="confirmPassword"
            error={errors.confirmPassword?.message}
          >
            <Input
              id="confirmPassword"
              type="password"
              autoComplete="new-password"
              hasError={!!errors.confirmPassword}
              {...register('confirmPassword')}
            />
          </FormField>
          <Button type="submit" className="w-full" isLoading={isSubmitting}>
            Зареєструватися
          </Button>
        </form>
        <p className="mt-4 text-center text-sm">
          Вже є акаунт?{' '}
          <Link to="/login" className="text-primary-600 underline">
            Увійти
          </Link>
        </p>
      </Card>
    </div>
  );
}
