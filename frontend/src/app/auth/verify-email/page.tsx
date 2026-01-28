'use client';

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { apiClient } from '@/lib/api/api-client';

export default function VerifyEmailPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get('token');

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string>('');
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    const verifyEmail = async () => {
      if (!token) {
        setError('Invalid verification token');
        setIsLoading(false);
        return;
      }

      try {
        await apiClient.post('/api/v1/auth/verify-email', { token });
        setIsSuccess(true);
      } catch (err: any) {
        console.error('Email verification error:', err);
        setError(
          err.response?.data?.message ||
            'Email verification failed. The link may have expired.',
        );
      } finally {
        setIsLoading(false);
      }
    };

    verifyEmail();
  }, [token]);

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="text-center">
          <div className="mb-4 text-5xl animate-spin">⏳</div>
          <p className="text-slate-600">Verifying your email...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4">
        <div className="w-full max-w-md rounded-lg bg-white p-8 shadow-md">
          <div className="mb-6 text-center">
            <div className="mb-4 text-5xl">❌</div>
            <h2 className="text-2xl font-bold text-slate-900">Verification failed</h2>
            <p className="mt-2 text-slate-600">{error}</p>
          </div>

          <div className="space-y-4">
            <Link
              href="/auth/login"
              className="block w-full rounded-md bg-slate-900 px-4 py-2 text-center text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              Go to login
            </Link>
          </div>

          <div className="mt-8 text-center text-xs text-slate-500">
            <Link href="/" className="hover:text-slate-700">
              ← Back to home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4">
      <div className="w-full max-w-md rounded-lg bg-white p-8 shadow-md">
        <div className="mb-6 text-center">
          <div className="mb-4 text-5xl">✅</div>
          <h2 className="text-2xl font-bold text-slate-900">Email verified</h2>
          <p className="mt-2 text-slate-600">
            Your email has been successfully verified. You can now sign in to your account.
          </p>
        </div>

        <div className="space-y-4">
          <button
            onClick={() => router.push('/auth/login')}
            className="w-full rounded-md bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            Go to login
          </button>
        </div>

        <div className="mt-8 text-center text-xs text-slate-500">
          <Link href="/" className="hover:text-slate-700">
            ← Back to home
          </Link>
        </div>
      </div>
    </div>
  );
}
