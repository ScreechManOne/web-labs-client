import { Link, NavLink, useNavigate } from 'react-router';
import { NotificationBell } from '@/components/common/NotificationBell';
import { APP_NAME } from '@/constants';
import { useTheme } from '@/hooks/useTheme';
import { authService } from '@/services/auth.service';
import { useAuthStore } from '@/stores/authStore';
import { useNotificationStore } from '@/stores/notificationStore';

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `rounded-lg px-3 py-2 text-sm font-medium ${isActive ? 'bg-primary-50 text-primary-700 dark:bg-primary-900/40 dark:text-primary-200' : 'hover:bg-gray-100 dark:hover:bg-gray-800'}`;

export function Header({ onMenu }: { onMenu?: () => void }) {
  const { theme, toggle } = useTheme();
  const user = useAuthStore((s) => s.user);
  const refreshToken = useAuthStore((s) => s.refreshToken);
  const logout = useAuthStore((s) => s.logout);
  const clearNotifications = useNotificationStore((s) => s.clear);
  const navigate = useNavigate();

  async function handleLogout() {
    await authService.logout(refreshToken);
    logout();
    clearNotifications();
    navigate('/login');
  }

  return (
    <header className="sticky top-0 z-40 border-b border-gray-200 bg-white/90 backdrop-blur dark:border-gray-800 dark:bg-gray-950/90">
      <div className="mx-auto flex h-14 max-w-7xl items-center gap-3 px-4">
        {user && onMenu && (
          <button className="rounded-lg p-2 lg:hidden" onClick={onMenu} aria-label="Відкрити меню">
            ☰
          </button>
        )}
        <Link to="/" className="text-lg font-bold text-primary-600">
          {APP_NAME}
        </Link>
        <nav className="hidden gap-1 md:flex" aria-label="Головна навігація">
          <NavLink to="/" end className={linkClass}>
            Головна
          </NavLink>
          <NavLink to="/about" className={linkClass}>
            Про проєкт
          </NavLink>
          {user && (
            <>
              <NavLink to="/dashboard" className={linkClass}>
                Дашборд
              </NavLink>
              <NavLink to="/users" className={linkClass}>
                Користувачі
              </NavLink>
              <NavLink to="/tasks" className={linkClass}>
                Задачі
              </NavLink>
            </>
          )}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <button
            onClick={toggle}
            aria-label={theme === 'dark' ? 'Увімкнути світлу тему' : 'Увімкнути темну тему'}
            className="rounded-lg p-2 hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
          {user ? (
            <>
              <NotificationBell />
              <Link to="/profile" className="hidden text-sm font-medium sm:block">
                {user.name}
              </Link>
              <button
                onClick={handleLogout}
                className="rounded-lg px-3 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-800"
              >
                Вийти
              </button>
            </>
          ) : (
            <NavLink to="/login" className={linkClass}>
              Увійти
            </NavLink>
          )}
        </div>
      </div>
    </header>
  );
}
