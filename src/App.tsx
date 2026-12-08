import { lazy, type ReactNode } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router';
import { Layout } from '@/components/layout/Layout';
import { ProtectedRoute } from '@/components/ProtectedRoute';

// Code splitting: кожна сторінка — окремий чанк
const HomePage = lazy(() => import('@/pages/HomePage'));
const AboutPage = lazy(() => import('@/pages/AboutPage'));
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'));
const LoginPage = lazy(() => import('@/pages/LoginPage'));
const RegisterPage = lazy(() => import('@/pages/RegisterPage'));
const DashboardPage = lazy(() => import('@/pages/DashboardPage'));
const UsersListPage = lazy(() => import('@/pages/UsersListPage'));
const UserFormPage = lazy(() => import('@/pages/UserFormPage'));
const UserDetailPage = lazy(() => import('@/pages/UserDetailPage'));
const TasksPage = lazy(() => import('@/pages/TasksPage'));
const TaskDetailPage = lazy(() => import('@/pages/TaskDetailPage'));
const ProfilePage = lazy(() => import('@/pages/ProfilePage'));

const guard = (el: ReactNode) => <ProtectedRoute>{el}</ProtectedRoute>;

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="login" element={<LoginPage />} />
          <Route path="register" element={<RegisterPage />} />
          <Route index element={<HomePage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="dashboard" element={guard(<DashboardPage />)} />
          <Route path="users" element={guard(<UsersListPage />)} />
          <Route path="users/create" element={guard(<UserFormPage />)} />
          <Route path="users/:id" element={guard(<UserDetailPage />)} />
          <Route path="users/:id/edit" element={guard(<UserFormPage />)} />
          <Route path="tasks" element={guard(<TasksPage />)} />
          <Route path="tasks/:id" element={guard(<TaskDetailPage />)} />
          <Route path="profile" element={guard(<ProfilePage />)} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
