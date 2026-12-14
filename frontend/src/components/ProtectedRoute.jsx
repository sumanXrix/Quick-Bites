import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/useAuth';
function ProtectedRoute({ children, admin = false }) {
  const { user, checking } = useAuth();
  if (checking) return <main className="page-container"><p>Checking your account...</p></main>;
  if (!user) return <Navigate to="/login" replace />;
  if (admin && user.role !== 'admin') return <Navigate to="/" replace />;
  return children;
}
export default ProtectedRoute;
