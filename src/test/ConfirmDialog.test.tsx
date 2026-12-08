import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { ConfirmDialog } from '@/components/common/ConfirmDialog';

describe('ConfirmDialog', () => {
  it('показує заголовок, коли відкритий', () => {
    render(<ConfirmDialog open title="Видалити?" onConfirm={vi.fn()} onClose={vi.fn()} />);
    expect(screen.getByText('Видалити?')).toBeInTheDocument();
  });

  it('викликає onConfirm при натисканні кнопки підтвердження', async () => {
    const onConfirm = vi.fn();
    render(
      <ConfirmDialog
        open
        title="Видалити?"
        confirmText="Так"
        onConfirm={onConfirm}
        onClose={vi.fn()}
      />
    );
    await userEvent.click(screen.getByRole('button', { name: 'Так' }));
    expect(onConfirm).toHaveBeenCalledOnce();
  });

  it('закривається клавішею Escape', async () => {
    const onClose = vi.fn();
    render(<ConfirmDialog open title="Видалити?" onConfirm={vi.fn()} onClose={onClose} />);
    await userEvent.keyboard('{Escape}');
    expect(onClose).toHaveBeenCalled();
  });
});
