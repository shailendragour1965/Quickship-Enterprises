import React, { useEffect } from 'react';
import { isAdminAuthenticated } from '../auth/adminAuth';

interface ProtectedRouteProps {
  allowed: boolean;
  onDenied: () => void;
  children: React.ReactNode;
}

export function ProtectedRoute({ allowed, onDenied, children }: ProtectedRouteProps) {
  const sessionIsValid = allowed && isAdminAuthenticated();

  useEffect(() => {
    if (!sessionIsValid) onDenied();
  }, [sessionIsValid, onDenied]);

  return sessionIsValid ? <>{children}</> : null;
}
