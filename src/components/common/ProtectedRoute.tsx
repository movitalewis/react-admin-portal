import { Navigate } from 'react-router-dom';
import type { JSX } from 'react';
import { useAuth } from '../../features/auth/auth.hook';
import type { UserRole } from '../../features/auth/auth.types';

interface Props {
  allowedRoles?: UserRole[];
  children: JSX.Element;
}

const ProtectedRoute = ({ allowedRoles, children }: Props) => {
  const { isAuthenticated, user } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && user && !allowedRoles.includes(user.role)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return children;
};

export default ProtectedRoute;
