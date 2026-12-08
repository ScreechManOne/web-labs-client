import { Suspense, useState } from 'react';
import { Outlet } from 'react-router';
import { ErrorBoundary } from '@/components/common/ErrorBoundary';
import { Loading } from '@/components/common/Loading';
import { useSocketConnection } from '@/hooks/useSocket';
import { useAuthStore } from '@/stores/authStore';
import { Footer } from './Footer';
import { Header } from './Header';
import { Sidebar } from './Sidebar';

export function Layout() {
  useSocketConnection();
  const user = useAuthStore((s) => s.user);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col">
      <Header onMenu={() => setMenuOpen(true)} />
      <div className="mx-auto flex w-full max-w-7xl flex-1">
        {user && <Sidebar open={menuOpen} onClose={() => setMenuOpen(false)} />}
        <main className="min-w-0 flex-1 p-4 sm:p-6">
          <ErrorBoundary>
            <Suspense fallback={<Loading />}>
              <Outlet />
            </Suspense>
          </ErrorBoundary>
        </main>
      </div>
      <Footer />
    </div>
  );
}
