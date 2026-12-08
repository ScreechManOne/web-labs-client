import { AnimatePresence, motion } from 'motion/react';
import { NavLink } from 'react-router';

const items = [
  { to: '/dashboard', label: '📊 Дашборд' },
  { to: '/tasks', label: '✅ Задачі' },
  { to: '/users', label: '👥 Користувачі' },
  { to: '/profile', label: '👤 Профіль' },
];

function Links({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <nav aria-label="Бічне меню" className="flex flex-col gap-1 p-3">
      {items.map((i) => (
        <NavLink
          key={i.to}
          to={i.to}
          onClick={onNavigate}
          className={({ isActive }) =>
            `rounded-lg px-3 py-2 text-sm ${isActive ? 'bg-primary-600 text-white' : 'hover:bg-gray-100 dark:hover:bg-gray-800'}`
          }
        >
          {i.label}
        </NavLink>
      ))}
    </nav>
  );
}

/** Адаптивний сайдбар: постійний на десктопі, висувний на мобільних */
export function Sidebar({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <>
      <aside className="hidden w-56 shrink-0 border-r border-gray-200 lg:block dark:border-gray-800">
        <Links />
      </aside>
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="fixed inset-0 z-40 bg-black/40 lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
            />
            <motion.aside
              className="fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-xl lg:hidden dark:bg-gray-950"
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: 'tween', duration: 0.2 }}
            >
              <button className="m-3 rounded-lg p-2" onClick={onClose} aria-label="Закрити меню">
                ✕
              </button>
              <Links onNavigate={onClose} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
