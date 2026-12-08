import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { useNavigate, useParams } from 'react-router';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { Button } from '@/components/common/Button';
import { Card } from '@/components/common/Card';
import { FormField } from '@/components/common/FormField';
import { Input } from '@/components/common/Input';
import { Skeleton } from '@/components/common/Skeleton';
import { userSchema, type UserFormInput, type UserFormOutput } from '@/schemas/user.schema';
import { usersService } from '@/services/users.service';
import { getErrorMessage } from '@/utils/errors';

/** Одна форма для створення (/users/create) і редагування (/users/:id/edit) */
export default function UserFormPage() {
  const { id } = useParams();
  const userId = id ? Number(id) : null;
  const isEdit = userId !== null;
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const existing = useQuery({
    queryKey: ['users', 'detail', userId],
    queryFn: () => usersService.getById(userId!),
    enabled: isEdit,
  });

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<UserFormInput, unknown, UserFormOutput>({
    resolver: zodResolver(userSchema),
    defaultValues: { name: '', email: '', age: '', phone: '' },
  });

  useEffect(() => {
    if (existing.data)
      reset({
        name: existing.data.name,
        email: existing.data.email,
        age: existing.data.age ?? '',
        phone: existing.data.phone ?? '',
      });
  }, [existing.data, reset]);

  const mutation = useMutation({
    mutationFn: (values: UserFormOutput) =>
      isEdit ? usersService.update(userId, values) : usersService.create(values),
    onSuccess: (user) => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
      if (!isEdit && 'tempPassword' in user)
        toast.success(`Користувача створено. Тимчасовий пароль: ${user.tempPassword}`, {
          duration: 10000,
        });
      else toast.success('Зміни збережено');
      navigate('/users');
    },
    onError: (err) => setError('root', { message: getErrorMessage(err) }),
  });

  if (isEdit && existing.isLoading) return <Skeleton className="h-80 max-w-lg" />;

  return (
    <div className="max-w-lg">
      <Breadcrumbs
        items={[
          { label: 'Дашборд', to: '/dashboard' },
          { label: 'Користувачі', to: '/users' },
          { label: isEdit ? 'Редагування' : 'Новий користувач' },
        ]}
      />
      <h1 className="mb-4 text-2xl font-bold">
        {isEdit ? 'Редагування користувача' : 'Новий користувач'}
      </h1>
      <Card>
        <form
          onSubmit={handleSubmit((v) => mutation.mutateAsync(v).catch(() => undefined))}
          className="space-y-4"
          noValidate
        >
          {errors.root && (
            <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
              {errors.root.message}
            </p>
          )}
          <FormField label="Ім'я *" htmlFor="name" error={errors.name?.message}>
            <Input id="name" hasError={!!errors.name} {...register('name')} />
          </FormField>
          <FormField label="Email *" htmlFor="email" error={errors.email?.message}>
            <Input id="email" type="email" hasError={!!errors.email} {...register('email')} />
          </FormField>
          <FormField label="Вік" htmlFor="age" error={errors.age?.message}>
            <Input id="age" type="number" hasError={!!errors.age} {...register('age')} />
          </FormField>
          <FormField label="Телефон" htmlFor="phone" error={errors.phone?.message}>
            <Input
              id="phone"
              placeholder="+380XXXXXXXXX"
              hasError={!!errors.phone}
              {...register('phone')}
            />
          </FormField>
          <div className="flex gap-3">
            <Button type="submit" isLoading={isSubmitting || mutation.isPending}>
              {isEdit ? 'Зберегти' : 'Створити'}
            </Button>
            <Button type="button" variant="secondary" onClick={() => navigate('/users')}>
              Скасувати
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
