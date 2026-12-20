import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../entities/auth';
import { Loader } from '../shared/ui/Loader';

export function ProtectedRoute() {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return <Loader text="Проверка авторизации..." />;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}