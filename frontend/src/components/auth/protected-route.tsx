'use client';

import { useEffect, ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/auth-store';

interface ProtectedRouteProps {
  children: ReactNode;
  requireAdmin?: boolean;
}

export function ProtectedRoute({ children, requireAdmin = false }: ProtectedRouteProps) {
  const router = useRouter();
  const { isAuthenticated, user } = useAuthStore();

  useEffect(() => {
    const token = localStorage.getItem('access_token');

    if (!token || !isAuthenticated) {
      router.push('/auth/login');
      return;
    }

    if (requireAdmin && user?.roleId !== 'admin-role-id') {
      router.push('/dashboard');
      return;
    }
  }, [isAuthenticated, user, requireAdmin, router]);

  if (!isAuthenticated) {
    return null;
  }

  if (requireAdmin && user?.roleId !== 'admin-role-id') {
    return null;
  }

  return <>{children}</>;
}
