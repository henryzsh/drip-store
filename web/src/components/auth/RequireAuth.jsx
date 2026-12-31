import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';

function RequireAuth({ children }) {
  const { isAuthenticated } = useAuth();
  const { pathname } = useLocation();

  // depois de entrar, a pessoa volta para a página que tentou abrir
  if (!isAuthenticated) return <Navigate to="/entrar" replace state={{ from: pathname }} />;
  return children;
}

export default RequireAuth;
