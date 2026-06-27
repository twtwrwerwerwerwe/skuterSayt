import { Navigate } from 'react-router-dom';
import { useAuthStore } from '../../store';

export default function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAdmin } = useAuthStore();
  if (!isAdmin()) return <Navigate to="/admin/login" replace />;
  return <>{children}</>;
}
