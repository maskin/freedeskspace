'use client';

import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/auth-store';
import { ProtectedRoute } from '@/components/auth/protected-route';
import { useTenantStore } from '@/store/tenant-store';
import { useEffect } from 'react';

export default function DashboardPage() {
  const router = useRouter();
  const { user, logout } = useAuthStore();
  const { tenant } = useTenantStore();

  const handleLogout = () => {
    logout();
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    localStorage.removeItem('tenant_id');
    router.push('/auth/login');
  };

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-slate-50">
        <header className="border-b border-slate-200 bg-white shadow-sm">
          <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                {tenant?.logo ? (
                  <img src={tenant.logo} alt={tenant.name} className="mr-4 h-8" />
                ) : (
                  <h1 className="text-xl font-bold text-slate-900">{tenant?.name || 'FreeDeskSpace'}</h1>
                )}
              </div>
              <div className="flex items-center space-x-4">
                <span className="text-sm text-slate-600">
                  {user?.firstName} {user?.lastName}
                </span>
                <button
                  onClick={handleLogout}
                  className="rounded-md border border-slate-300 px-3 py-1 text-sm text-slate-700 transition hover:bg-slate-50"
                >
                  Logout
                </button>
              </div>
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-slate-900">Welcome back!</h2>
            <p className="text-slate-600">
              {tenant?.name ? `Welcome to ${tenant.name}` : 'Welcome to your dashboard'}
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
              <div className="mb-4 text-4xl">📅</div>
              <h3 className="mb-2 font-semibold text-slate-900">My Bookings</h3>
              <p className="mb-4 text-sm text-slate-600">View your upcoming and past bookings</p>
              <button className="w-full rounded-md border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50">
                View Bookings
              </button>
            </div>

            <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
              <div className="mb-4 text-4xl">➕</div>
              <h3 className="mb-2 font-semibold text-slate-900">Register Asset</h3>
              <p className="mb-4 text-sm text-slate-600">List your space or equipment</p>
              <button
                onClick={() => router.push('/assets/new')}
                className="w-full rounded-md border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                Register
              </button>
            </div>

            <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
              <div className="mb-4 text-4xl">🔍</div>
              <h3 className="mb-2 font-semibold text-slate-900">Browse Assets</h3>
              <p className="mb-4 text-sm text-slate-600">Find and book desks, parking, and more</p>
              <button
                onClick={() => router.push('/assets')}
                className="w-full rounded-md border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                Browse
              </button>
            </div>

            <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
              <div className="mb-4 text-4xl">⚙️</div>
              <h3 className="mb-2 font-semibold text-slate-900">Settings</h3>
              <p className="mb-4 text-sm text-slate-600">Manage your account settings</p>
              <button className="w-full rounded-md border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50">
                Settings
              </button>
            </div>
          </div>
        </main>
      </div>
    </ProtectedRoute>
  );
}
