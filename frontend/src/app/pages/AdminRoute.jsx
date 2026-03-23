import { Navigate } from 'react-router';
import { useAdminMeQuery } from '../api/apiSlice';
import { AdminPage } from './AdminPage';

export function AdminRoute() {
  const token = localStorage.getItem('adminToken');
  const { isLoading, isError } = useAdminMeQuery(undefined, {
    skip: !token,
  });

  if (!token) {
    return <Navigate to="/admin-login" replace />;
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
        <p className="text-slate-400">Checking admin session...</p>
      </div>
    );
  }

  if (isError) {
    localStorage.removeItem('adminToken');
    return <Navigate to="/admin-login" replace />;
  }

  return <AdminPage />;
}
