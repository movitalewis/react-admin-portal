import { Navigate } from 'react-router-dom';
import { useAuth } from '../../features/auth/auth.context';
import type { UserRole } from '../../features/auth/auth.types';
import type { JSX } from 'react';

interface Props {
  children: JSX.Element;
  allowedRoles?: UserRole[];
}

const ProtectedRoute = ({ children, allowedRoles }: Props) => {
  const { isAuthenticated, user } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }

  if (allowedRoles && user && !allowedRoles.includes(user.role)) {
    return <Navigate to="/dashboard" />;
  }

  return children;
};

export default ProtectedRoute;
