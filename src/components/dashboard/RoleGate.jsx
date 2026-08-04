import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const RoleGate = ({ allow, children }) => {
  const { isAuthenticated, user } = useAuth();
  const location = useLocation();

  if (!isAuthenticated || !user) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  const roles = user.roles?.length ? user.roles : [user.role];
  if (!allow.includes(user.role) && !roles.some((role) => allow.includes(role))) {
    return <Navigate to={`/dashboard/${user.role}`} replace />;
  }

  return children;
};

export default RoleGate;
