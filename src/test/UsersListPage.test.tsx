import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import UsersListPage from '@/pages/UsersListPage';
import { usersService } from '@/services/users.service';
import type { User } from '@/types/api.types';

vi.mock('@/services/users.service', () => ({
  usersService: { getAll: vi.fn(), remove: vi.fn() },
}));

const user = (id: number, name: string): User => ({
  id,
  name,
  email: `${id}@t.ua`,
  role: 'USER',
  createdAt: '2026-11-01T00:00:00Z',
});

function renderPage() {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <QueryClientProvider client={client}>
      <MemoryRouter>
        <UsersListPage />
      </MemoryRouter>
    </QueryClientProvider>
  );
}

describe('UsersListPage', () => {
  beforeEach(() => {
    vi.mocked(usersService.getAll).mockImplementation(async ({ page = 1 }) => ({
      data: page === 1 ? [user(1, 'Анна'), user(2, 'Богдан')] : [user(3, 'Віра')],
      pagination: { page, limit: 10, total: 11, totalPages: 2, hasMore: page < 2 },
    }));
    vi.mocked(usersService.remove).mockResolvedValue(undefined);
  });

  it('показує користувачів з сервісу', async () => {
    renderPage();
    expect(await screen.findByText('Анна')).toBeInTheDocument();
    expect(screen.getByText('Богдан')).toBeInTheDocument();
  });

  it('переходить на наступну сторінку', async () => {
    renderPage();
    await screen.findByText('Анна');
    await userEvent.click(screen.getByRole('button', { name: /Далі/ }));
    expect(await screen.findByText('Віра')).toBeInTheDocument();
    expect(usersService.getAll).toHaveBeenLastCalledWith(expect.objectContaining({ page: 2 }));
  });

  it('видаляє після підтвердження в діалозі', async () => {
    renderPage();
    await screen.findByText('Анна');
    await userEvent.click(screen.getAllByRole('button', { name: 'Видалити' })[0]);
    const dialog = await screen.findByRole('dialog');
    await userEvent.click(within(dialog).getByRole('button', { name: 'Видалити' }));
    await waitFor(() => expect(usersService.remove).toHaveBeenCalledWith(1));
  });
});
